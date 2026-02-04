// 1. Smooth Reveal Animation on Scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

const hiddenElements = document.querySelectorAll(
  ".project-card, .about-text, .skill-item",
);

// Add CSS class for transition via JS
const style = document.createElement("style");
style.innerHTML = `
            .project-card, .about-text, .skill-item {
                opacity: 0;
                transform: translateY(30px);
                transition: all 0.8s ease;
            }
            .show {
                opacity: 1;
                transform: translateY(0);
            }
        `;
document.head.appendChild(style);

hiddenElements.forEach((el) => observer.observe(el));

// 2. Simple Typing Effect for Hero Title
const heroText = document.querySelector(".hero-content h2");
const textLoad = () => {
  setTimeout(() => {
    heroText.textContent = "Information Science Student";
  }, 0);
  setTimeout(() => {
    heroText.textContent = "Video Editor";
  }, 4000);
  setTimeout(() => {
    heroText.textContent = "Web Developer";
  }, 8000);
};
textLoad();
setInterval(textLoad, 12000);
