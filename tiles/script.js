const heroImageUrls = [
  "bg (1).jpeg",
  "bg (2).jpeg",
  "bg (3).jpeg",
  "anuj-logo.svg"
];

const debounce = (fn, wait = 100) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
};

const preloadImages = (urls) => Promise.all(urls.map((url) => new Promise((resolve) => {
  const img = new Image();
  img.onload = resolve;
  img.onerror = resolve;
  img.src = url;
})));

// 1.  // LOADER
const initLoader = async () => {
  const loader = document.getElementById("pageLoader");
  const loaderBrand = document.getElementById("loaderBrand");
  const loaderProgressLine = document.querySelector(".loader-progress-line");
  const unlockStage = document.querySelector(".loader-unlock-stage");

  if (!loader) return;

  await preloadImages(heroImageUrls);

  if (sessionStorage.getItem("loaderSeen")) {
    loader.remove();
    return;
  }

  setTimeout(() => unlockStage?.classList.add("approach"), 180);
  setTimeout(() => unlockStage?.classList.add("unlock"), 860);

  setTimeout(() => {
    loaderBrand?.classList.add("revealed");
    loaderBrand?.classList.add("visible");
  }, 1300);

  setTimeout(() => {
    if (loaderProgressLine) {
      loaderProgressLine.style.transition = "width 800ms linear";
      loaderProgressLine.style.width = "100%";
    }
  }, 1500);

  setTimeout(() => {
    if (loaderBrand) loaderBrand.style.opacity = "0";
    if (unlockStage) unlockStage.style.opacity = "0";
  }, 2500);

  setTimeout(() => {
    loader.classList.add("is-hidden");
    sessionStorage.setItem("loaderSeen", "true");
    setTimeout(() => loader.remove(), 360);
  }, 2820);
};

// 2.  // HERO SLIDESHOW
const initHeroSlideshow = () => {
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dotsWrap = document.getElementById("heroDots");
  const counter = document.getElementById("heroCounter");
  const hero = document.querySelector(".hero");
  if (!slides.length || !dotsWrap || !counter || !hero) return;

  slides.forEach((slide, i) => {
    const bg = slide.dataset.img;
    slide.style.backgroundImage = `url('${bg}')`;
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Slide ${i + 1}`);
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.querySelectorAll("button"));
  let index = 0;
  let interval;
  const total = slides.length;

  const update = () => {
    slides.forEach((s, i) => s.classList.toggle("is-active", i === index));
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
    counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  };

  const goToSlide = (newIndex) => {
    index = (newIndex + total) % total;
    update();
  };

  const start = () => {
    clearInterval(interval);
    interval = setInterval(() => goToSlide(index + 1), 4500);
  };

  update();
  start();

  const onParallax = debounce(() => {
    const y = window.scrollY * 0.3;
    slides.forEach((slide) => {
      slide.style.transform = `translateY(${y}px)`;
    });
  }, 10);

  window.addEventListener("scroll", onParallax, { passive: true });
};

// 3.  // TYPEWRITER HERO
const initTypewriter = () => {
  const node = document.getElementById("heroTypewriter");
  if (!node) return;

  const words = [
    "Transform Spaces.",
    "Define Luxury.",
    "Last a Lifetime.",
    "Tell Your Story."
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const type = () => {
    const currentWord = words[wordIndex];

    if (!deleting) {
      charIndex += 1;
      node.textContent = currentWord.slice(0, charIndex);
      if (charIndex === currentWord.length) {
        deleting = true;
        setTimeout(type, 1000);
        return;
      }
      setTimeout(type, 80);
    } else {
      charIndex -= 1;
      node.textContent = currentWord.slice(0, Math.max(charIndex, 0));
      if (charIndex <= 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
      setTimeout(type, 40);
    }
  };

  type();
};

// 4.  // SCROLL ANIMATION ENGINE
const initScrollAnimationEngine = () => {
  const animNodes = document.querySelectorAll("[data-anim]");
  if (!animNodes.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = Number(entry.target.dataset.delay || 0);
        entry.target.style.transitionDelay = `${Math.min(Math.max(delay, 0), 1000)}ms`;
        entry.target.classList.add("in-view");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  animNodes.forEach((node) => observer.observe(node));
};

// 5.  // COUNTER ANIMATION
const initCounterAnimation = () => {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const animateCount = (el, endValue, duration = 2000) => {
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = easeOutCubic(p);
      el.textContent = Math.floor(eased * endValue).toLocaleString("en-IN");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = Number(entry.target.dataset.counter || 0);
      animateCount(entry.target, target, 2000);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.35 });

  counters.forEach((counter) => obs.observe(counter));
};

// 6.  // NAVBAR SCROLL BEHAVIOR
const initNavbarBehavior = () => {
  const navbar = document.getElementById("navbar");
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (!navbar || !mobileBtn || !mobileMenu) return;

  let lastY = 0;

  const onScroll = debounce(() => {
    const y = window.scrollY;

    navbar.classList.toggle("scrolled", y > 80);

    if (y > lastY && y > 180) {
      navbar.classList.add("hidden");
    } else {
      navbar.classList.remove("hidden");
    }

    lastY = y;
  }, 10);

  window.addEventListener("scroll", onScroll, { passive: true });

  mobileBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    });
  });
};

// 7.  // MARQUEE PAUSE ON HOVER
const initMarqueePause = () => {
  const marquee = document.getElementById("marqueeTrack");
  if (!marquee) return;

  marquee.addEventListener("mouseenter", () => {
    marquee.style.animationPlayState = "paused";
  });

  marquee.addEventListener("mouseleave", () => {
    marquee.style.animationPlayState = "running";
  });
};

// 8.  // PRODUCT CARD HORIZONTAL DRAG SCROLL
const initProductDragScroll = () => {
  const strip = document.getElementById("productStrip");
  const left = document.getElementById("prodLeft");
  const right = document.getElementById("prodRight");
  if (!strip || !left || !right) return;

  let down = false;
  let startX = 0;
  let scrollLeft = 0;

  strip.addEventListener("mousedown", (e) => {
    down = true;
    startX = e.pageX - strip.offsetLeft;
    scrollLeft = strip.scrollLeft;
  });

  ["mouseleave", "mouseup"].forEach((evt) => {
    strip.addEventListener(evt, () => {
      down = false;
    });
  });

  strip.addEventListener("mousemove", (e) => {
    if (!down) return;
    e.preventDefault();
    const x = e.pageX - strip.offsetLeft;
    const walk = (x - startX) * 1.25;
    strip.scrollLeft = scrollLeft - walk;
  });

  left.addEventListener("click", () => strip.scrollBy({ left: -320, behavior: "smooth" }));
  right.addEventListener("click", () => strip.scrollBy({ left: 320, behavior: "smooth" }));

  strip.querySelectorAll(".swatches").forEach((swatchWrap) => {
    swatchWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".swatch");
      if (!btn) return;
      swatchWrap.querySelectorAll(".swatch").forEach((s) => s.classList.remove("active"));
      btn.classList.add("active");
      const card = swatchWrap.closest(".product-card");
      if (!card) return;
      const style = btn.dataset.style;
      const styles = {
        matte: "dashed",
        glossy: "solid",
        satin: "double"
      };
      card.style.borderStyle = styles[style] || "solid";
      card.style.borderColor = "#c9a84c";
    });
  });
};

// 9.  // SIZE GUIDE INTERACTIVE
const initSizeGuide = () => {
  const sizeGrid = document.getElementById("sizeGrid");
  const tooltip = document.getElementById("sizeTooltip");
  const tooltipText = document.getElementById("sizeTooltipText");
  if (!sizeGrid || !tooltip || !tooltipText) return;

  sizeGrid.querySelectorAll(".size-item").forEach((item) => {
    item.addEventListener("click", () => {
      sizeGrid.querySelectorAll(".size-item").forEach((it) => it.classList.remove("active"));
      item.classList.add("active");
      const size = item.dataset.size;
      const info = item.dataset.info;
      tooltipText.textContent = `${size} - ${info}`;
      tooltip.classList.add("open");
    });
  });
};

// 10. // TILE COLOR VISUALIZER
const initTileVisualizer = () => {
  const controls = document.getElementById("visualizerControls");
  const floor = document.getElementById("roomFloor");
  const wall = document.getElementById("roomWall");
  if (!controls || !floor || !wall) return;

  const palettes = {
    marble: ["#e8e6de", "#c8c4b7"],
    slate: ["#4f5558", "#2f3336"],
    terracotta: ["#be6b43", "#8e4927"],
    sage: ["#7a9e7e", "#56705a"],
    midnight: ["#2f2f30", "#111214"],
    beige: ["#b6a88f", "#8f816a"],
    rosewood: ["#6f3c35", "#3f201c"],
    ocean: ["#4f7180", "#2a4855"]
  };

  const applyPattern = (style) => {
    const [a, b] = palettes[style] || palettes.marble;
    floor.style.background = `
      linear-gradient(90deg, ${a} 1px, transparent 1px),
      linear-gradient(${a} 1px, transparent 1px),
      linear-gradient(135deg, ${a}, ${b})`;
    floor.style.backgroundSize = "60px 60px, 60px 60px, cover";

    wall.style.background = `
      linear-gradient(90deg, ${a}66 1px, transparent 1px),
      linear-gradient(${a}66 1px, transparent 1px),
      linear-gradient(180deg, ${b}, ${a})`;
    wall.style.backgroundSize = "60px 60px, 60px 60px, cover";
  };

  applyPattern("marble");

  controls.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      controls.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyPattern(btn.dataset.style);
    });
  });
};

// 11. // TESTIMONIAL SLIDER
const initTestimonialSlider = () => {
  const slider = document.getElementById("testimonialSlider");
  const dotsWrap = document.getElementById("testimonialDots");
  if (!slider || !dotsWrap) return;

  const slides = Array.from(slider.querySelectorAll(".testimonial"));
  if (!slides.length) return;

  let index = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.querySelectorAll("button"));

  const update = () => {
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
  };

  const goTo = (i) => {
    index = (i + slides.length) % slides.length;
    update();
    restart();
  };

  const restart = () => {
    clearInterval(timer);
    timer = setInterval(() => {
      index = (index + 1) % slides.length;
      update();
    }, 5000);
  };

  update();
  restart();
};

// 12. // GALLERY LIGHTBOX
const initGalleryLightbox = () => {
  const grid = document.getElementById("galleryGrid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImage");
  const close = document.getElementById("lightboxClose");
  const prev = document.getElementById("lightboxPrev");
  const next = document.getElementById("lightboxNext");
  if (!grid || !lightbox || !lightboxImg || !close || !prev || !next) return;

  const imgs = Array.from(grid.querySelectorAll("img"));
  let index = 0;

  const open = (i) => {
    index = i;
    lightboxImg.src = imgs[index].src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const shut = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const nav = (dir) => {
    index = (index + dir + imgs.length) % imgs.length;
    lightboxImg.src = imgs[index].src;
  };

  imgs.forEach((img, i) => {
    img.closest(".gallery-item")?.addEventListener("click", () => open(i));
  });

  close.addEventListener("click", shut);
  prev.addEventListener("click", () => nav(-1));
  next.addEventListener("click", () => nav(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) shut();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") shut();
    if (e.key === "ArrowLeft") nav(-1);
    if (e.key === "ArrowRight") nav(1);
  });
};

// 13. // CONTACT FORM TOAST
const initContactFormToast = () => {
  const form = document.getElementById("inquiryForm");
  const toast = document.getElementById("toast");
  if (!form || !toast) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    toast.classList.add("show");
    form.reset();
    setTimeout(() => toast.classList.remove("show"), 4000);
  });
};

// 14. // FLOATING BUTTONS (WhatsApp + Back to Top)
const initFloatingButtons = () => {
  const back = document.getElementById("backToTop");
  if (!back) return;

  back.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const onScroll = debounce(() => {
    back.classList.toggle("show", window.scrollY > 300);
  }, 20);

  window.addEventListener("scroll", onScroll, { passive: true });
};

// 15. // SCROLL PROGRESS BAR
const initScrollProgressBar = () => {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;

  const update = debounce(() => {
    const scrollTop = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? (scrollTop / max) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, ratio))}%`;
  }, 10);

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
};

// 16. // FILTER TABS (Tile Categories)
const initFilterTabs = () => {
  const tabs = document.getElementById("filterTabs");
  const cards = Array.from(document.querySelectorAll("#categoryGrid .tile-card"));
  if (!tabs || !cards.length) return;

  tabs.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-filter]");
    if (!btn) return;

    tabs.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    cards.forEach((card) => {
      const categories = card.dataset.category || "";
      const show = filter === "all" || categories.includes(filter);
      card.classList.toggle("hidden", !show);
    });
  });
};

const init = async () => {
  await initLoader();
  initHeroSlideshow();
  initTypewriter();
  initScrollAnimationEngine();
  initCounterAnimation();
  initNavbarBehavior();
  initMarqueePause();
  initProductDragScroll();
  initSizeGuide();
  initTileVisualizer();
  initTestimonialSlider();
  initGalleryLightbox();
  initContactFormToast();
  initFloatingButtons();
  initScrollProgressBar();
  initFilterTabs();
};

document.addEventListener("DOMContentLoaded", init);
