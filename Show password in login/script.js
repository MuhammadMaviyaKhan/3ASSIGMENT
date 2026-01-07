const togglePassword = document.getElementById("togglePassword");
const passwordField = document.getElementById("password");

togglePassword.addEventListener("change", function () {
    passwordField.type = this.checked ? "text" : "password";
});