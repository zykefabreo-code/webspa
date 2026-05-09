function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showRegister() {
  document.getElementById("loginCard").style.display = "none";
  document.getElementById("registerCard").style.display = "block";
}

function showLogin() {
  document.getElementById("registerCard").style.display = "none";
  document.getElementById("loginCard").style.display = "block";
}

   //REGISTER (ANTI TROLL + VALIDATION)

async function register() {
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  const error = document.getElementById("registerError");

  error.innerText = "";

  // BASIC CHECK
  if (!email || !password) {
    error.innerText = "Fill all fields";
    return;
  }

  // EMAIL VALIDATION (ANTI TROLL)
  if (!isValidEmail(email)) {
    error.innerText = "Invalid email format";
    return;
  }

  // PASSWORD RULE (ANTI TROLL BASIC)
  if (password.length < 6) {
    error.innerText = "Password must be at least 6 characters";
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      error.innerText = data.message;
      return;
    }

    alert("Registered successfully!");
    showLogin();

  } catch (err) {
    error.innerText = "Server not running";
  }
}

   //LOGIN (REDIRECT TO BOOKING)

async function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const error = document.getElementById("loginError");

  error.innerText = "";

  if (!email || !password) {
    error.innerText = "Fill all fields";
    return;
  }

  // EMAIL VALIDATION
  if (!isValidEmail(email)) {
    error.innerText = "Invalid email format";
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      error.innerText = data.message;
      return;
    }

    // SAVE USER SESSION
    localStorage.setItem("user", JSON.stringify(data));
    if (data.role === "admin") {
  window.location.href = "admin.html";
} else {
  window.location.href = "booking.html";
}

//DIRECT TO BOOKING PAGE

if (data.role === "admin") {
  window.location.href = "admin.html";
} else {
  window.location.href = "booking.html";
}
  } catch (err) {
    error.innerText = "Server not running";
  }
}