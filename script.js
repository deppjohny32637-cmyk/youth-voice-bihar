// Add your official URLs here before publishing.
const SITE_LINKS = {
  channel: "",      // Example: https://whatsapp.com/channel/...
  group: "",        // Example: https://chat.whatsapp.com/...
  instagram: "",    // Official Instagram URL
  facebook: "",     // Official Facebook URL
  youtube: ""       // Official YouTube URL
};

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll("[data-link]").forEach(link => {
  const key = link.dataset.link;
  if (SITE_LINKS[key]) {
    link.href = SITE_LINKS[key];
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.addEventListener("click", event => {
      event.preventDefault();
      alert("Please add the official " + key + " URL in script.js before publishing.");
    });
  }
});

document.getElementById("joinForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("formNote").textContent =
    "Thank you. This demo form is not connected to a database yet. Connect a secure form service before accepting applications.";
});
