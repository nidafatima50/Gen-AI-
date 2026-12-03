
const form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("message").innerText =
        "Login submitted successfully!";
});
