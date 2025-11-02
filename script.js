// Анимация появления секций при скролле
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

sections.forEach(sec => {
  sec.classList.add("fade-in");
  observer.observe(sec);
});

// Плавный скролл по навигации
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Простая имитация отправки формы
document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Сообщение отправлено! Спасибо :)");
  e.target.reset();
});
