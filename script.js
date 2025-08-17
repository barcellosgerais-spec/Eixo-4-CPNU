function showPopup(id) {
  document.getElementById(id).style.display = "block";
}

function closePopup(id) {
  document.getElementById(id).style.display = "none";
}

document.querySelectorAll(".accordion-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    content.style.display = content.style.display === "block" ? "none" : "block";
  });
});

let currentSection = 0;
const sections = document.querySelectorAll("main section");

function navigate(direction) {
  currentSection = Math.min(Math.max(currentSection + direction, 0), sections.length - 1);
  sections[currentSection].scrollIntoView({ behavior: "smooth" });
}