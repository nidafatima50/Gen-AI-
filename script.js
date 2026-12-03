
const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (email.value.trim() === "") {
        message.innerText = "Email is required!";
        return;
    }

    if (password.value.trim() === "") {
        message.innerText = "Password is required!";
        return;
    }

    if (!email.validity.valid) {
        message.innerText = "Enter a valid email!";
        return;
    }

    message.innerText = "Validation successful!";
});
