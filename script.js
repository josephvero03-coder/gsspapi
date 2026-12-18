const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const status = document.querySelector("#open-status");

function updateOpenStatus() {
  if (!status) return;

  const now = new Date();
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();

  const hours = {
    0: [8 * 60, 16 * 60],       // Sunday
    6: [8 * 60, 17 * 60],       // Saturday
  };
  const [opens, closes] = hours[day] || [7 * 60, 18 * 60];

  status.textContent = minutes >= opens && minutes < closes
    ? "We're open now — come on in!"
    : "We're closed right now, but we'd love to see you during opening hours.";
}

updateOpenStatus();
setInterval(updateOpenStatus, 60_000);
