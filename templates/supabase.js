
(() => {
const db = supabase.createClient("https://lmrdcyydsftgnacxeetz.supabase.co", "sb_publishable_x0GpAOsCCTYEqSKzD-oALQ_et-UGdDW");

// Formulaires
function connectForm(formId, messageId, table) {
    const form = document.getElementById(formId);
    const message = document.getElementById(messageId);
    form.addEventListener("submit", async event => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        delete data.image;
        for (const key in data) if (data[key] === "") data[key] = null;
        const { error } = await db.from(table).insert(data);
        message.textContent = error ? "Sorry, something went wrong." : "Thank you! Your request was saved.";
        if (error) console.error(error);
        else form.reset();
    });
}
connectForm("custom-order-form", "custom-form-message", "custom_orders");
connectForm("commission-form-element", "commission-message", "commissions");
connectForm("newsletter-form", "newsletter-message", "subscribers");

// Authentification
const authForm = document.getElementById("auth-form");
const authMessage = document.getElementById("auth-message");
const logoutButton = document.getElementById("logout-button");

authForm.addEventListener("submit", async event => {
    event.preventDefault();
    const email = document.getElementById("auth-email").value;
    const password = document.getElementById("auth-password").value;
    const { data, error } = event.submitter?.value === "signup"
        ? await db.auth.signUp({ email, password })
        : await db.auth.signInWithPassword({ email, password });
    if (error) authMessage.textContent = error.message;
    else if (!data.session) authMessage.textContent = "Vérifiez votre e-mail pour confirmer le compte.";
    else authForm.reset();
});
logoutButton.addEventListener("click", () => db.auth.signOut());
db.auth.onAuthStateChange((event, session) => {
    authForm.style.display = session ? "none" : "block";
    logoutButton.hidden = !session;
    if (session) authMessage.textContent = "Connecté : " + session.user.email;
    else if (event === "SIGNED_OUT") authMessage.textContent = "";
});
})();
