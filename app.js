// Contact form popup open/close
document.addEventListener("DOMContentLoaded", () => {
  const contactBtn = document.getElementById("contactBtn");
  const modal = document.getElementById("contactForm");
  const closeBtn = document.querySelector(".close");

  contactBtn.addEventListener("click", () => {
    modal.style.display = "block";
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target == modal) modal.style.display = "none";
  });

  // Simple heading animation
  const h1 = document.getElementById("main-heading");
  setTimeout(() => {
    h1.style.opacity = "1";
    h1.style.transform = "translateY(0)";
  }, 500);
});
