const user = JSON.parse(localStorage.getItem("user"));

   //CHECK LOGIN
   
if (!user || !user.email) {
  alert("Please login first");
  window.location.href = "login.html";
}

   //SHOW USER NAME
document.getElementById("welcomeUser").innerText =
  `Welcome, ${user.email} 👋`;

   //BOOKING FUNCTION

async function bookNow() {

  const massage = document.getElementById("massageType").value;
  const date = document.getElementById("bookingDate").value;
  const time = document.getElementById("bookingTime").value;
  const therapist = document.getElementById("therapist").value;

  if (!massage || !date || !time || !therapist) {
    alert("Complete all fields");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: user.email,
        massage,
        date,
        time,
        therapist
      })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Booking Successful ✔");

      // reset
      document.getElementById("massageType").value = "";
      document.getElementById("bookingDate").value = "";
      document.getElementById("bookingTime").value = "";
      document.getElementById("therapist").value = "";

    } else {
      alert(data.message);
    }

  } catch (err) {
    alert("Server not running");
  }
}

//LOGOUT
function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}