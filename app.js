// Beginner-friendly JavaScript reproducing the reference portfolio interactions

document.addEventListener("DOMContentLoaded", () => {
  setupThemeToggle();
  setupMobileDrawer();
  setupActiveNav();
  setupRevealSections();
  setupTypingEffect();
  setupSkillTabs();
  setupCertTabs();
  setupModals();
  setupCopyEmail();
  setupContactForm();
  setupParticles();
});

// 1. Dark / Light theme toggle
function setupThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const isDark = root.classList.contains("dark");
    root.classList.toggle("dark", !isDark);
    root.classList.toggle("light", isDark);
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to dark theme" : "Switch to light theme"
    );
  });
}

// 2. Mobile navigation drawer toggle
function setupMobileDrawer() {
  const menuBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-nav");
  if (!menuBtn || !drawer) return;

  const links = drawer.querySelectorAll("a");

  menuBtn.addEventListener("click", () => {
    const isOpen = drawer.hasAttribute("hidden");
    if (isOpen) {
      drawer.removeAttribute("hidden");
    } else {
      drawer.setAttribute("hidden", "");
    }
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      drawer.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// 3. Highlight active navbar link on scroll & click
function setupActiveNav() {
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  if (!links.length || !sections.length) return;

  function setActive(id) {
    links.forEach((link) => {
      const target = link.getAttribute("href");
      link.classList.toggle("is-active", target === `#${id}`);
    });
  }

  links.forEach((link) => {
    link.addEventListener("click", () => {
      const id = (link.getAttribute("href") || "").replace("#", "");
      if (id) setActive(id);
    });
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

// 4. Scroll-triggered section reveal
function setupRevealSections() {
  const blocks = document.querySelectorAll(".reveal-element");
  if (!blocks.length) return;

  if (!("IntersectionObserver" in window)) {
    blocks.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  blocks.forEach((el) => observer.observe(el));
}

// 5. Terminal typing animation in Hero
function setupTypingEffect() {
  const target = document.getElementById("typing-role");
  if (!target) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const phrases = [
    "IT Student",
    "Java · Python · SQL · C",
    "Sri Shakthi Institute of Engineering and Technology"
  ];

  let idx = 0;
  let charIdx = phrases[0].length;
  let deleting = true;

  function step() {
    const phrase = phrases[idx];
    if (deleting) {
      charIdx -= 1;
      target.textContent = phrase.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        idx = (idx + 1) % phrases.length;
        setTimeout(step, 350);
        return;
      }
      setTimeout(step, 35);
      return;
    }

    charIdx += 1;
    target.textContent = phrase.slice(0, charIdx);
    if (charIdx === phrase.length) {
      deleting = true;
      setTimeout(step, 2200);
      return;
    }
    setTimeout(step, 55);
  }

  setTimeout(step, 3500);
}

// 6. Interactive Skills filter tabs
function setupSkillTabs() {
  const tabs = document.querySelectorAll("[data-skill-filter]");
  const cards = document.querySelectorAll("[data-skill-category]");
  if (!tabs.length || !cards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.skillFilter || "all";

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.skillCategory === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

// 7. Interactive Certifications filter tabs
function setupCertTabs() {
  const tabs = document.querySelectorAll("[data-cert-filter]");
  const cards = document.querySelectorAll("[data-cert-cat]");
  if (!tabs.length || !cards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.certFilter || "all";

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.certCat === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

// 8. Project Gallery & Pending Dialog + Profile Preview Modal
function setupModals() {
  const modal = document.getElementById("info-modal");
  const badge = document.getElementById("modal-badge");
  const title = document.getElementById("modal-title");
  const sub = document.getElementById("modal-subtitle");
  const body = document.getElementById("modal-body");
  const closeBtn = document.getElementById("modal-close");
  const okBtn = document.getElementById("modal-ok-btn");
  if (!modal || !title || !body) return;

  const projectDetails = {
    "journey-dna": {
      title: "JOURNEY DNA",
      subtitle: "Personalized Travel & Trip Planning Web App",
      overview:
        "JOURNEY DNA focuses on helping travelers discover curated destinations, explore map-assisted routes, and organize personalized trip itineraries tailored to their preferences.",
      items: [
        "Personalized trip planning workflow tailored to traveler preferences",
        "Destination discovery and tourist spot highlights",
        "Interactive map integration and route planning view",
        "Organized itinerary structure for day-by-day travel planning"
      ]
    },
    agronexgen: {
      title: "AGRONEXGEN",
      subtitle: "Crop & Leaf Disease Identification Assistant",
      overview:
        "An agriculture-focused application designed to help farmers identify crop and leaf diseases and understand possible treatments and solutions.",
      items: [
        "Leaf and crop disease identification workflow for agricultural support",
        "Structured breakdown of disease symptoms and possible causes",
        "Actionable treatment suggestions and preventive care steps"
      ]
    },
    "ai-qpg": {
      title: "AI QUESTION PAPER GENERATOR",
      subtitle: "Automated Programming Assessment Builder",
      overview:
        "An AI-powered application designed to generate programming-related questions, including MCQs, coding questions and debugging questions.",
      items: [
        "Generates multiple-choice questions (MCQs) for programming topics",
        "Creates hands-on coding problem statements",
        "Produces debugging exercises to test code comprehension"
      ]
    }
  };

  function openModal({ badgeText, heading, subtitleText, htmlContent }) {
    if (badge) badge.textContent = badgeText;
    title.textContent = heading;
    if (sub) sub.textContent = subtitleText;
    body.innerHTML = htmlContent;
    if (typeof modal.showModal === "function") {
      modal.showModal();
    }
  }

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = projectDetails[btn.dataset.openProject];
      if (!data) return;
      const listHtml = data.items.map((item) => `<li>${item}</li>`).join("");
      openModal({
        badgeText: "In Development",
        heading: data.title,
        subtitleText: data.subtitle,
        htmlContent: `<p>${data.overview}</p><ul>${listHtml}</ul>`
      });
    });
  });

  document.querySelectorAll("[data-pending-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.pendingAction || "Link";
      const proj = btn.dataset.projectName || "Project";
      openModal({
        badgeText: "Pending",
        heading: `${proj} — ${action} Pending`,
        subtitleText: "Reference Project Showcase",
        htmlContent: `<p>The ${action.toLowerCase()} link for <strong>${proj}</strong> is not linked yet in this portfolio showcase.</p>`
      });
    });
  });

  const profileBtn = document.getElementById("preview-resume-btn");
  if (profileBtn) {
    profileBtn.addEventListener("click", () => {
      openModal({
        badgeText: "Student Profile",
        heading: "Yashwanth — IT Student",
        subtitleText: "Sri Shakthi Institute of Engineering and Technology",
        htmlContent:
          "<p><strong>Technical Skills:</strong> Java, Python, SQL, C</p><p><strong>Email:</strong> <a href='mailto:yashwanth121718@gmail.com' style='color:#38bdf8;'>yashwanth121718@gmail.com</a></p>"
      });
    });
  }

  [closeBtn, okBtn].forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", () => modal.close());
    }
  });
}

// 9. Copy email button
function setupCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const emailLink = document.getElementById("email-link");
  if (!copyBtn || !emailLink) return;

  copyBtn.addEventListener("click", async () => {
    const email = emailLink.textContent.trim();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      }
      copyBtn.textContent = "Copied!";
    } catch {
      copyBtn.textContent = "Ready";
    }
    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 1800);
  });
}

// 10. Contact form validation
function setupContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();

    feedback.classList.remove("is-success", "is-error");

    if (!name || !email || !subject || !message) {
      feedback.textContent = "Please complete all required fields.";
      feedback.classList.add("is-error");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.classList.add("is-error");
      return;
    }

    feedback.textContent = `Thanks, ${name}! Your message has been validated.`;
    feedback.classList.add("is-success");
    form.reset();
  });
}

// 11. Subtle animated background particles (matches reference aesthetic)
function setupParticles() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const dots = [];
  const count = 28;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < count; i += 1) {
    dots.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.6
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(129, 140, 248, 0.55)";

    dots.forEach((d) => {
      d.x = (d.x + d.vx + width) % width;
      d.y = (d.y + d.vy + height) % height;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}
