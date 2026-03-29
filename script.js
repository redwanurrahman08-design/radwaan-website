// =============================================
// RADWAAN (رضوان) — Complete Website JavaScript V2
// Ancient Essence, Modern Mastery
// Mobile-First, Performance Optimized
// =============================================

// ---- PRODUCT CATALOG ----
const PRODUCTS = [
    {
        id: 1, name: "Oud Al Firdaus", nameAr: "عود الفردوس", subtitle: "The Signature Oud",
        category: "attar", categoryLabel: "Attar Collection", image: "assets/attar-collection.jpeg",
        description: "A majestic oud attar crafted from the finest aged agarwood. Rich, deep oud is layered with velvety Damascus rose and warm amber, creating an opulent fragrance that lingers beautifully for hours. This is our signature — the scent that defines RADWAAN.",
        shortDesc: "Rich oud, velvety rose, warm amber. Our signature attar.",
        sizes: [{ label: "6ml", price: 5500 }, { label: "12ml", price: 9000 }],
        notes: { top: "Saffron, Bergamot", heart: "Agarwood, Damascus Rose", base: "Amber, White Musk, Sandalwood" },
        details: { Type: "Concentrated Perfume Oil", Longevity: "12–18 Hours", Sillage: "Intimate to Moderate", Alcohol: "Alcohol-Free", Ingredients: "Premium Natural" },
        featured: true
    },
    {
        id: 2, name: "Misk Al Khitam", nameAr: "مسك الختام", subtitle: "The Finest Musk",
        category: "attar", categoryLabel: "Attar Collection", image: "assets/attar-collection.jpeg",
        description: "A pure, ethereal white musk attar that embodies cleanliness and grace. Soft powdery musk is blended with delicate floral notes and a whisper of sandalwood, creating a fragrance that is both comforting and captivating. Perfect for daily wear and special occasions.",
        shortDesc: "Pure white musk, soft florals, sandalwood whisper.",
        sizes: [{ label: "6ml", price: 3500 }, { label: "12ml", price: 6000 }],
        notes: { top: "Aldehydes, Fresh Air", heart: "White Musk, Jasmine", base: "Sandalwood, Soft Amber" },
        details: { Type: "Concentrated Perfume Oil", Longevity: "10–14 Hours", Sillage: "Intimate", Alcohol: "Alcohol-Free", Ingredients: "Premium Natural" },
        featured: true
    },
    {
        id: 3, name: "Ward Al Taif", nameAr: "ورد الطائف", subtitle: "Rose of the Valley",
        category: "attar", categoryLabel: "Attar Collection", image: "assets/attar-collection.jpeg",
        description: "An exquisite rose attar inspired by the legendary roses of Taif. Thousands of hand-picked rose petals are distilled into a precious oil that is rich, romantic, and deeply complex. A timeless fragrance for those who appreciate nature's finest bloom.",
        shortDesc: "Precious Taif rose, saffron, rich amber warmth.",
        sizes: [{ label: "6ml", price: 2800 }, { label: "12ml", price: 4800 }],
        notes: { top: "Saffron, Green Leaves", heart: "Taif Rose, Geranium", base: "Amber, Musk, Oud" },
        details: { Type: "Concentrated Perfume Oil", Longevity: "10–16 Hours", Sillage: "Moderate", Alcohol: "Alcohol-Free", Ingredients: "Premium Natural" },
        featured: false
    },
    {
        id: 4, name: "Sultan", nameAr: "سلطان", subtitle: "Command Every Room",
        category: "perfume", categoryLabel: "Perfume Collection", image: "assets/perfume-collection.jpeg",
        description: "A bold, commanding Eau de Parfum crafted for those who lead. Sultan opens with a burst of spiced saffron and bergamot, reveals a powerful heart of oud and leather, and settles into a base of smoky amber and vetiver. This is presence, bottled.",
        shortDesc: "Bold oud, saffron, leather. Commanding presence.",
        sizes: [{ label: "50ml EDP", price: 6500 }, { label: "100ml EDP", price: 10500 }],
        notes: { top: "Saffron, Bergamot, Black Pepper", heart: "Oud, Leather, Rose", base: "Smoky Amber, Vetiver, Musk" },
        details: { Type: "Eau de Parfum", Longevity: "8–12 Hours", Sillage: "Strong", Concentration: "20–25%", Ingredients: "Premium Blend" },
        featured: true
    },
    {
        id: 5, name: "Khalifah", nameAr: "خليفة", subtitle: "Refined Sophistication",
        category: "perfume", categoryLabel: "Perfume Collection", image: "assets/perfume-collection.jpeg",
        description: "A sophisticated, versatile Eau de Parfum that balances freshness with depth. Khalifah opens with crisp citrus and aromatic herbs, transitions to a refined heart of oud and iris, and dries down to a smooth, creamy sandalwood base. Effortlessly elegant.",
        shortDesc: "Fresh citrus, smooth oud, creamy sandalwood elegance.",
        sizes: [{ label: "50ml EDP", price: 5500 }, { label: "100ml EDP", price: 9000 }],
        notes: { top: "Bergamot, Lemon, Lavender", heart: "Oud, Iris, Cardamom", base: "Sandalwood, Cream Musk, Cedar" },
        details: { Type: "Eau de Parfum", Longevity: "8–10 Hours", Sillage: "Moderate to Strong", Concentration: "20–25%", Ingredients: "Premium Blend" },
        featured: true
    },
    {
        id: 6, name: "Layali", nameAr: "ليالي", subtitle: "Fragrance of the Night",
        category: "perfume", categoryLabel: "Perfume Collection", image: "assets/perfume-collection.jpeg",
        description: "A dark, intoxicating Eau de Parfum designed for the evening. Layali wraps you in smoky incense, deep oud, and sweet amber, creating an aura of mystery and allure. When the sun sets, Layali speaks the loudest.",
        shortDesc: "Dark oud, smoky incense, sweet amber. Night fragrance.",
        sizes: [{ label: "50ml EDP", price: 7500 }, { label: "100ml EDP", price: 12000 }],
        notes: { top: "Incense, Cinnamon, Plum", heart: "Oud, Black Rose, Patchouli", base: "Amber, Benzoin, Vanilla, Musk" },
        details: { Type: "Eau de Parfum", Longevity: "10–14 Hours", Sillage: "Strong to Beast Mode", Concentration: "25–30%", Ingredients: "Premium Blend" },
        featured: false
    },
    {
        id: 7, name: "The Paradise Collection", nameAr: "مجموعة الجنة", subtitle: "The Complete RADWAAN Experience",
        category: "gift", categoryLabel: "Gift Set", image: "assets/gift-box.jpeg",
        description: "Five exquisite fragrances in one luxurious presentation. Three heritage attars and two modern perfumes nestled in an emerald green rigid gift box with champagne satin interior. Includes a handwritten note card and gold ribbon. The ultimate fragrance gift.",
        shortDesc: "5 fragrances in luxury emerald gift box with satin interior.",
        sizes: [{ label: "Full Set", price: 18000 }],
        notes: { top: "Includes 3 Attars", heart: "Includes 2 Perfumes", base: "5 Fragrances Total" },
        details: { Type: "Gift Set", Contents: "3 Attars + 2 Perfumes", Packaging: "Emerald Box, Satin Interior", Extras: "Note Card + Gold Ribbon", Ingredients: "Premium Collection" },
        featured: true
    },
    {
        id: 8, name: "Discovery Set", nameAr: "مجموعة الاكتشاف", subtitle: "Explore RADWAAN",
        category: "gift", categoryLabel: "Gift Set", image: "assets/gift-box.jpeg",
        description: "Can't decide? Explore the complete RADWAAN range with our Discovery Set. Five miniature bottles — each a window into a different world of fragrance. Perfect for first-time buyers, travel, or as a thoughtful introduction to premium perfumery.",
        shortDesc: "5 mini fragrances to explore the full RADWAAN range.",
        sizes: [{ label: "Discovery Set", price: 4500 }],
        notes: { top: "5 Miniatures", heart: "Attar + Perfume Samples", base: "Complete Range" },
        details: { Type: "Discovery Set", Contents: "5 Mini Bottles", Packaging: "Compact Gift Box", Size: "Travel-Friendly", Ingredients: "Premium Range" },
        featured: false
    }
];

// ---- DELIVERY CHARGES ----
const DELIVERY_CHARGES = { "Chattogram": 80, "Dhaka": 120, "Gazipur": 120, "Narayanganj": 120 };
const DEFAULT_DELIVERY = 150;

// ---- UTILITY FUNCTIONS ----
function formatPrice(a) { return "৳" + a.toLocaleString("en-BD"); }
function getUrlParam(p) { return new URLSearchParams(window.location.search).get(p); }
function generateOrderId() { return "RDW-" + Date.now().toString(36).toUpperCase().slice(-4) + Math.random().toString(36).substring(2,6).toUpperCase(); }
function getDeliveryCharge(c) { return c ? (DELIVERY_CHARGES[c] || DEFAULT_DELIVERY) : 0; }

// ---- CART MANAGEMENT ----
function getCart() { const c = localStorage.getItem("radwaanCart"); return c ? JSON.parse(c) : []; }
function saveCart(c) { localStorage.setItem("radwaanCart", JSON.stringify(c)); updateCartCount(); }

function addToCart(productId, sizeIndex, qty = 1) {
    const cart = getCart();
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const size = product.sizes[sizeIndex];
    const existing = cart.findIndex(i => i.productId === productId && i.sizeIndex === sizeIndex);
    if (existing > -1) { cart[existing].qty += qty; }
    else { cart.push({ productId, sizeIndex, name: product.name, nameAr: product.nameAr, category: product.category, image: product.image, sizeLabel: size.label, price: size.price, qty }); }
    saveCart(cart);
    showNotification(product.name + " added to cart!");
}

function removeFromCart(i) { const c = getCart(); c.splice(i, 1); saveCart(c); renderCartPage(); }

function updateCartQty(i, d) {
    const c = getCart();
    c[i].qty = Math.max(1, Math.min(10, c[i].qty + d));
    saveCart(c); renderCartPage();
}

function getCartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
function getCartSubtotal() { return getCart().reduce((s, i) => s + (i.price * i.qty), 0); }

function updateCartCount() {
    document.querySelectorAll(".cart-count").forEach(el => {
        const c = getCartCount();
        el.textContent = c;
        el.style.display = c > 0 ? "flex" : "none";
    });
}

// ---- NOTIFICATION ----
function showNotification(msg) {
    const old = document.querySelector(".notification");
    if (old) old.remove();
    const n = document.createElement("div");
    n.className = "notification";
    n.innerHTML = '<i class="fas fa-check-circle"></i><span>' + msg + '</span>';
    document.body.appendChild(n);
    requestAnimationFrame(() => { n.classList.add("show"); });
    setTimeout(() => { n.classList.remove("show"); setTimeout(() => n.remove(), 400); }, 3000);
}

// ---- PRODUCT CARD ----
function createProductCard(p) {
    const startPrice = Math.min(...p.sizes.map(s => s.price));
    const label = p.sizes.length > 1 ? "From " + formatPrice(startPrice) : formatPrice(startPrice);
    return `<a href="product.html?id=${p.id}" class="product-card"><div class="product-card-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-card-badge">${p.categoryLabel}</span></div><div class="product-card-info"><h3 class="product-card-name">${p.name}</h3><p class="product-card-name-ar">${p.nameAr}</p><p class="product-card-desc">${p.shortDesc}</p><div class="product-card-price">${label}</div></div></a>`;
}

// ---- FEATURED PRODUCTS — IMMEDIATE RENDER ----
function renderFeaturedProducts() {
    const c = document.getElementById("featuredProducts");
    if (!c) return;
    c.innerHTML = PRODUCTS.filter(p => p.featured).map(createProductCard).join("");
    // Force visible immediately — no scroll needed
    c.style.opacity = "1";
    c.style.transform = "none";
    // Also reveal parent section header
    const section = c.closest('.section');
    if (section) {
        section.querySelectorAll('.reveal').forEach(el => {
            el.classList.add('revealed');
        });
    }
}

// ---- SHOP PAGE — IMMEDIATE RENDER ----
function renderShopPage() {
    const c = document.getElementById("shopProducts");
    if (!c) return;
    const cat = getUrlParam("category");
    let filtered = cat ? PRODUCTS.filter(p => p.category === cat) : PRODUCTS;
    c.innerHTML = filtered.length ? filtered.map(createProductCard).join("") : '<div class="empty-state"><p>No products found.</p></div>';
    // Force visible immediately — no scroll needed
    c.style.opacity = "1";
    c.style.transform = "none";
    // Reveal the filters and surrounding reveals immediately
    document.querySelectorAll(".shop-filters, .shop-filters ~ .reveal").forEach(el => {
        el.classList.add("revealed");
    });
    document.querySelectorAll(".filter-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.category === (cat || "all"));
    });
}

// ---- PRODUCT PAGE ----
let currentProduct = null, selectedSizeIndex = 0;

function renderProductPage() {
    const l = document.getElementById("productLayout");
    if (!l) return;
    const id = parseInt(getUrlParam("id"));
    currentProduct = PRODUCTS.find(p => p.id === id);
    if (!currentProduct) { l.innerHTML = '<div class="empty-state"><h2>Product Not Found</h2><a href="shop.html" class="btn btn-primary">Back to Shop</a></div>'; return; }

    document.title = currentProduct.name + " — RADWAAN";
    document.getElementById("breadcrumbProduct").textContent = currentProduct.name;
    document.getElementById("productImage").src = currentProduct.image;
    document.getElementById("productImage").alt = currentProduct.name;
    document.getElementById("productCategory").textContent = currentProduct.categoryLabel;
    document.getElementById("productName").textContent = currentProduct.name;
    document.getElementById("productNameAr").textContent = currentProduct.nameAr;
    document.getElementById("productSubtitle").textContent = currentProduct.subtitle;
    document.getElementById("productDescription").textContent = currentProduct.description;

    const sc = document.getElementById("productSizes");
    if (currentProduct.sizes.length > 1) {
        sc.innerHTML = '<label>Select Size</label><div class="size-options">' + currentProduct.sizes.map((s, i) => `<button class="size-btn ${i===0?'active':''}" onclick="selectSize(${i})">${s.label} — ${formatPrice(s.price)}</button>`).join("") + '</div>';
    } else { sc.innerHTML = ''; }
    updateProductPrice();

    document.getElementById("productNotes").innerHTML = `<div class="note-row"><span class="note-label"><i class="fas fa-arrow-up"></i> Top</span><span>${currentProduct.notes.top}</span></div><div class="note-row"><span class="note-label"><i class="fas fa-heart"></i> Heart</span><span>${currentProduct.notes.heart}</span></div><div class="note-row"><span class="note-label"><i class="fas fa-arrow-down"></i> Base</span><span>${currentProduct.notes.base}</span></div>`;
    document.getElementById("productDetails").innerHTML = Object.entries(currentProduct.details).map(([k, v]) => `<div class="detail-row"><span class="detail-label">${k}</span><span>${v}</span></div>`).join("");
}

function selectSize(i) {
    selectedSizeIndex = i;
    document.querySelectorAll(".size-btn").forEach((b, idx) => b.classList.toggle("active", idx === i));
    updateProductPrice();
}

function updateProductPrice() {
    if (!currentProduct) return;
    const p = formatPrice(currentProduct.sizes[selectedSizeIndex].price);
    document.getElementById("productPrice").textContent = p;
    const ms = document.getElementById("mobileStickyPrice");
    if (ms) ms.textContent = p;
}

function changeProductQty(d) {
    const inp = document.getElementById("productQty");
    inp.value = Math.max(1, Math.min(10, parseInt(inp.value) + d));
}

function addToCartFromProduct() {
    if (!currentProduct) return;
    addToCart(currentProduct.id, selectedSizeIndex, parseInt(document.getElementById("productQty").value));
}

function switchTab(t) {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.textContent.toLowerCase().includes(t.substring(0,4))));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.toggle("active", c.id === "tab-" + t));
}

// ---- CART PAGE ----
function renderCartPage() {
    const cl = document.getElementById("cartLayout"), ce = document.getElementById("cartEmpty");
    if (!cl) return;
    const cart = getCart();
    if (!cart.length) { cl.style.display = "none"; ce.style.display = "flex"; return; }
    cl.style.display = "grid"; ce.style.display = "none";
    document.getElementById("cartItems").innerHTML = cart.map((item, i) => `<div class="cart-item"><div class="cart-item-image"><img src="${item.image}" alt="${item.name}"></div><div class="cart-item-info"><h4>${item.name}</h4><p class="cart-item-ar">${item.nameAr}</p><p class="cart-item-size">${item.sizeLabel}</p><p class="cart-item-price-mobile">${formatPrice(item.price)}</p></div><div class="cart-item-actions"><div class="quantity-control"><button class="qty-btn" onclick="updateCartQty(${i},-1)">−</button><span class="qty-display">${item.qty}</span><button class="qty-btn" onclick="updateCartQty(${i},1)">+</button></div><p class="cart-item-total">${formatPrice(item.price * item.qty)}</p><button class="cart-item-remove" onclick="removeFromCart(${i})" aria-label="Remove"><i class="fas fa-trash-alt"></i></button></div></div>`).join("");
    const sub = getCartSubtotal();
    document.getElementById("cartSubtotal").textContent = formatPrice(sub);
    document.getElementById("cartTotal").textContent = formatPrice(sub);
}

// ---- CHECKOUT PAGE ----
function renderCheckoutPage() {
    const ci = document.getElementById("checkoutItems");
    if (!ci) return;
    const cart = getCart();
    if (!cart.length) { window.location.href = "cart.html"; return; }
    document.getElementById("orderId").value = generateOrderId();
    ci.innerHTML = cart.map(item => `<div class="checkout-item"><div class="checkout-item-img"><img src="${item.image}" alt="${item.name}"></div><div class="checkout-item-info"><h4>${item.name}</h4><p>${item.sizeLabel} × ${item.qty}</p></div><div class="checkout-item-price">${formatPrice(item.price * item.qty)}</div></div>`).join("");
    updateCheckoutTotals();
    document.querySelectorAll('input[name="paymentOption"]').forEach(r => r.addEventListener("change", updateCheckoutTotals));
    const cityEl = document.getElementById("city");
    if (cityEl) cityEl.addEventListener("change", updateCheckoutTotals);
}

function updateCheckoutTotals() {
    const sub = getCartSubtotal();
    const city = document.getElementById("city") ? document.getElementById("city").value : "";
    const del = getDeliveryCharge(city);
    const total = sub + del;
    const isAdv = document.querySelector('input[name="paymentOption"]:checked')?.value === "advance";
    const advAmt = Math.ceil(sub * 0.4) + del;
    const codAmt = total - advAmt;

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set("checkoutSubtotal", formatPrice(sub));
    set("checkoutDelivery", city ? formatPrice(del) : "Select city");
    set("checkoutTotal", city ? formatPrice(total) : "—");
    set("advancePayNow", city ? formatPrice(advAmt) : "—");
    set("advanceCOD", city ? formatPrice(codAmt) : "—");
    set("fullPayNow", city ? formatPrice(total) : "—");
    set("amountToSend", city ? formatPrice(isAdv ? advAmt : total) : "Select city first");
    set("summaryBkashAmount", city ? formatPrice(isAdv ? advAmt : total) : "—");
    set("summaryCODAmount", formatPrice(codAmt));

    const codRow = document.getElementById("summaryCOD");
    if (codRow) codRow.style.display = isAdv && city ? "flex" : "none";
}

function copyBkash() {
    navigator.clipboard.writeText("01814112128").then(() => showNotification("bKash number copied!")).catch(() => {
        const t = document.createElement("textarea"); t.value = "01814112128";
        document.body.appendChild(t); t.select(); document.execCommand("copy");
        document.body.removeChild(t); showNotification("bKash number copied!");
    });
}

// ---- PLACE ORDER ----
function placeOrder() {
    const val = id => document.getElementById(id)?.value?.trim() || "";
    const fullName = val("fullName"), phone = val("phone"), city = val("city"), address = val("address");
    const senderBkash = val("senderBkash"), transactionId = val("transactionId");
    const orderId = val("orderId"), email = val("email"), screenshotLink = val("screenshotLink"), orderNote = val("orderNote");
    const payOpt = document.querySelector('input[name="paymentOption"]:checked')?.value || "advance";

    if (!fullName) { showNotification("Please enter your full name."); return; }
    if (!phone) { showNotification("Please enter your phone number."); return; }
    if (!city) { showNotification("Please select your city."); return; }
    if (!address) { showNotification("Please enter your full address."); return; }
    if (!senderBkash) { showNotification("Please enter your sender bKash number."); return; }
    if (!transactionId) { showNotification("Please enter the Transaction ID."); return; }

    const cart = getCart(), sub = getCartSubtotal(), del = getDeliveryCharge(city), total = sub + del;
    const advAmt = Math.ceil(sub * 0.4) + del, codAmt = total - advAmt;
    const isAdv = payOpt === "advance";
    const paidNow = isAdv ? advAmt : total, due = isAdv ? codAmt : 0;

    const itemsText = cart.map(i => `${i.name} (${i.sizeLabel}) x${i.qty} = ${formatPrice(i.price * i.qty)}`).join("\n");

    const btn = document.getElementById("placeOrderBtn");
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Placing Order...';

    const orderData = {
        _subject: "🛒 New RADWAAN Order — " + orderId,
        "Order ID": orderId, "Customer Name": fullName, "Phone": phone, "Email": email || "N/A",
        "City": city, "Full Address": address, "---ITEMS---": itemsText,
        "Subtotal": formatPrice(sub), "Delivery": formatPrice(del), "Total": formatPrice(total),
        "Payment Option": isAdv ? "40% Advance + 60% COD" : "Full Payment",
        "Paid via bKash": formatPrice(paidNow), "Due on Delivery": isAdv ? formatPrice(due) : "৳0",
        "Sender bKash": senderBkash, "Transaction ID": transactionId,
        "Screenshot": screenshotLink || "N/A", "Note": orderNote || "None", _template: "table"
    };

    const confirmData = { orderId, name: fullName, phone, city, address, paymentOption: isAdv ? "40% Advance + 60% COD" : "Full Payment", paidNow, dueOnDelivery: due, total };

    fetch("https://formsubmit.co/ajax/contact.radwaan@gmail.com", {
        method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(orderData)
    }).then(() => {
        sessionStorage.setItem("radwaanOrder", JSON.stringify(confirmData));
        localStorage.removeItem("radwaanCart");
        window.location.href = "confirmation.html";
    }).catch(() => {
        sessionStorage.setItem("radwaanOrder", JSON.stringify(confirmData));
        localStorage.removeItem("radwaanCart");
        window.location.href = "confirmation.html";
    });
}

// ---- CONFIRMATION PAGE ----
function renderConfirmationPage() {
    if (!document.getElementById("confirmationDetails")) return;
    const data = sessionStorage.getItem("radwaanOrder");
    if (!data) return;
    const o = JSON.parse(data);
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set("confirmOrderId", o.orderId); set("confirmName", o.name); set("confirmPhone", o.phone);
    set("confirmAddress", o.address + ", " + o.city); set("confirmPayment", o.paymentOption);
    set("confirmPaid", formatPrice(o.paidNow)); set("confirmTotal", formatPrice(o.total));
    const codRow = document.getElementById("confirmCODRow");
    if (o.dueOnDelivery > 0) { codRow.style.display = "flex"; set("confirmCOD", formatPrice(o.dueOnDelivery)); }
    else { codRow.style.display = "none"; }
}

// ---- CONTACT FORM ----
function sendContactForm(e) {
    e.preventDefault();
    const form = e.target, data = Object.fromEntries(new FormData(form));
    data._subject = "📩 RADWAAN Contact — " + data.Subject; data._template = "table";
    const btn = form.querySelector("button[type='submit']");
    btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    fetch("https://formsubmit.co/ajax/contact.radwaan@gmail.com", {
        method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
    }).finally(() => {
        showNotification("Message sent successfully!"); form.reset();
        btn.disabled = false; btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    });
}

// ---- NAVBAR ----
function initNavbar() {
    const nav = document.getElementById("navbar");
    if (!nav) return;
    let ticking = false;
    window.addEventListener("scroll", () => {
        if (!ticking) { requestAnimationFrame(() => { nav.classList.toggle("scrolled", window.pageYOffset > 60); ticking = false; }); ticking = true; }
    }, { passive: true });
}

// ---- MOBILE MENU ----
function initMobileMenu() {
    const toggle = document.getElementById("menuToggle"), menu = document.getElementById("navMenu");
    if (!toggle || !menu) return;
    toggle.addEventListener("click", () => {
        toggle.classList.toggle("active"); menu.classList.toggle("active");
        document.body.classList.toggle("menu-open");
    });
    menu.querySelectorAll(".nav-link").forEach(l => l.addEventListener("click", () => {
        toggle.classList.remove("active"); menu.classList.remove("active");
        document.body.classList.remove("menu-open");
    }));
}

// ---- SCROLL PROGRESS BAR ----
function initScrollProgress() {
    const bar = document.getElementById("scrollProgress");
    if (!bar) return;
    let ticking = false;
    window.addEventListener("scroll", () => {
        if (!ticking) { requestAnimationFrame(() => {
            const h = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.width = h > 0 ? (window.pageYOffset / h * 100) + "%" : "0%";
            ticking = false;
        }); ticking = true; }
    }, { passive: true });
}

// ---- BACK TO TOP ----
function initBackToTop() {
    const btn = document.getElementById("backToTop");
    if (!btn) return;
    window.addEventListener("scroll", () => { btn.classList.toggle("visible", window.pageYOffset > 500); }, { passive: true });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// ---- SCROLL REVEAL — FIXED THRESHOLD ----
function initScrollReveal() {
    const reveals = document.querySelectorAll(".reveal");
    if (!reveals.length) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const staggerChildren = entry.target.querySelectorAll(".stagger");
                if (staggerChildren.length) {
                    staggerChildren.forEach((child, i) => {
                        setTimeout(() => child.classList.add("revealed"), i * 120);
                    });
                }
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: "0px 0px 60px 0px"
    });
    reveals.forEach(el => observer.observe(el));
}

// ---- HERO PARALLAX ----
function initParallax() {
    const bg = document.querySelector(".hero-bg");
    if (!bg || window.innerWidth < 768) return;
    let ticking = false;
    window.addEventListener("scroll", () => {
        if (!ticking) { requestAnimationFrame(() => { bg.style.transform = "translateY(" + (window.pageYOffset * 0.35) + "px)"; ticking = false; }); ticking = true; }
    }, { passive: true });
}

// ---- HERO PARTICLES ----
function initHeroParticles() {
    const c = document.getElementById("heroParticles");
    if (!c) return;
    const count = window.innerWidth < 768 ? 20 : 40;
    for (let i = 0; i < count; i++) {
        const p = document.createElement("div");
        p.className = "particle";
        p.style.left = Math.random() * 100 + "%";
        p.style.top = Math.random() * 100 + "%";
        p.style.animationDelay = Math.random() * 6 + "s";
        p.style.animationDuration = (4 + Math.random() * 6) + "s";
        const s = 2 + Math.random() * 4;
        p.style.width = s + "px"; p.style.height = s + "px";
        c.appendChild(p);
    }
}

// ---- STATS COUNTER ----
function initStatsCounter() {
    const stats = document.querySelectorAll(".stat-number");
    if (!stats.length) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                let current = 0;
                const step = Math.max(1, Math.floor(target / 50));
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) { current = target; clearInterval(timer); }
                    el.textContent = current;
                }, 30);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    stats.forEach(s => observer.observe(s));
}

// ---- TESTIMONIALS SLIDER ----
function initTestimonials() {
    const track = document.getElementById("testimonialsTrack");
    const dotsContainer = document.getElementById("testimonialDots");
    const prevBtn = document.getElementById("testimonialPrev");
    const nextBtn = document.getElementById("testimonialNext");
    if (!track || !dotsContainer) return;

    const cards = track.querySelectorAll(".testimonial-card");
    let currentIndex = 0;
    let cardsPerView = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
    let maxIndex = Math.max(0, cards.length - cardsPerView);

    function createDots() {
        dotsContainer.innerHTML = "";
        for (let i = 0; i <= maxIndex; i++) {
            const dot = document.createElement("button");
            dot.className = "testimonial-dot" + (i === 0 ? " active" : "");
            dot.setAttribute("aria-label", "Slide " + (i + 1));
            dot.addEventListener("click", () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    function goToSlide(i) {
        currentIndex = Math.max(0, Math.min(i, maxIndex));
        const gap = 24;
        const cardWidth = cards[0].offsetWidth + gap;
        track.style.transform = "translateX(-" + (currentIndex * cardWidth) + "px)";
        dotsContainer.querySelectorAll(".testimonial-dot").forEach((d, idx) => d.classList.toggle("active", idx === currentIndex));
    }

    if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

    let startX = 0, isDragging = false;
    track.addEventListener("touchstart", e => { startX = e.touches[0].clientX; isDragging = true; }, { passive: true });
    track.addEventListener("touchend", e => {
        if (!isDragging) return;
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) { diff > 0 ? goToSlide(currentIndex + 1) : goToSlide(currentIndex - 1); }
        isDragging = false;
    }, { passive: true });

    window.addEventListener("resize", () => {
        cardsPerView = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
        maxIndex = Math.max(0, cards.length - cardsPerView);
        currentIndex = Math.min(currentIndex, maxIndex);
        createDots();
        goToSlide(currentIndex);
    });

    createDots();
    setInterval(() => { goToSlide(currentIndex >= maxIndex ? 0 : currentIndex + 1); }, 5000);
}

// ---- MOBILE STICKY CART ----
function initMobileStickyCart() {
    const sticky = document.getElementById("mobileStickyCart");
    const addBtn = document.getElementById("addToCartBtn");
    if (!sticky || !addBtn || window.innerWidth > 768) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { sticky.classList.toggle("visible", !entry.isIntersecting); });
    }, { threshold: 0 });
    observer.observe(addBtn);
}

// ---- LOADER ----
function initLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;
    window.addEventListener("load", () => {
        setTimeout(() => { loader.classList.add("loaded"); setTimeout(() => loader.remove(), 600); }, 1200);
    });
}

// ---- INIT ----
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    initNavbar();
    initMobileMenu();
    initScrollProgress();
    initBackToTop();
    // Render products FIRST before reveal observer
    renderFeaturedProducts();
    renderShopPage();
    renderProductPage();
    renderCartPage();
    renderCheckoutPage();
    renderConfirmationPage();
    // Then init animations
    initScrollReveal();
    initParallax();
    initHeroParticles();
    initStatsCounter();
    initTestimonials();
    initMobileStickyCart();
    initLoader();
});