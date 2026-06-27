const menuToggle = document.getElementById("menuToggle");
const navList = document.getElementById("navList");
const navLinks = document.querySelectorAll(".nav-list a");
const navbar = document.querySelector(".navbar");
const backToTop = document.getElementById("backToTop");
const yearEl = document.getElementById("year");
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const revealElements = document.querySelectorAll(".reveal");
const sections = document.querySelectorAll("main section[id]");

const categoryGrid = document.getElementById("categoryGrid");
const productGrid = document.getElementById("productGrid");
const filterButtons = document.getElementById("filterButtons");
const productSearch = document.getElementById("productSearch");
const resultsInfo = document.getElementById("resultsInfo");

const imageFallback = "https://placehold.co/800x1000/f6efe2/5a0f1c?text=Raja+Jawli";
const scrollOffset = 86;

const categories = [
  {
    title: "Men's Wear",
    key: "men",
    description: "Shirts, trousers, blazers, ethnic sets, and festive groom styles.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Women's Wear",
    key: "women",
    description: "Elegant sarees, salwar suits, gowns, kurtis, and bridal looks.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Kids Wear",
    key: "kids",
    description: "Comfortable and colorful outfits for boys and girls of all ages.",
    image: "https://images.unsplash.com/photo-1519340333755-c1aa5571fd46?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Tamil Traditional Wear",
    key: "traditional",
    description: "Heritage veshti, temple sarees, and cultural attire for festivals.",
    image: "https://images.unsplash.com/photo-1615887023541-6453f0b151e3?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Sarees Collection",
    key: "women",
    description: "Cotton, pattu, chiffon, and premium festive sarees.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Veshti Collection",
    key: "traditional",
    description: "White border veshti, silk veshti, and wedding veshti sets.",
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Festival Wear",
    key: "festival",
    description: "Pongal and Deepavali special styles for full family shopping.",
    image: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Casual Wear",
    key: "casual",
    description: "Daily comfortable looks with modern cuts and fresh colors.",
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Formal Wear",
    key: "formal",
    description: "Office-ready shirts, trousers, and polished formal outfits.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Party Wear",
    key: "festival",
    description: "Stylish pieces for receptions, celebrations, and special evenings.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Ethnic Wear",
    key: "traditional",
    description: "Traditional Indian ethnic sets with premium textures and detailing.",
    image: "https://images.unsplash.com/photo-1612423284934-2850a4ea6b0f?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Bridal & Occasion Wear",
    key: "premium",
    description: "Signature bridal sarees and rich occasion collections.",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Summer Collection",
    key: "casual",
    description: "Breathable cotton outfits and soft pastel summer picks.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Winter Collection",
    key: "premium",
    description: "Warm layering styles and festive winter essentials.",
    image: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Matching Accessories",
    key: "premium",
    description: "Dupattas, stoles, shawls, and coordinated accessory picks.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80"
  }
];

const products = [
  { name: "Classic Cotton Shirt", category: "Men", description: "Everyday breathable shirt in clean tones.", tag: "Casual", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1602810319428-019690571b5b?auto=format&fit=crop&w=900&q=80", filters: ["men", "casual"] },
  { name: "Checked Formal Shirt", category: "Men", description: "Office-ready pattern with polished finish.", tag: "Formal", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=900&q=80", filters: ["men", "formal", "premium"] },
  { name: "Navy Office Trousers", category: "Men", description: "Comfort fit formal trousers for work days.", tag: "Formal", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80", filters: ["men", "formal"] },
  { name: "Stretch Blue Jeans", category: "Men", description: "Modern fit jeans for daily casual wear.", tag: "Casual", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80", filters: ["men", "casual"] },
  { name: "Festival Kurta Set", category: "Men", description: "Ethnic kurta set with festive detailing.", tag: "Festival", priceLabel: "Festive Special", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80", filters: ["men", "festival", "traditional"] },
  { name: "Tamil Wedding Veshti Set", category: "Traditional", description: "Classic white veshti with rich zari border.", tag: "Traditional", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=80", filters: ["men", "traditional", "premium", "festival"] },
  { name: "Silk Blend Blazer", category: "Men", description: "Occasion blazer for receptions and events.", tag: "Party", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=900&q=80", filters: ["men", "formal", "premium"] },
  { name: "Printed Casual T-Shirt", category: "Men", description: "Soft cotton tee for relaxed daily style.", tag: "Casual", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80", filters: ["men", "casual"] },
  { name: "White Border Veshti", category: "Traditional", description: "Temple and function-ready white border veshti.", tag: "Traditional", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80", filters: ["men", "traditional"] },
  { name: "Silk Groom Dhoti", category: "Traditional", description: "Premium silk dhoti for wedding ceremonies.", tag: "Wedding", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1506629905607-d405d7d213d3?auto=format&fit=crop&w=900&q=80", filters: ["men", "traditional", "festival", "premium"] },

  { name: "Kanchipuram Silk Saree", category: "Women", description: "Grand pattu saree with temple motifs.", tag: "Traditional", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80", filters: ["women", "traditional", "premium", "festival"] },
  { name: "Soft Cotton Saree", category: "Women", description: "Comfortable cotton saree for daily elegance.", tag: "Casual", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1615887023541-6453f0b151e3?auto=format&fit=crop&w=900&q=80", filters: ["women", "casual"] },
  { name: "Party Chiffon Saree", category: "Women", description: "Light drape saree for evening events.", tag: "Party", priceLabel: "Festive Special", image: "https://images.unsplash.com/photo-1612423284934-2850a4ea6b0f?auto=format&fit=crop&w=900&q=80", filters: ["women", "festival", "premium"] },
  { name: "Pattu Bridal Saree", category: "Women", description: "Wedding-ready pattu saree in rich tones.", tag: "Wedding", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80", filters: ["women", "festival", "traditional", "premium"] },
  { name: "Designer Salwar Suit", category: "Women", description: "Elegant salwar suit for festive gatherings.", tag: "Festival", priceLabel: "Festive Special", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80", filters: ["women", "festival"] },
  { name: "Chudidar Comfort Set", category: "Women", description: "Stylish daily chudidar with soft fabric.", tag: "Casual", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80", filters: ["women", "casual"] },
  { name: "Embroidered Kurti", category: "Women", description: "Long kurti with subtle festive embroidery.", tag: "Ethnic", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80", filters: ["women", "casual", "traditional"] },
  { name: "Occasion Gown", category: "Women", description: "Flowy gown for receptions and parties.", tag: "Party", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=80", filters: ["women", "premium", "festival"] },
  { name: "Bridal Lehenga Set", category: "Women", description: "Statement lehenga for wedding functions.", tag: "Wedding", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1583391733956-6c77a0f2f3cf?auto=format&fit=crop&w=900&q=80", filters: ["women", "premium", "festival"] },
  { name: "Western Midi Dress", category: "Women", description: "Smart modern dress for casual outings.", tag: "Casual", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=900&q=80", filters: ["women", "casual"] },
  { name: "Printed Tunic Top", category: "Women", description: "Bright tunic with all-day comfort fit.", tag: "Casual", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=80", filters: ["women", "casual"] },
  { name: "Formal Office Kurti", category: "Women", description: "Clean silhouette for formal office wear.", tag: "Formal", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=900&q=80", filters: ["women", "formal", "premium"] },

  { name: "Boys Printed Shirt", category: "Kids", description: "Soft boys shirt with colorful summer print.", tag: "Casual", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=900&q=80", filters: ["kids", "casual"] },
  { name: "Boys Ethnic Kurta", category: "Kids", description: "Festive ethnic kurta for boys.", tag: "Festival", priceLabel: "Festive Special", image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=900&q=80", filters: ["kids", "festival", "traditional"] },
  { name: "Girls Party Frock", category: "Kids", description: "Layered frock for birthday and parties.", tag: "Party", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80", filters: ["kids", "festival", "premium"] },
  { name: "Kids Festive Set", category: "Kids", description: "Traditional festive outfit for little stars.", tag: "Festival", priceLabel: "Festive Special", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80", filters: ["kids", "festival", "traditional"] },
  { name: "Kids Traditional Pavadai", category: "Kids", description: "Bright pavadai set for temple visits.", tag: "Traditional", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=900&q=80", filters: ["kids", "traditional", "premium"] },
  { name: "Boys Wedding Sherwani", category: "Kids", description: "Mini wedding sherwani for family functions.", tag: "Wedding", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1603898037225-63d7f11a2ccf?auto=format&fit=crop&w=900&q=80", filters: ["kids", "festival", "premium"] },
  { name: "Girls Floral Dress", category: "Kids", description: "Everyday floral dress with playful comfort.", tag: "Casual", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1610375229701-390f5f6cf1c5?auto=format&fit=crop&w=900&q=80", filters: ["kids", "casual"] },
  { name: "Kids Pongal Outfit", category: "Kids", description: "Special traditional wear for Pongal events.", tag: "Festival", priceLabel: "Festive Special", image: "https://images.unsplash.com/photo-1573496529574-be85d6a60704?auto=format&fit=crop&w=900&q=80", filters: ["kids", "festival", "traditional"] },

  { name: "Temple Border Saree", category: "Traditional", description: "Heritage temple border saree in rich weave.", tag: "Traditional", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&w=900&q=80", filters: ["traditional", "women", "premium"] },
  { name: "Silk Veshti Gold Line", category: "Traditional", description: "Silk veshti with elegant zari line border.", tag: "Traditional", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1539701938214-0d9736e1c16b?auto=format&fit=crop&w=900&q=80", filters: ["traditional", "men", "premium"] },
  { name: "Tamil Wedding Attire Combo", category: "Traditional", description: "Coordinated wedding attire for bride and groom.", tag: "Wedding", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=80", filters: ["traditional", "festival", "premium"] },
  { name: "Temple Festival Angavastram", category: "Traditional", description: "Classic angavastram set for temple functions.", tag: "Traditional", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80", filters: ["traditional", "men"] },
  { name: "Pongal Silk Combo", category: "Traditional", description: "Pongal-themed festive saree and veshti combo.", tag: "Festival", priceLabel: "Festive Special", image: "https://images.unsplash.com/photo-1615887023541-6453f0b151e3?auto=format&fit=crop&w=900&q=80", filters: ["traditional", "festival", "premium"] },
  { name: "Deepavali Family Set", category: "Traditional", description: "Family matching traditional outfits for Deepavali.", tag: "Festival", priceLabel: "Festive Special", image: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&w=900&q=80", filters: ["traditional", "festival", "premium"] },

  { name: "Men Summer Linen Shirt", category: "Men", description: "Lightweight linen shirt for warm weather.", tag: "Casual", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1527719327859-c6ce80353573?auto=format&fit=crop&w=900&q=80", filters: ["men", "casual"] },
  { name: "Women Summer Cotton Kurti", category: "Women", description: "Airy cotton kurti for summer comfort.", tag: "Casual", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=80", filters: ["women", "casual"] },
  { name: "Premium Office Blazer", category: "Men", description: "Sharp blazer for formal boardroom style.", tag: "Formal", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80", filters: ["men", "formal", "premium"] },
  { name: "Women's Formal Saree", category: "Women", description: "Subtle formal saree for corporate events.", tag: "Formal", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80", filters: ["women", "formal", "premium"] },
  { name: "Casual Family Matching Tees", category: "Kids", description: "Fun family matching tees for outings.", tag: "Casual", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=80", filters: ["kids", "casual"] },
  { name: "Wedding Reception Kurta", category: "Men", description: "Elegant kurta with festive reception appeal.", tag: "Wedding", priceLabel: "Festive Special", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80", filters: ["men", "festival", "traditional"] },

  { name: "Silk Party Saree", category: "Women", description: "Shimmer silk drape for celebratory evenings.", tag: "Party", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1583391733981-8493f7f6f0d3?auto=format&fit=crop&w=900&q=80", filters: ["women", "festival", "premium"] },
  { name: "Kids Deepavali Kurta", category: "Kids", description: "Bright festive kurta for Deepavali celebrations.", tag: "Festival", priceLabel: "Festive Special", image: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=900&q=80", filters: ["kids", "festival"] },
  { name: "Men's Wedding Sherwani", category: "Men", description: "Grand sherwani for groom and close family.", tag: "Wedding", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=900&q=80", filters: ["men", "festival", "premium", "traditional"] },
  { name: "Women's Designer Lehenga", category: "Women", description: "Bold lehenga set with festive embroidery.", tag: "Wedding", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1617529497471-9218633199c0?auto=format&fit=crop&w=900&q=80", filters: ["women", "festival", "premium"] },
  { name: "Cotton Veshti Daily", category: "Traditional", description: "Simple daily wear veshti with neat border.", tag: "Traditional", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1539701938214-0d9736e1c16b?auto=format&fit=crop&w=900&q=80", filters: ["traditional", "men", "casual"] },
  { name: "Pattu Saree Wedding Gold", category: "Women", description: "Gold tone pattu saree for wedding moments.", tag: "Wedding", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1583391733956-6c77a0f2f3cf?auto=format&fit=crop&w=900&q=80", filters: ["women", "traditional", "festival", "premium"] },

  { name: "Formal Men's White Shirt", category: "Men", description: "Essential white shirt for office and events.", tag: "Formal", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1603252109360-909baaf261c7?auto=format&fit=crop&w=900&q=80", filters: ["men", "formal"] },
  { name: "Women's Office Tunic", category: "Women", description: "Smart tunic for all-day office comfort.", tag: "Formal", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80", filters: ["women", "formal"] },
  { name: "Kids Wedding Frock Gold", category: "Kids", description: "Premium girls frock for wedding attendance.", tag: "Wedding", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1582142306909-195724d33ffc?auto=format&fit=crop&w=900&q=80", filters: ["kids", "festival", "premium"] },
  { name: "Temple Visit Cotton Saree", category: "Traditional", description: "Simple traditional saree for temple visits.", tag: "Traditional", priceLabel: "Budget Friendly", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80", filters: ["women", "traditional"] },
  { name: "Festival Family Combo Pack", category: "Festival", description: "Coordinated family styles for celebrations.", tag: "Festival", priceLabel: "Festive Special", image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=900&q=80", filters: ["festival", "premium", "traditional"] },
  { name: "Premium Silk Angavastram", category: "Traditional", description: "Rich silk angavastram with festive finish.", tag: "Traditional", priceLabel: "Premium", image: "https://images.unsplash.com/photo-1506629905607-d405d7d213d3?auto=format&fit=crop&w=900&q=80", filters: ["traditional", "premium"] }
];

let activeFilter = "all";

function renderCategories() {
  const categoryCards = categories
    .map((item) => {
      return `
        <article class="category-card reveal" data-filter-key="${item.key}" tabindex="0" role="button" aria-label="Filter by ${item.title}">
          <div class="category-image">
            <img loading="lazy" src="${item.image}" alt="${item.title} fashion collection" onerror="this.onerror=null;this.src='${imageFallback}';" />
          </div>
          <div class="category-content">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
        </article>
      `;
    })
    .join("");

  categoryGrid.innerHTML = categoryCards;
}

function renderProducts(list) {
  if (!list.length) {
    productGrid.innerHTML = '<div class="empty-state">No products found. Try another filter or search term.</div>';
    resultsInfo.textContent = "No matching products";
    return;
  }

  productGrid.innerHTML = list
    .map((item) => {
      return `
        <article class="product-card reveal">
          <div class="product-image">
            <span class="product-label">${item.category}</span>
            <img loading="lazy" src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='${imageFallback}';" />
          </div>
          <div class="product-content">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="product-meta">
              <span class="tag-chip">${item.tag}</span>
              <span class="price-chip">${item.priceLabel}</span>
            </div>
            <button class="btn btn-primary enquire-btn">Enquire Now</button>
          </div>
        </article>
      `;
    })
    .join("");

  const filterText = activeFilter === "all" ? "all categories" : activeFilter;
  resultsInfo.textContent = `Showing ${list.length} products in ${filterText}`;
  initRevealsForDynamicCards();
}

function getFilteredProducts() {
  const query = productSearch.value.trim().toLowerCase();

  return products.filter((item) => {
    const inFilter = activeFilter === "all" || item.filters.includes(activeFilter);
    const searchableText = `${item.name} ${item.category} ${item.description} ${item.tag}`.toLowerCase();
    const inSearch = searchableText.includes(query);
    return inFilter && inSearch;
  });
}

function applyFilters() {
  const filtered = getFilteredProducts();
  renderProducts(filtered);
}

function setActiveFilter(filterKey) {
  activeFilter = filterKey;

  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filterKey);
  });

  document.querySelectorAll(".category-card").forEach((card) => {
    card.classList.toggle("active", card.dataset.filterKey === filterKey && filterKey !== "all");
  });

  applyFilters();
}

function handleCategoryCardActions() {
  categoryGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".category-card");
    if (!card) {
      return;
    }
    setActiveFilter(card.dataset.filterKey);
    document.getElementById("products").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  categoryGrid.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    const card = event.target.closest(".category-card");
    if (!card) {
      return;
    }

    event.preventDefault();
    setActiveFilter(card.dataset.filterKey);
    document.getElementById("products").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

// Mobile navigation behavior.
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.classList.toggle("active");
  navList.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navList.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", (event) => {
  const isInside = navList.contains(event.target) || menuToggle.contains(event.target);
  if (!isInside && navList.classList.contains("open")) {
    menuToggle.classList.remove("active");
    navList.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// Smooth anchor scrolling.
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") {
      return;
    }

    const target = document.querySelector(targetId);
    if (!target) {
      return;
    }

    event.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - scrollOffset;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

function updateActiveNav() {
  const marker = window.scrollY + scrollOffset + 15;

  sections.forEach((section) => {
    const link = document.querySelector(`.nav-list a[href="#${section.id}"]`);
    if (!link) {
      return;
    }

    const isActive = marker >= section.offsetTop && marker < section.offsetTop + section.offsetHeight;
    link.classList.toggle("active-link", isActive);
  });
}

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
  backToTop.classList.toggle("show", window.scrollY > 220);
  updateActiveNav();
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Reveal animation setup.
function createRevealObserver() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in-view"));
    return null;
  }

  return new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
}

const revealObserver = createRevealObserver();

function observeRevealElements(scope = document) {
  const elements = scope.querySelectorAll(".reveal");
  if (!revealObserver) {
    elements.forEach((el) => el.classList.add("in-view"));
    return;
  }
  elements.forEach((el) => revealObserver.observe(el));
}

function initRevealsForDynamicCards() {
  observeRevealElements(productGrid);
}

// Product filtering events.
filterButtons.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) {
    return;
  }
  setActiveFilter(button.dataset.filter);
});

productSearch.addEventListener("input", () => {
  applyFilters();
});

// Basic contact form handling.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formNote.textContent = "Thank you. Your inquiry has been sent. Our team will contact you shortly.";
  contactForm.reset();
});

// Initial rendering.
renderCategories();
handleCategoryCardActions();
renderProducts(products);
observeRevealElements();
updateActiveNav();
yearEl.textContent = String(new Date().getFullYear());

// Keep a reference to the initial reveal node list to avoid unused constant warning in editors.
if (revealElements.length === 0) {
  document.body.classList.add("no-reveal-elements");
}
