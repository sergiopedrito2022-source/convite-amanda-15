"use strict";

const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");
const openButton = document.getElementById("openInvite");

openButton.addEventListener("click", () => {
  intro.classList.add("is-opening");
  invitation.classList.add("is-visible");
  invitation.setAttribute("aria-hidden", "false");
  document.body.classList.add("invite-open");
  window.setTimeout(() => {
    intro.hidden = true;
    document.getElementById("inicio").scrollIntoView({ behavior: "smooth" });
  }, 1200);
});

// Data e horário local de São Paulo (UTC-3).
const eventDate = new Date("2027-02-06T19:00:00-03:00").getTime();
const fields = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};
const countdownMessage = document.getElementById("countdownMessage");

function updateCountdown() {
  const now = Date.now();
  const distance = eventDate - now;

  if (distance <= 0) {
    Object.values(fields).forEach((field) => field.textContent = "00");
    countdownMessage.textContent = distance > -86400000
      ? "Chegou o grande dia! Estamos esperando por você!"
      : "Foi uma noite especial! Obrigada por fazer parte dela.";
    return;
  }

  fields.days.textContent = String(Math.floor(distance / 86400000)).padStart(2, "0");
  fields.hours.textContent = String(Math.floor((distance % 86400000) / 3600000)).padStart(2, "0");
  fields.minutes.textContent = String(Math.floor((distance % 3600000) / 60000)).padStart(2, "0");
  fields.seconds.textContent = String(Math.floor((distance % 60000) / 1000)).padStart(2, "0");
  countdownMessage.textContent = "Prepare o coração para celebrar!";
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

// Link de confirmação com mensagem pronta para a Fabia.
const message = "Olá, Fabia! Gostaria de confirmar minha presença nos 15 anos da Amanda Fernanda, no dia 06/02/2027 às 19h. 💜";
document.getElementById("whatsappLink").href =
  "https://wa.me/5511985691543?text=" + encodeURIComponent(message);
