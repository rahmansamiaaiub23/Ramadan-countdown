// Ramadan 2026 estimated date
const ramadanDate = new Date("February 18, 2026 00:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const diff = ramadanDate - now;
  if (diff < 0) return;

  days.textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
  hours.textContent = Math.floor((diff / (1000 * 60 * 60)) % 24);
  minutes.textContent = Math.floor((diff / (1000 * 60)) % 60);
  seconds.textContent = Math.floor((diff / 1000) % 60);
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Theme toggle
function toggleTheme() {
  const body = document.body;
  const btn = document.querySelector(".theme-toggle");

  body.classList.toggle("dark");
  body.classList.toggle("light");

  btn.textContent = body.classList.contains("dark") ? "💡" : "🌙";
}
