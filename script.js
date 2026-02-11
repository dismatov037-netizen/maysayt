// Smooth scroll for internal links (for browsers without CSS smooth scroll support)
document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  if (target.matches('a[href^="#"]')) {
    const href = target.getAttribute("href");
    if (!href || href === "#") return;

    const section = document.querySelector(href);
    if (section) {
      event.preventDefault();
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});

// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("is-open");
    navLinks.classList.toggle("is-open");
  });

  // Close menu when clicking a link (mobile)
  navLinks.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.tagName.toLowerCase() === "a") {
      navToggle.classList.remove("is-open");
      navLinks.classList.remove("is-open");
    }
  });
}

// Basic contact form validation + UX
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function setFieldError(name, message) {
  const field = document.querySelector(`[name="${name}"]`);
  const errorEl = document.querySelector(`.field-error[data-for="${name}"]`);

  if (!field || !errorEl) return;

  if (message) {
    field.classList.add("is-invalid");
    errorEl.textContent = message;
  } else {
    field.classList.remove("is-invalid");
    errorEl.textContent = "";
  }
}

function validateEmail(value) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(value);
}

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = (formData.get("name") || "").toString().trim();
    const email = (formData.get("email") || "").toString().trim();
    const message = (formData.get("message") || "").toString().trim();

    let isValid = true;

    if (!name) {
      setFieldError("name", "Пожалуйста, укажите имя.");
      isValid = false;
    } else {
      setFieldError("name", "");
    }

    if (!email) {
      setFieldError("email", "Пожалуйста, укажите email.");
      isValid = false;
    } else if (!validateEmail(email)) {
      setFieldError("email", "Пожалуйста, введите корректный email.");
      isValid = false;
    } else {
      setFieldError("email", "");
    }

    if (!message) {
      setFieldError("message", "Пожалуйста, напишите сообщение.");
      isValid = false;
    } else {
      setFieldError("message", "");
    }

    if (!isValid) {
      formStatus.textContent = "Проверьте выделенные поля и исправьте ошибки.";
      return;
    }

    // Simulate successful send (no backend connected)
    formStatus.textContent = "Сообщение готово к отправке. Подключите форму к серверу или почтовому сервису.";
    contactForm.reset();
  });
}

// Project buttons — резерв на будущее (на данный момент все проекты ведут на реальные страницы)

// Dynamic year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

