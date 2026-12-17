document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (password.length < 6) {
    message.style.color = "red";
    message.textContent = "Password must be at least 6 characters";
    return;
  }

  message.style.color = "green";
  message.textContent = "Login successful (demo) for " + email;
});

function togglePassword(id, icon) {
  const input = document.getElementById(id);
  if (input.type === "password") {
    input.type = "text";
    icon.textContent = "🙈";
  } else {
    input.type = "password";
    icon.textContent = "👁";
  }
}