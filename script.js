const form = document.querySelector(".contact-form");
const note = document.querySelector(".form-note");
const nodes = document.querySelectorAll(".node");

nodes.forEach((node) => {
  node.addEventListener("mouseenter", () => {
    node.style.transform = "scale(1.08)";
  });

  node.addEventListener("mouseleave", () => {
    node.style.transform = "scale(1)";
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  note.textContent = "Briefing request captured for this demo site.";
  form.reset();
});
