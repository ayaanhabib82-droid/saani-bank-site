const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

document.querySelector("#year").textContent = String(new Date().getFullYear());

const savingsForm = document.querySelector("#savings-form");
const calculatorResult = document.querySelector("#calculator-result");

savingsForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const goal = Number(savingsForm.elements.goal.value);
  const current = Number(savingsForm.elements.current.value);
  const monthly = Number(savingsForm.elements.monthly.value);

  if (!Number.isFinite(goal) || !Number.isFinite(current) || !Number.isFinite(monthly) || goal <= 0 || current < 0 || monthly <= 0) {
    calculatorResult.textContent = "Enter a goal above zero, savings of zero or more, and a monthly amount above zero.";
    return;
  }

  if (current >= goal) {
    calculatorResult.textContent = "You have already reached this savings goal.";
    return;
  }

  const months = Math.ceil((goal - current) / monthly);
  const formattedMonths = new Intl.NumberFormat().format(months);
  calculatorResult.textContent = `At this pace, you could reach your goal in about ${formattedMonths} ${months === 1 ? "month" : "months"}.`;
});

const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = String(formData.get("name")).trim();
  const email = String(formData.get("email")).trim();
  const message = String(formData.get("message")).trim();
  const subject = encodeURIComponent(`Saani Bank website enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  window.location.href = `mailto:hello@saanibank.example?subject=${subject}&body=${body}`;
});

const revealTargets = document.querySelectorAll(".intro-content, .section-heading, .service-card, .calculator-card, .care-copy");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach((target) => {
    target.classList.add("reveal-pending");
    revealObserver.observe(target);
  });
}
