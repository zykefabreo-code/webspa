// HERO FADE OUT (SMOOTH)
const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {
  let scrollY = window.scrollY;

  let opacity = 1 - (scrollY / 500);

  if (opacity < 0) opacity = 0;
  if (opacity > 1) opacity = 1;

  hero.style.opacity = opacity;
});

function goToLogin() {
  window.location.href = "login.html";
}

// GOOGLE SHEETS SUBMIT
const form = document.getElementById("bookingForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    date: document.getElementById("date").value,
    service: document.getElementById("service").value
  };

  try {
    await fetch("https://script.google.com/macros/s/AKfycbyLObs8uGP8OX8jcSNRy3QmJ5rRO_hD_PmUiBA5RQrEN54ANa2i_c4WYy__THR6bNG5/exec", {
      method: "POST",
      body: JSON.stringify(data)
    });

    alert("Booking Successful!");
    form.reset();
    popup.style.display = "none";

  } catch (err) {
    console.log(err);
    alert("Error sending booking");
  }
});