/* NexaTech landing page interactions — vanilla JavaScript */
(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("primaryNav");
  const backToTop = document.getElementById("backToTop");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Render Lucide icons after the DOM is ready.
  if (window.lucide) window.lucide.createIcons();

  // Keep the mobile menu keyboard accessible and close it after navigation.
  const closeMenu = () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.innerHTML = '<i data-lucide="menu"></i>';
    if (window.lucide) window.lucide.createIcons();
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
    if (window.lucide) window.lucide.createIcons();
  });

  nav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  // Header shadow and back-to-top visibility share one scroll listener.
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 10);
    backToTop.classList.toggle("visible", y > 500);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // Reveal elements when they enter the viewport; show immediately if unsupported.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Count-up metrics. Values are explicitly demo metrics in the page copy.
  const counters = document.querySelectorAll("[data-count]");
  const animateCounter = (element) => {
    const target = Number(element.dataset.count);
    if (!Number.isFinite(target)) return;
    if (reducedMotion) {
      element.textContent = target;
      return;
    }
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }

  // Accessible single-open FAQ accordion.
  const faqButtons = document.querySelectorAll(".faq-question");
  faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const currentItem = button.closest(".faq-item");
      const currentAnswer = document.getElementById(button.getAttribute("aria-controls"));
      const shouldOpen = button.getAttribute("aria-expanded") !== "true";

      faqButtons.forEach((otherButton) => {
        const otherItem = otherButton.closest(".faq-item");
        const otherAnswer = document.getElementById(otherButton.getAttribute("aria-controls"));
        otherButton.setAttribute("aria-expanded", "false");
        otherItem.classList.remove("is-open");
        otherAnswer.hidden = true;
      });

      if (shouldOpen) {
        button.setAttribute("aria-expanded", "true");
        currentItem.classList.add("is-open");
        currentAnswer.hidden = false;
      }
    });
  });

  // Client-side validation. Valid submissions open a prefilled mailto draft;
  // no message is sent or stored by this static website.
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const fields = {
    name: { input: document.getElementById("name"), error: document.getElementById("nameError") },
    email: { input: document.getElementById("email"), error: document.getElementById("emailError") },
    subject: { input: document.getElementById("subject"), error: document.getElementById("subjectError") },
    message: { input: document.getElementById("message"), error: document.getElementById("messageError") }
  };

  const setError = (field, message) => {
    field.error.textContent = message;
    field.input.setAttribute("aria-invalid", message ? "true" : "false");
  };

  Object.values(fields).forEach(({ input, error }) => {
    input.addEventListener("input", () => {
      if (error.textContent) setError({ input, error }, "");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    const name = fields.name.input.value.trim();
    const email = fields.email.input.value.trim();
    const subject = fields.subject.input.value.trim();
    const message = fields.message.input.value.trim();

    setError(fields.name, name.length >= 2 ? "" : "Please enter at least 2 characters.");
    setError(fields.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address.");
    setError(fields.subject, subject.length >= 3 ? "" : "Please enter a subject.");
    setError(fields.message, message.length >= 10 ? "" : "Please enter at least 10 characters.");
    valid = Object.values(fields).every(({ error }) => !error.textContent);

    if (!valid) {
      feedback.textContent = "Please correct the highlighted fields and try again.";
      feedback.className = "form-feedback error";
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:hello@nexatech.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    feedback.textContent = "Your details are valid. Your email app will open with a prepared draft; review it and send it yourself.";
    feedback.className = "form-feedback success";
    window.location.href = mailto;
  });
})();