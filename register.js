const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const pan = document.getElementById("pan").value.trim().toUpperCase();
  const password = document.getElementById("password").value.trim();

  // Validation patterns
  const phonePattern = /^[6-9]\d{9}$/;
  const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (username.length < 3) {
    alert("Username must be at least 3 characters long.");
    return;
  }

  if (!phonePattern.test(phone)) {
    alert("Please enter a valid 10-digit Indian phone number.");
    return;
  }

  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (!panPattern.test(pan)) {
    alert("Please enter a valid PAN card number (e.g., ABCDE1234F).");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
    return;
  }

  // If all validations pass
  alert("Registration successful! Welcome, " + username + ".");
  form.reset();
});
