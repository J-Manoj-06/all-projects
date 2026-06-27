const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinksPanel = document.getElementById("navLinks");
const backToTop = document.getElementById("backToTop");
const loaderOverlay = document.getElementById("loader-overlay");

const loaderTaglines = [
  "Weaving Quality Since Day One...",
  "Preparing Finest Collections...",
  "Silk, Cotton & More Awaiting You...",
  "Maduranthakam's Favourite Cloth House...",
  "Your Family Fashion Destination...",
  "Almost Ready - Just a Thread Away!"
];

let loaderProgress = 0;
let taglineIndex = 0;
const progressFill = document.getElementById("loaderProgressFill");
const percentEl = document.getElementById("loaderPercent");
const loaderTaglineEl = document.getElementById("loaderTagline");

let progressTimer;
let taglineTimer;

function startLoaderSequence() {
  if (!loaderOverlay || !progressFill || !percentEl || !loaderTaglineEl) return;

  taglineTimer = setInterval(() => {
    loaderTaglineEl.style.animation = "none";
    void loaderTaglineEl.offsetWidth;
    loaderTaglineEl.style.animation = "taglineFade 0.5s ease";
    taglineIndex = (taglineIndex + 1) % loaderTaglines.length;
    loaderTaglineEl.textContent = loaderTaglines[taglineIndex];
  }, 420);

  progressTimer = setInterval(() => {
    loaderProgress += Math.random() * 6 + 2;
    if (loaderProgress >= 100) {
      loaderProgress = 100;
      clearInterval(progressTimer);
      clearInterval(taglineTimer);
      loaderTaglineEl.textContent = "Welcome! Step Inside 🎉";

      setTimeout(() => {
        loaderOverlay.classList.add("hidden");
        setTimeout(() => {
          const overlay = document.getElementById("loader-overlay");
          if (overlay) overlay.remove();
        }, 900);
      }, 500);
    }
    progressFill.style.width = `${loaderProgress}%`;
    percentEl.textContent = `${Math.floor(loaderProgress)}%`;
  }, 60);
}

const typewriterEl = document.querySelector(".typewriter");
const typewriterText = typewriterEl?.dataset.text || "";
const heroTagline = document.querySelector(".hero-tagline");
const heroScrollIndicator = document.getElementById("heroScrollIndicator");
const heroSection = document.querySelector(".hero");

const slides = [...document.querySelectorAll(".hero-slideshow .slide")];
const heroDots = [...document.querySelectorAll(".slide-dots .dot")];
const taglines = [
  "Finest Silk Sarees for Every Celebration",
  "A Rainbow of Colours - Just for You",
  "Traditional Weaves, Modern Hearts",
  "Dressed for Every Occasion",
  "Elegance in Every Thread",
  "Feel the Fabric, Live the Tradition"
];
let currentHeroSlide = 0;
let heroSlideInterval;

const reviewCards = [...document.querySelectorAll(".review-card")];
const reviewDots = [...document.querySelectorAll(".slider-dots .dot")];
let activeReviewSlide = 0;
let reviewSliderInterval = null;

const products = [
  { id: 1, name: "Kanjivaram Silk Saree", category: "sarees", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400", price: "₹2,500 - ₹8,000", tag: "Traditional | Silk" },
  { id: 2, name: "Cotton Saree (Everyday Wear)", category: "sarees", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400", price: "₹450 - ₹1,200", tag: "Traditional | Cotton" },
  { id: 3, name: "Chettinad Cotton Saree", category: "sarees", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400", price: "₹600 - ₹1,800", tag: "Traditional | Chettinad" },
  { id: 4, name: "Kora Silk Saree", category: "sarees", image: "kora.jpeg", price: "₹1,800 - ₹5,500", tag: "Traditional | Silk" },
  { id: 5, name: "Madurai Sungudi Saree", category: "sarees", image: "madurai.jpeg", price: "₹700 - ₹2,000", tag: "Traditional | Cotton" },
  { id: 6, name: "Pattu Pavadai (Half Saree Set)", category: "sarees", image: "pattu.jpeg", price: "₹800 - ₹2,500", tag: "Traditional | Girls" },
  { id: 7, name: "Bridal Silk Saree (Wedding)", category: "sarees", image: "bridal.jpeg", price: "₹5,000 - ₹15,000", tag: "Bridal | Silk" },
  { id: 8, name: "Pochampally Ikat Saree", category: "sarees", image: "pocha.jpeg", price: "₹900 - ₹3,000", tag: "Traditional | Ikat" },
  { id: 9, name: "Linen Saree (Casual)", category: "sarees", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=60", price: "₹550 - ₹1,500", tag: "Casual | Linen" },
  { id: 10, name: "Organza Silk Saree", category: "sarees", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&q=60", price: "₹1,200 - ₹4,000", tag: "Festive | Silk" },
  { id: 11, name: "Tant Saree (West Bengal Style)", category: "sarees", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&q=60", price: "₹400 - ₹900", tag: "Casual | Cotton" },
  { id: 12, name: "Bandhani Saree", category: "sarees", image: "bandha.jpeg", price: "₹750 - ₹2,200", tag: "Festive | Tie-Dye" },
  { id: 13, name: "Designer Silk Saree (Party Wear)", category: "sarees", image: "https://images.unsplash.com/photo-1537832816519-689ad163238b?w=400&q=60", price: "₹2,000 - ₹6,000", tag: "Party | Silk" },
  { id: 14, name: "Chiffon Printed Saree", category: "sarees", image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&q=60", price: "₹500 - ₹1,400", tag: "Casual | Chiffon" },
  { id: 15, name: "Georgette Embroidery Saree", category: "sarees", image: "george.jpeg", price: "₹1,000 - ₹3,500", tag: "Festive | Georgette" },
  { id: 16, name: "Pure Cotton Veshti (White)", category: "men", image: "dhoti.jpeg", price: "₹250 - ₹700", tag: "Traditional | Veshti | Men" },
  { id: 17, name: "Silk Veshti (Gold Border - Wedding)", category: "men", image: "https://images.pexels.com/photos/8839887/pexels-photo-8839887.jpeg?w=400", price: "₹800 - ₹2,500", tag: "Bridal | Veshti | Men" },
  { id: 18, name: "Veshti & Shirt Combo Set", category: "men", image: "https://images.pexels.com/photos/8934985/pexels-photo-8934985.jpeg?w=400", price: "₹600 - ₹1,800", tag: "Traditional | Set | Men" },
  { id: 19, name: "Dhoti Kurta Set (Ethnic)", category: "men", image: "https://images.pexels.com/photos/7679730/pexels-photo-7679730.jpeg?w=400", price: "₹700 - ₹2,000", tag: "Ethnic | Kurta | Men" },
  { id: 20, name: "Panchakacham Veshti (Temple Style)", category: "men", image: "https://images.pexels.com/photos/8839888/pexels-photo-8839888.jpeg?w=400&h=400", price: "₹400 - ₹1,200", tag: "Traditional | Temple | Veshti | Men" },
  { id: 21, name: "Lungi (Checks & Stripes)", category: "men", image: "https://images.pexels.com/photos/8934985/pexels-photo-8934985.jpeg?w=400&h=400", price: "₹150 - ₹400", tag: "Casual | Lungi | Men" },
  { id: 22, name: "Men's Kurta Pajama Set", category: "men", image: "https://images.pexels.com/photos/7679730/pexels-photo-7679730.jpeg?w=400&h=400", price: "₹500 - ₹1,500", tag: "Ethnic | Festive | Men" },
  { id: 23, name: "Men's Sherwani (Wedding)", category: "men", image: "https://images.pexels.com/photos/6626903/pexels-photo-6626903.jpeg?w=400", price: "₹2,000 - ₹8,000", tag: "Bridal | Sherwani | Men" },
  { id: 24, name: "Angavastram (Temple Cloth)", category: "men", image: "https://images.pexels.com/photos/8839887/pexels-photo-8839887.jpeg?w=400&h=400", price: "₹200 - ₹800", tag: "Traditional | Angavastram | Men" },
  { id: 25, name: "Men's Nehru Jacket Set", category: "men", image: "https://images.pexels.com/photos/6626903/pexels-photo-6626903.jpeg?w=400&h=400", price: "₹900 - ₹2,500", tag: "Ethnic | Festive | Men" },
  { id: 26, name: "Men's Formal Shirt (White/Blue)", category: "men", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400", price: "₹350 - ₹900", tag: "Men | Formal" },
  { id: 27, name: "Men's Casual T-Shirt", category: "men", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", price: "₹200 - ₹600", tag: "Men | Casual" },
  { id: 28, name: "Men's Denim Jeans", category: "men", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400", price: "₹600 - ₹1,800", tag: "Men | Denim" },
  { id: 29, name: "Men's Polo T-Shirt", category: "men", image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400", price: "₹300 - ₹800", tag: "Men | Polo" },
  { id: 30, name: "Men's Chinos / Trousers", category: "men", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400", price: "₹500 - ₹1,400", tag: "Men | Trousers" },
  { id: 31, name: "Men's Linen Shirt (Summer)", category: "men", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400", price: "₹400 - ₹1,100", tag: "Men | Linen" },
  { id: 32, name: "Men's Track Suit / Gym Wear", category: "men", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400", price: "₹400 - ₹1,000", tag: "Men | Sports" },
  { id: 33, name: "Men's Blazer (Party)", category: "men", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400", price: "₹1,200 - ₹4,000", tag: "Men | Party" },
  { id: 34, name: "Men's Half Sleeve Shirt (Check)", category: "men", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=60", price: "₹350 - ₹850", tag: "Men | Casual" },
  { id: 35, name: "Men's Shorts (Bermuda)", category: "men", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=60", price: "₹250 - ₹700", tag: "Men | Casual" },
  { id: 36, name: "Men's Jacket / Hoodie", category: "men", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=60", price: "₹600 - ₹2,000", tag: "Men | Winter" },
  { id: 37, name: "Men's Underwear & Innerwear Pack", category: "men", image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&q=60", price: "₹120 - ₹500", tag: "Men | Essentials" },
  { id: 38, name: "Women's Churidar Suit (Printed)", category: "women", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80", price: "₹600 - ₹2,000", tag: "Women | Ethnic" },
  { id: 39, name: "Women's Salwar Kameez Set", category: "women", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&q=80", price: "₹550 - ₹1,800", tag: "Women | Ethnic | Salwar" },
  { id: 40, name: "Women's Kurti (Casual)", category: "women", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&q=80", price: "₹300 - ₹900", tag: "Women | Kurti | Casual" },
  { id: 41, name: "Women's Long Skirt & Top", category: "women", image: "https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=400&q=80", price: "₹450 - ₹1,200", tag: "Women | Casual" },
  { id: 42, name: "Women's Leggings & Churidar (Pack)", category: "women", image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&q=80", price: "₹150 - ₹400", tag: "Women | Essentials" },
  { id: 43, name: "Women's Anarkali Dress (Festive)", category: "women", image: "https://images.unsplash.com/photo-1559070081-a78b7cc5af63?w=400&q=80", price: "₹800 - ₹2,500", tag: "Women | Festive" },
  { id: 44, name: "Women's Palazzo Set", category: "women", image: "https://images.unsplash.com/photo-1537832816519-689ad163238b?w=400&q=80", price: "₹500 - ₹1,500", tag: "Women | Casual" },
  { id: 45, name: "Women's Gown (Party Wear)", category: "women", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80", price: "₹900 - ₹3,000", tag: "Women | Party" },
  { id: 46, name: "Women's Coord Set (Western)", category: "women", image: "https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=400&q=60", price: "₹700 - ₹2,200", tag: "Women | Western" },
  { id: 47, name: "Women's Blouse (Plain & Printed)", category: "women", image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&q=60", price: "₹200 - ₹700", tag: "Women | Blouse" },
  { id: 48, name: "Women's Night Wear / Nighty", category: "women", image: "https://images.unsplash.com/photo-1559070081-a78b7cc5af63?w=400&q=60", price: "₹300 - ₹900", tag: "Women | Night Wear" },
  { id: 49, name: "Women's Inner Wear / Bra Set", category: "women", image: "https://images.unsplash.com/photo-1537832816519-689ad163238b?w=400&q=60", price: "₹150 - ₹500", tag: "Women | Essentials" },
  { id: 50, name: "Boys' T-Shirt & Shorts Set", category: "kids", image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400", price: "₹250 - ₹700", tag: "Kids | Boys" },
  { id: 51, name: "Boys' School Uniform Set", category: "kids", image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=400", price: "₹400 - ₹1,000", tag: "Kids | School | Boys" },
  { id: 52, name: "Boys' Party Wear Suit", category: "kids", image: "https://images.unsplash.com/photo-1555009393-f20bdb245c4d?w=400", price: "₹600 - ₹1,800", tag: "Kids | Party | Boys" },
  { id: 53, name: "Boys' Denim Jeans & Shirt", category: "kids", image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&q=60", price: "₹350 - ₹900", tag: "Kids | Casual | Boys" },
  { id: 54, name: "Boys' Traditional Veshti Set (Mini)", category: "kids", image: "https://images.pexels.com/photos/8839888/pexels-photo-8839888.jpeg?w=400&h=300", price: "₹300 - ₹900", tag: "Kids | Traditional | Boys" },
  { id: 55, name: "Boys' Kurta Pajama (Festival)", category: "kids", image: "https://images.pexels.com/photos/7679730/pexels-photo-7679730.jpeg?w=400&h=300", price: "₹350 - ₹1,000", tag: "Kids | Ethnic | Boys" },
  { id: 56, name: "Boys' Track Suit", category: "kids", image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=400&q=60", price: "₹300 - ₹800", tag: "Kids | Sports | Boys" },
  { id: 57, name: "Boys' Printed Hoodie", category: "kids", image: "https://images.unsplash.com/photo-1555009393-f20bdb245c4d?w=400&q=60", price: "₹400 - ₹1,000", tag: "Kids | Casual | Boys" },
  { id: 58, name: "Girls' Frock (Casual)", category: "kids", image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400", price: "₹250 - ₹700", tag: "Kids | Girls" },
  { id: 59, name: "Girls' Pattu Pavadai (Silk Skirt)", category: "kids", image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&q=50", price: "₹600 - ₹2,500", tag: "Kids | Traditional | Girls" },
  { id: 60, name: "Girls' Party Dress (Net/Frill)", category: "kids", image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&q=60", price: "₹400 - ₹1,500", tag: "Kids | Party | Girls" },
  { id: 61, name: "Girls' Salwar Kameez (Printed)", category: "kids", image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&q=50", price: "₹350 - ₹1,000", tag: "Kids | Ethnic | Girls" },
  { id: 62, name: "Girls' School Uniform (Skirt & Shirt)", category: "kids", image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=400&q=50", price: "₹400 - ₹900", tag: "Kids | School | Girls" },
  { id: 63, name: "Girls' Lehenga Set (Festival)", category: "kids", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&q=50", price: "₹700 - ₹2,000", tag: "Kids | Festive | Girls" },
  { id: 64, name: "Girls' T-Shirt & Jegging Set", category: "kids", image: "https://images.unsplash.com/photo-1555009393-f20bdb245c4d?w=400&q=50", price: "₹250 - ₹700", tag: "Kids | Casual | Girls" },
  { id: 65, name: "Girls' Half Saree Set (Teen)", category: "kids", image: "https://images.unsplash.com/photo-1559070081-a78b7cc5af63?w=400&q=50", price: "₹900 - ₹3,000", tag: "Kids | Traditional | Girls" },
  { id: 66, name: "Baby Romper Set (0-12 months)", category: "baby", image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400", price: "₹150 - ₹450", tag: "Baby | Infant" },
  { id: 67, name: "Baby Jabla Cotton Set", category: "baby", image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&q=60", price: "₹120 - ₹350", tag: "Baby | Cotton" },
  { id: 68, name: "Baby Blanket & Wrap Set", category: "baby", image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=400&q=40", price: "₹200 - ₹600", tag: "Baby | Winter" },
  { id: 69, name: "Baby Festival Dress Set", category: "baby", image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&q=40", price: "₹300 - ₹900", tag: "Baby | Festive" },
  { id: 70, name: "Baby Sweater & Cap Combo", category: "baby", image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&q=40", price: "₹250 - ₹700", tag: "Baby | Winter" }
];

const catalogGrid = document.getElementById("catalogGrid");
const catalogTabs = [...document.querySelectorAll(".catalog-tab")];
const catalogSearch = document.getElementById("catalogSearch");
const catalogCount = document.getElementById("catalogCount");
const catalogEmpty = document.getElementById("catalogEmpty");
const loadMoreBtn = document.getElementById("loadMoreBtn");

const enquiryModal = document.getElementById("enquiryModal");
const enquiryTitle = document.getElementById("enquiryTitle");
const enquiryClose = document.getElementById("enquiryClose");
const enquiryWhatsapp = document.getElementById("enquiryWhatsapp");

const googleMapsLink = "https://maps.google.com/?q=12.5090328,79.887348";

let activeCatalogFilter = "all";
let searchTerm = "";
let visibleItems = 16;

const promoBanners = {
  16: {
    className: "promo-one",
    text: "🎊 WEDDING SEASON SPECIAL - Get 10% OFF on all Silk Sarees & Veshtis!",
    ctaLabel: "Call Now",
    ctaHref: "tel:+919677319095"
  },
  32: {
    className: "promo-two",
    text: "🧒 KIDS FESTIVAL SALE - Flat ₹100 OFF on Kids Traditional Wear!",
    ctaLabel: "WhatsApp Us",
    ctaHref: "https://wa.me/919677319095"
  },
  48: {
    className: "promo-three",
    text: "👔 MEN'S WEAR OFFER - Buy 2 Shirts, Get 1 FREE on selected brands!",
    ctaLabel: "Visit Store",
    ctaHref: googleMapsLink
  }
};

function typeWriterEffect(text, el, speed = 90) {
  if (!el) return;
  let i = 0;
  el.textContent = "";

  const typer = setInterval(() => {
    el.textContent += text.charAt(i);
    i += 1;
    if (i >= text.length) {
      clearInterval(typer);
    }
  }, speed);
}

function setActiveSlide(index) {
  reviewCards.forEach((card, i) => {
    card.classList.toggle("active", i === index);
  });

  reviewDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });

  activeReviewSlide = index;
}

function startSlider() {
  reviewSliderInterval = setInterval(() => {
    const next = (activeReviewSlide + 1) % reviewCards.length;
    setActiveSlide(next);
  }, 4000);
}

function resetSlider() {
  clearInterval(reviewSliderInterval);
  startSlider();
}

function ensureSlideLoaded(index) {
  const slide = slides[index];
  if (!slide) return;
  if (!slide.style.backgroundImage && slide.dataset.bg) {
    slide.style.backgroundImage = `url('${slide.dataset.bg}')`;
  }
}

function updateHeroTagline(index) {
  if (!heroTagline) return;
  heroTagline.classList.add("fade-out");
  window.setTimeout(() => {
    heroTagline.textContent = taglines[index] || taglines[0];
    heroTagline.classList.remove("fade-out");
  }, 600);
}

function goToSlide(index, updateTagline = true) {
  if (!slides.length) return;
  ensureSlideLoaded(index);

  slides[currentHeroSlide].classList.remove("active");
  heroDots[currentHeroSlide]?.classList.remove("active");

  currentHeroSlide = index;
  slides[currentHeroSlide].classList.add("active");
  heroDots[currentHeroSlide]?.classList.add("active");

  if (updateTagline) {
    updateHeroTagline(currentHeroSlide);
  }
}

function nextSlide() {
  if (!slides.length) return;
  const next = (currentHeroSlide + 1) % slides.length;
  goToSlide(next);
}

function startHeroSlideshow() {
  if (!slides.length) return;
  clearInterval(heroSlideInterval);
  heroSlideInterval = setInterval(nextSlide, 4000);
}

function stopHeroSlideshow() {
  clearInterval(heroSlideInterval);
}

function hasAny(tagValue, keywords) {
  const text = tagValue.toLowerCase();
  return keywords.some((keyword) => text.includes(keyword));
}

function getFilteredProducts() {
  const byCategory = products.filter((product) => {
    const tag = product.tag;

    switch (activeCatalogFilter) {
      case "sarees":
        return hasAny(tag, ["silk", "cotton", "saree", "chiffon"]);
      case "men":
        return hasAny(tag, ["men", "veshti", "lungi", "sherwani"]);
      case "women":
        return hasAny(tag, ["women", "kurti", "salwar"]);
      case "kids":
        return hasAny(tag, ["kids", "girls", "boys", "school"]);
      case "traditional":
        return hasAny(tag, ["traditional", "bridal", "ethnic"]);
      case "western":
        return hasAny(tag, ["western", "casual", "denim", "party"]);
      case "ethnic":
        return hasAny(tag, ["ethnic", "festive", "kurta"]);
      case "baby":
        return hasAny(tag, ["baby", "infant"]);
      default:
        return true;
    }
  });

  const query = searchTerm.trim().toLowerCase();
  return byCategory.filter((product) => product.name.toLowerCase().includes(query));
}

function createProductCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";
  card.dataset.category = `${product.category} ${product.tag.toLowerCase()}`;
  card.setAttribute("data-aos", "fade-up");
  card.setAttribute("data-aos-delay", "100");

  const imgWrap = document.createElement("div");
  imgWrap.className = "card-img-wrapper";

  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;
  img.loading = "lazy";

  const overlay = document.createElement("div");
  overlay.className = "card-overlay";
  overlay.innerHTML = `
    <span class="overlay-view">View Details</span>
    <button class="enquiry-btn" type="button" data-product="${product.name}">🛍️ Enquire Now</button>
  `;

  const categoryTag = document.createElement("span");
  categoryTag.className = "category-tag";
  categoryTag.textContent = product.tag;

  const wishlistBtn = document.createElement("button");
  wishlistBtn.className = "wishlist-btn";
  wishlistBtn.type = "button";
  wishlistBtn.setAttribute("aria-label", `Add ${product.name} to wishlist`);
  wishlistBtn.textContent = "🤍";

  wishlistBtn.addEventListener("click", () => {
    const active = wishlistBtn.classList.toggle("active");
    wishlistBtn.textContent = active ? "❤️" : "🤍";
  });

  imgWrap.append(img, overlay, categoryTag, wishlistBtn);

  const body = document.createElement("div");
  body.className = "card-body";
  body.innerHTML = `
    <h3 class="product-name">${product.name}</h3>
    <p class="product-price">${product.price}</p>
    <div class="card-actions">
      <button class="call-btn" type="button">📞 Call to Order</button>
      <button class="whatsapp-btn" type="button">💬 WhatsApp</button>
    </div>
  `;

  body.querySelector(".call-btn").addEventListener("click", () => {
    window.location.href = "tel:+919677319095";
  });

  body.querySelector(".whatsapp-btn").addEventListener("click", () => {
    const text = encodeURIComponent(`I am interested in ${product.name}`);
    window.open(`https://wa.me/919677319095?text=${text}`, "_blank");
  });

  overlay.querySelector(".enquiry-btn").addEventListener("click", () => {
    openEnquiryModal(product.name);
  });

  card.append(imgWrap, body);
  return card;
}

function createPromoBanner(config) {
  const banner = document.createElement("article");
  banner.className = `promo-banner ${config.className}`;
  banner.innerHTML = `
    <p>${config.text}</p>
    <a class="promo-cta" href="${config.ctaHref}" ${config.ctaHref.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${config.ctaLabel}</a>
  `;
  return banner;
}

function renderCatalog() {
  const filtered = getFilteredProducts();
  const capped = filtered.slice(0, visibleItems);

  catalogGrid.classList.add("is-fading");
  window.setTimeout(() => {
    catalogGrid.innerHTML = "";

    capped.forEach((product, index) => {
      catalogGrid.appendChild(createProductCard(product));
      const position = index + 1;
      if (promoBanners[position]) {
        catalogGrid.appendChild(createPromoBanner(promoBanners[position]));
      }
    });

    catalogCount.textContent = `Showing ${capped.length} of ${filtered.length} items`;
    catalogEmpty.hidden = filtered.length !== 0;
    loadMoreBtn.hidden = capped.length >= filtered.length || filtered.length === 0;

    catalogGrid.classList.remove("is-fading");
    if (typeof AOS !== "undefined") {
      AOS.refreshHard();
    }
  }, 130);
}

function openEnquiryModal(productName) {
  enquiryTitle.textContent = `Enquire About ${productName}`;
  const msg = encodeURIComponent(`Hi! I am enquiring about ${productName}`);
  enquiryWhatsapp.href = `https://wa.me/919677319095?text=${msg}`;
  enquiryModal.classList.add("show");
  enquiryModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeEnquiryModal() {
  enquiryModal.classList.remove("show");
  enquiryModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

catalogTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeCatalogFilter = tab.dataset.filter;
    visibleItems = 16;
    catalogTabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    renderCatalog();
  });
});

catalogSearch?.addEventListener("input", () => {
  searchTerm = catalogSearch.value;
  visibleItems = 16;
  renderCatalog();
});

loadMoreBtn?.addEventListener("click", () => {
  visibleItems += 16;
  renderCatalog();
});

enquiryClose?.addEventListener("click", closeEnquiryModal);
enquiryModal?.addEventListener("click", (event) => {
  if (event.target === enquiryModal) {
    closeEnquiryModal();
  }
});

reviewDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const index = Number(dot.dataset.index);
    setActiveSlide(index);
    resetSlider();
  });
});

heroDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const index = Number(dot.dataset.index);
    goToSlide(index);
    startHeroSlideshow();
  });
});

heroScrollIndicator?.addEventListener("click", () => {
  const nextSection = heroSection?.nextElementSibling;
  if (nextSection) {
    const offset = navbar.offsetHeight + 16;
    const top = nextSection.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopHeroSlideshow();
  } else {
    startHeroSlideshow();
  }
});

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinksPanel.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("scroll", () => {
  navbar.classList.toggle("solid", window.scrollY > 40);
  backToTop.classList.toggle("show", window.scrollY > 200);
});

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;

    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    navLinksPanel.classList.remove("open");
    menuToggle?.classList.remove("active");
    menuToggle?.setAttribute("aria-expanded", "false");

    const offset = navbar.offsetHeight + 40;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const counterObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = Number(counter.dataset.target);
      const isDecimal = !Number.isInteger(target);
      const duration = 1300;
      const startTime = performance.now();

      const update = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = target * progress;

        if (isDecimal) {
          counter.textContent = `${value.toFixed(1)} ⭐`;
        } else {
          counter.textContent = `${Math.floor(value)}+`;
        }

        if (progress < 1) {
          requestAnimationFrame(update);
        } else if (isDecimal) {
          counter.textContent = `${target.toFixed(1)} ⭐`;
        } else {
          counter.textContent = `${target}+`;
        }
      };

      requestAnimationFrame(update);
      obs.unobserve(counter);
    });
  },
  { threshold: 0.45 }
);

document.querySelectorAll(".counter").forEach((counter) => {
  counterObserver.observe(counter);
});

const lightbox = document.getElementById("lightbox");
const lightboxCard = document.getElementById("lightboxCard");
const lightboxLabel = document.getElementById("lightboxLabel");
const lightboxClose = document.getElementById("lightboxClose");

function openLightbox(source) {
  lightboxCard.className = "lightbox-card";
  lightboxLabel.textContent = source.dataset.label || "Collection";
  const imageUrl = source.dataset.image || source.querySelector("img")?.src || "";
  lightboxCard.style.backgroundImage = imageUrl ? `url('${imageUrl}')` : "none";
  lightboxCard.style.backgroundSize = "cover";
  lightboxCard.style.backgroundPosition = "center";
  lightbox.classList.add("show");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".gallery-card").forEach((card) => {
  card.addEventListener("click", () => openLightbox(card));
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("show")) {
    closeLightbox();
  }
  if (event.key === "Escape" && enquiryModal.classList.contains("show")) {
    closeEnquiryModal();
  }
});

window.addEventListener("load", () => {
  AOS.init({
    duration: 900,
    once: true,
    easing: "ease-out-cubic"
  });

  startLoaderSequence();

  typeWriterEffect(typewriterText, typewriterEl);
  setActiveSlide(0);
  startSlider();
  ensureSlideLoaded(0);
  goToSlide(0, false);
  startHeroSlideshow();
  renderCatalog();
});
