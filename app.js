const rows = [
  ["69eb98193408fd58645b43c0", "Website", "Standard", "High", "Apr 24, 2026 9:49PM", "-", "Account follow-up"],
  ["6979a60769a16a618e6fe15f", "Social DM", "Standard", "High", "Jan 28, 2026 11:32AM", "-", "Account follow-up"],
  ["6970917f839022621652d6af", "SMS", "Standard", "N/A", "Jan 21, 2026 2:12PM", "-", "Support review"],
  ["6970917f839022621652d6c6", "SMS", "Standard", "N/A", "Jan 21, 2026 2:12PM", "-", "Support review"],
  ["6970917e839022621652d680", "SMS", "Standard", "N/A", "Jan 21, 2026 2:12PM", "-", "Detractor care"],
  ["6970917d839022621652d640", "SMS", "Standard", "N/A", "Jan 21, 2026 2:12PM", "-", "NPS monitor"],
  ["6970917e839022621652d661", "SMS", "Standard", "N/A", "Jan 21, 2026 2:12PM", "-", "Survey callback"],
  ["6970917e839022621652d698", "SMS", "Standard", "N/A", "Jan 21, 2026 2:12PM", "-", "Account follow-up"],
  ["6970917c839022621652d5d7", "SMS", "Standard", "N/A", "Jan 21, 2026 2:12PM", "-", "Account follow-up"],
  ["6970917d839022621652d5fc", "SMS", "Standard", "N/A", "Jan 21, 2026 2:12PM", "-", "Support review"],
  ["6970917f839022621652d621", "SMS", "Standard", "N/A", "Jan 21, 2026 2:12PM", "-", "Account follow-up"],
  ["6970917f839022621652d6dd", "SMS", "Standard", "N/A", "Jan 21, 2026 2:12PM", "-", "Detractor care"],
  ["6970915f839022621652d5b0", "SMS", "Standard", "N/A", "Jan 21, 2026 2:12PM", "-", "Survey callback"],
  ["696fa665fe165074c91ea7c6", "SMS", "Standard", "N/A", "Jan 20, 2026 9:25PM", "-", "Account follow-up"],
  ["696fa665fe165074c91ea7a1", "SMS", "Standard", "N/A", "Jan 20, 2026 9:25PM", "-", "NPS monitor"],
  ["696fa664fe165074c91ea772", "SMS", "Standard", "N/A", "Jan 20, 2026 9:25PM", "-", "Support review"],
  ["696fa664fe165074c91ea743", "SMS", "Standard", "N/A", "Jan 20, 2026 9:25PM", "-", "Survey callback"],
  ["696fa663fe165074c91ea6de", "SMS", "Standard", "N/A", "Jan 20, 2026 9:25PM", "-", "Survey callback"],
  ["696fa664fe165074c91ea70d", "SMS", "Standard", "N/A", "Jan 20, 2026 9:25PM", "-", "Support review"],
  ["696fa662fe165074c91ea6a8", "SMS", "Standard", "N/A", "Jan 20, 2026 9:25PM", "-", "Account follow-up"],
];

const body = document.querySelector("#responseRows");
const menu = document.querySelector("#rowMenu");

function icon(name) {
  const paths = {
    more: '<path d="M12 5h.1M12 12h.1M12 19h.1"/>',
    eye: '<path d="M2 12s3.5-5 10-5 10 5 10 5-3.5 5-10 5S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',
  };

  return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name]}</svg>`;
}

body.innerHTML = rows
  .map((row, index) => {
    const [id, channel, type, quality, time, tags, workflow] = row;
    const qualityClass = quality === "High" ? "high" : "na";
    const active = index === 0 ? " active" : "";

    return `
      <tr>
        <td><input type="checkbox" aria-label="Select response ${id}" /></td>
        <td><button class="row-action${active}" data-row="${index}" aria-label="Open actions for ${id}">${icon("more")}</button></td>
        <td><button class="view-eye" aria-label="View response ${id}">${icon("eye")}</button></td>
        <td>${id}</td>
        <td>${channel}</td>
        <td>${type}</td>
        <td><span class="quality-pill ${qualityClass}">${quality}</span></td>
        <td>${time}</td>
        <td>${tags}</td>
        <td>${workflow}</td>
      </tr>
    `;
  })
  .join("");

document.querySelectorAll(".row-action").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    document.querySelectorAll(".row-action").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const manager = document.querySelector(".record-manager");
    const managerRect = manager.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();

    menu.classList.add("open");
    menu.style.top = `${buttonRect.top - managerRect.top - 5}px`;
    menu.style.left = `${buttonRect.right - managerRect.left + 12}px`;
  });
});

document.addEventListener("click", (event) => {
  if (menu.contains(event.target)) {
    return;
  }

  menu.classList.remove("open");
  document.querySelectorAll(".row-action").forEach((item) => item.classList.remove("active"));
});

menu.addEventListener("click", (event) => {
  event.stopPropagation();
});
