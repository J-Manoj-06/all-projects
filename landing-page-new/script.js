document.body.classList.add("loading");

const loader = document.querySelector("#loader");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const navAnchors = document.querySelectorAll(".mobile-menu a, .nav-links a");
const progressBar = document.querySelector("#scroll-progress");
const revealItems = document.querySelectorAll(".reveal, .stagger");
const skillFills = document.querySelectorAll(".skill-fill");
const counters = document.querySelectorAll(".counter");
const typingNode = document.querySelector("#hero-typing");
const filters = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");
const magneticButtons = document.querySelectorAll(".magnetic");
const hero = document.querySelector(".hero");
const heroShapes = document.querySelector(".hero-shapes");
const heroParticles = document.querySelector(".hero-particles");
const tiltCards = document.querySelectorAll(".tilt-card");
const whatsappLinks = document.querySelectorAll(".whatsapp-link");
const contactForm = document.querySelector(".contact-form");

// Update this to your WhatsApp number in international format.
const whatsappNumber = "919876543210";
const initialWhatsappText = "Hi%2C%20I%20found%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project";
const whatsappBaseUrl = `https://wa.me/${whatsappNumber}?text=${initialWhatsappText}`;

whatsappLinks.forEach((link) => {
  link.setAttribute("href", whatsappBaseUrl);
});

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hidden");
    document.body.classList.remove("loading");
  }, 1300);
});

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mobileMenu.classList.toggle("open");
  });
}

navAnchors.forEach((anchor) => {
  anchor.addEventListener("click", () => {
    if (mobileMenu.classList.contains("open")) {
      mobileMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

const updateProgress = () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollTop = window.scrollY;
  const ratio = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${Math.min(Math.max(ratio, 0), 100)}%`;
};

window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("visible");

      if (entry.target.classList.contains("stagger")) {
        const children = [...entry.target.children];
        children.forEach((child, index) => {
          child.style.transitionDelay = `${index * 90}ms`;
        });
      }

      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const skillsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        skillFills.forEach((fill) => {
          const progress = fill.getAttribute("data-progress") || "0";
          fill.style.width = `${progress}%`;
        });
        skillsObserver.disconnect();
      }
    });
  },
  { threshold: 0.4 }
);

const skillsSection = document.querySelector("#about");
if (skillsSection) {
  skillsObserver.observe(skillsSection);
}

const animateCount = (counter) => {
  const target = Number(counter.getAttribute("data-target"));
  const duration = 1800;
  const start = performance.now();

  const step = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    const value = Math.floor(progress * target);
    counter.textContent = value.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      counter.textContent = target.toLocaleString();
    }
  };

  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      animateCount(entry.target);
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.5 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const subtitleText = "I build websites, apps & designs that attract customers and grow your business.";
let charIndex = 0;

const typeSubtitle = () => {
  if (!typingNode) {
    return;
  }

  if (charIndex <= subtitleText.length) {
    typingNode.textContent = subtitleText.slice(0, charIndex);
    charIndex += 1;
    setTimeout(typeSubtitle, 42);
  }
};

typeSubtitle();

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const details = String(formData.get("details") || "").trim();

    const message = [
      "Hi, I found your portfolio and I would like to discuss a project.",
      "",
      `Name: ${name}`,
      `WhatsApp/Phone: ${phone}`,
      `Need: ${service}`,
      `Project Details: ${details}`
    ].join("\n");

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
  });
}

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.getAttribute("data-filter");

    filters.forEach((btn) => btn.classList.remove("active"));
    filter.classList.add("active");

    projectCards.forEach((card) => {
      const cardCategory = card.getAttribute("data-category");
      const isVisible = category === "all" || category === cardCategory;
      card.classList.toggle("hidden", !isVisible);
    });
  });
});

magneticButtons.forEach((button) => {
  const strength = 12;

  button.addEventListener("mousemove", (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    button.style.transform = `translate(${(x / rect.width) * strength}px, ${(y / rect.height) * strength}px)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "translate(0, 0)";
  });
});

const parallaxHero = () => {
  if (!hero || !heroShapes) {
    return;
  }

  const scrollY = window.scrollY;
  const movement = Math.min(scrollY * 0.2, 70);
  heroShapes.style.transform = `translateY(${movement * 0.35}px)`;

  if (heroParticles) {
    heroParticles.style.transform = `translateY(${movement * 0.2}px)`;
  }
};

window.addEventListener("scroll", parallaxHero, { passive: true });
parallaxHero();

const addParticles = () => {
  if (!heroParticles) {
    return;
  }

  const particleCount = 100;

  for (let i = 0; i < particleCount; i += 1) {
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.animationDuration = `${6 + Math.random() * 8}s`;
    dot.style.animationDelay = `${Math.random() * 4}s`;
    heroParticles.appendChild(dot);
  }
};

addParticles();

const setupTilt = (card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -10;
    const rotateY = ((x / rect.width) - 0.5) * 10;

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
  });
};

tiltCards.forEach((card) => setupTilt(card));

const track = document.querySelector(".testimonial-track");
if (track) {
  track.innerHTML += track.innerHTML;
}

const yearNode = document.querySelector("#year");
if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}
