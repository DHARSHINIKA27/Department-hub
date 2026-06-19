// Demo login credentials
const demoUsername = "student";
const demoPassword = "ctug123";

// Get form element
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent page refresh

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if(username === demoUsername && password === demoPassword) {
    alert("Login Successful! Welcome to CTUG Department Hub");
    // Redirect to homepage
    window.location.href = "index.html";
  } else {
    alert("Invalid Username or Password! Try again.");
  }
});
// script.js
document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent form from reloading the page

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // Simple demo check (you can change this logic later)
  if (username === "student" && password === "ctug123") {
    alert("Login Successful 🎉");
    window.location.href = "home.html"; // Redirects to homepage
  } else {
    alert("Invalid username or password ❌");
  }
});
