/* ==========================================================================
   SOLIS — Shared Storefront, Reviews, Ritual Profile & Bag Engine
   ========================================================================== */

window.SOLIS_PRODUCTS = [
  {
    id: "oat-cleanser",
    name: "Calm Oat Gel Cleanser",
    category: "Cleansers",
    price: 32,
    refillPrice: 26,
    volume: "150 mL / 5.0 fl oz",
    ph: "pH 5.3",
    phNum: 5.3,
    weight: "Waterlight Gel",
    finish: "Silky Bounce · Zero Stripping",
    pao: "12M",
    rating: "4.9",
    reviews: 184,
    step: "Step 01 · Cleanse (AM & PM)",
    concerns: ["Barrier Repair", "Sensitivity", "Hydration"],
    activesShort: "Colloidal Oatmeal 2% · Panthenol 1.5%",
    summary: "Non-stripping gel cleanser that lifts mineral SPF and daily buildup in one gentle rinse.",
    img: "assets/images/gel-cleanser.jpg",
    textureImg: "assets/images/botanical-macro.jpg",
    tag: "pH 5.3 · Fragrance-Free",
    clinical: [
      { label: "Felt zero post-rinse tightness", pct: 96 },
      { label: "Removed mineral SPF cleanly", pct: 94 }
    ],
    keyActives: [
      { name: "Colloidal Oatmeal 2%", role: "Calms visible redness and cushions reactive skin during cleansing." },
      { name: "Panthenol (Pro-Vitamin B5) 1.5%", role: "Binds surface hydration so skin feels soft, never squeaky." },
      { name: "Vegetable Glycerin 5%", role: "Maintains moisture balance for dry and combination skin types." }
    ],
    inci: "Aqua (Water), Glycerin, Coco-Glucoside, Avena Sativa (Oat) Kernel Flour, Panthenol, Xanthan Gum, Citric Acid, Sodium Levulinate, Potassium Sorbate."
  },
  {
    id: "barrier-serum",
    name: "Luminous Barrier Serum",
    category: "Serums",
    price: 48,
    refillPrice: 38,
    volume: "30 mL / 1.0 fl oz",
    ph: "pH 5.4",
    phNum: 5.4,
    weight: "Silky Fluid",
    finish: "Weightless Dew · Zero Tack",
    pao: "12M",
    rating: "4.9",
    reviews: 262,
    step: "Step 02 · Treat (AM & PM)",
    concerns: ["Barrier Repair", "Hydration", "Brightening"],
    activesShort: "Niacinamide 5% · Ectoin 2% · Hyaluronic Acid",
    summary: "Silky daily serum that strengthens stressed skin barriers and restores even, dewy tone.",
    img: "assets/images/serum-dropper.jpg",
    textureImg: "assets/images/botanical-macro.jpg",
    tag: "Bestseller",
    clinical: [
      { label: "Saw calmer, less reactive skin in 14 days", pct: 94 },
      { label: "Measured stronger barrier hydration", pct: 97 }
    ],
    keyActives: [
      { name: "Niacinamide 5%", role: "Evens skin tone and supports natural ceramide production without irritation." },
      { name: "Ectoin 2%", role: "Protects moisture barrier against dry air, wind, and daily stress." },
      { name: "Multi-Weight Hyaluronic Acid 1.5%", role: "Plumps fine dehydration lines at multiple surface depths." }
    ],
    inci: "Aqua (Water), Niacinamide, Propanediol, Ectoin, Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Panthenol, Allantoin, Phenoxyethanol, Ethylhexylglycerin."
  },
  {
    id: "azelaic-drops",
    name: "Calm Tone Azelaic Drops",
    category: "Serums",
    price: 44,
    refillPrice: 36,
    volume: "30 mL / 1.0 fl oz",
    ph: "pH 5.1",
    phNum: 5.1,
    weight: "Milky Emulsion",
    finish: "Velvet-Milky · Zero Stinging",
    pao: "12M",
    rating: "4.8",
    reviews: 149,
    step: "Step 02 · Treat (PM or AM)",
    concerns: ["Redness", "Brightening", "Blemish Control"],
    activesShort: "Azelaic Acid 10% · Centella 2% · Bisabolol",
    summary: "Lightweight milky emulsion that visibly reduces redness, post-blemish marks, and uneven texture.",
    img: "assets/images/azelaic-drops.jpg",
    textureImg: "assets/images/botanical-macro.jpg",
    tag: "Redness Relief",
    clinical: [
      { label: "Saw reduced facial redness in 21 days", pct: 91 },
      { label: "Safe to layer with prescription retinoids", pct: 95 }
    ],
    keyActives: [
      { name: "Azelaic Acid 10%", role: "Gently calms flushing, bumps, and post-blemish dark marks." },
      { name: "Centella Asiatica 2%", role: "Soothes stressed, reactive cheeks and nose creases." },
      { name: "Alpha-Bisabolol 0.5%", role: "Chamomile-derived soothing molecule that buffers active sensitivity." }
    ],
    inci: "Aqua (Water), Azelaic Acid, Squalane, Caprylic/Capric Triglyceride, Centella Asiatica Leaf Extract, Bisabolol, Tocopherol, Cetearyl Olivate, Sorbitan Olivate."
  },
  {
    id: "ceramide-balm",
    name: "Ceramide Recovery Balm",
    category: "Moisturizers",
    price: 52,
    refillPrice: 42,
    volume: "50 mL / 1.7 fl oz",
    ph: "pH 5.5",
    phNum: 5.5,
    weight: "Whipped Seal",
    finish: "Cushioned Satin · Non-Comedogenic",
    pao: "12M",
    rating: "4.9",
    reviews: 218,
    step: "Step 03 · Seal (AM & PM)",
    concerns: ["Barrier Repair", "Hydration", "Sensitivity"],
    activesShort: "Ceramide NP/AP/EOP 3% · Squalane 8%",
    summary: "Whipped barrier cream that locks in 24-hour moisture without heaviness or clogged pores.",
    img: "assets/images/barrier-cream.jpg",
    textureImg: "assets/images/botanical-macro.jpg",
    tag: "24-Hr Moisture",
    clinical: [
      { label: "Reported 24-hour comfort without greasiness", pct: 95 },
      { label: "Zero pore congestion in sensitive-skin panel", pct: 98 }
    ],
    keyActives: [
      { name: "Skin-Identical Ceramides 3%", role: "Rebuilds the mortar between skin cells to stop moisture loss." },
      { name: "Sugarcane Squalane 8%", role: "Weightless plant emollient that mimics healthy skin lipids." },
      { name: "Refined Shea Butter 4%", role: "Cushions flaky, wind-chapped patches overnight." }
    ],
    inci: "Aqua (Water), Squalane, Butyrospermum Parkii (Shea) Butter, Glycerin, Ceramide NP, Ceramide AP, Ceramide EOP, Cholesterol, Phytosphingosine, Cetearyl Alcohol."
  },
  {
    id: "mineral-spf",
    name: "Daily Dew Mineral Cream SPF 40",
    category: "SPF",
    price: 38,
    refillPrice: 31,
    volume: "50 mL / 1.7 fl oz",
    ph: "pH 6.2",
    phNum: 6.2,
    weight: "Sheer Satin Lotion",
    finish: "Invisible Dew · Zero White Cast",
    pao: "12M",
    rating: "4.8",
    reviews: 176,
    step: "Step 04 · Protect (AM)",
    concerns: ["Daily Protection", "Sensitivity", "Redness"],
    activesShort: "Non-Nano Zinc Oxide 16% · Squalane 4%",
    summary: "Sheer mineral sunscreen with zero white cast and a soft, natural-skin satin finish.",
    img: "assets/images/mineral-spf.jpg",
    textureImg: "assets/images/botanical-macro.jpg",
    tag: "Zero White Cast",
    clinical: [
      { label: "No eye stinging or chalky residue", pct: 93 },
      { label: "Wore smoothly under daily makeup", pct: 92 }
    ],
    keyActives: [
      { name: "Non-Nano Zinc Oxide 16%", role: "Broad-spectrum UVA/UVB mineral shield safe for reactive skin." },
      { name: "Sugarcane Squalane 4%", role: "Prevents mineral dryness so sunscreen feels like a moisturizer." },
      { name: "Natural Vitamin E 0.5%", role: "Antioxidant support against daily urban sun exposure." }
    ],
    inci: "Active: Zinc Oxide 16%. Inactive: Aqua, Caprylic/Capric Triglyceride, Squalane, Butyloctyl Salicylate, Polyglyceryl-3 Diisostearate, Tocopherol, Bisabolol."
  },
  {
    id: "ritual-trio",
    name: "The 3-Step Discovery Trio",
    category: "Sets",
    price: 64,
    refillPrice: 54,
    volume: "Discovery Sizes: 50 mL Cleanser + 15 mL Serum + 25 mL Balm",
    ph: "pH 5.3–5.5",
    phNum: 5.4,
    weight: "3-Step Travel Routine",
    finish: "Balanced Dew · Zero Essential Oils",
    pao: "12M",
    rating: "5.0",
    reviews: 312,
    step: "Complete 3-Step Discovery Routine",
    concerns: ["Barrier Repair", "Hydration", "Sensitivity"],
    activesShort: "Oatmeal 2% · Niacinamide 5% · Ceramides 3%",
    summary: "Discovery-size trio ($82 value) to calm redness and rebuild your skin barrier in 14 days.",
    img: "assets/images/ritual-trio.jpg",
    textureImg: "assets/images/botanical-macro.jpg",
    tag: "Save $18 · Discovery Trio",
    clinical: [
      { label: "Complete 3-step routine in under 2 minutes", pct: 98 },
      { label: "Visible texture smoothness within 2 weeks", pct: 93 }
    ],
    keyActives: [
      { name: "Calm Oat Gel Cleanser (50 mL)", role: "Prepares skin at pH 5.3 without stripping natural oils." },
      { name: "Luminous Barrier Serum (15 mL)", role: "Delivers 5% Niacinamide and 2% Ectoin for calm resilience." },
      { name: "Ceramide Recovery Balm (25 mL)", role: "Seals in hydration for 24 hours with 3% Ceramides." }
    ],
    inci: "Includes full INCI formulations of Calm Oat Gel Cleanser, Luminous Barrier Serum, and Ceramide Recovery Balm."
  }
];

window.SOLIS_REVIEWS = [
  { author: "Maya R.", skin: "Rosacea-Prone", product: "Calm Tone Azelaic Drops", rating: 5, quote: "Within ten days my cheek flushing calmed down noticeably, and the milky texture sinks in with zero stinging." },
  { author: "Hannah K.", skin: "Retinoid User", product: "Ceramide Recovery Balm", rating: 5, quote: "Stopped my tretinoin flaking completely around my chin without feeling heavy or clogging pores." },
  { author: "Devon T.", skin: "Dry & Flaky", product: "Luminous Barrier Serum", rating: 5, quote: "Finally a niacinamide serum at 5% instead of an irritating 10%. My skin stays dewy through dry flights." },
  { author: "Priya S.", skin: "Rosacea-Prone", product: "Daily Dew Mineral Cream SPF 40", rating: 5, quote: "Zero white cast on medium-tan skin and never irritates my eyes. Replaced my morning moisturizer." }
];

(() => {
  const BAG_KEY = "solis_bag_v1";
  const USER_KEY = "solis_user_v1";
  const ORDERS_KEY = "solis_orders_v1";
  const PROFILE_KEY = "solis_skin_profile_v1";

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  window.SolisAuth = {
    getUser() {
      return loadJSON(USER_KEY, null);
    },
    login(userObj) {
      saveJSON(USER_KEY, userObj);
      syncAuthUI();
    },
    logout() {
      try { localStorage.removeItem(USER_KEY); } catch {}
      syncAuthUI();
    },
    getOrders() {
      return loadJSON(ORDERS_KEY, []);
    },
    addOrder(order) {
      const orders = loadJSON(ORDERS_KEY, []);
      orders.unshift(order);
      saveJSON(ORDERS_KEY, orders);
    },
    getSkinProfile() {
      return loadJSON(PROFILE_KEY, null);
    },
    saveSkinProfile(profile) {
      saveJSON(PROFILE_KEY, profile);
    }
  };

  const WISH_KEY = "solis_wishlist_v1";
  window.SolisWishlist = {
    getAll() {
      return loadJSON(WISH_KEY, []);
    },
    has(id) {
      return this.getAll().includes(id);
    },
    toggle(id) {
      let list = this.getAll();
      if (list.includes(id)) list = list.filter((x) => x !== id);
      else list.push(id);
      saveJSON(WISH_KEY, list);
      syncWishlistUI();
      return list.includes(id);
    }
  };

  function syncWishlistUI() {
    document.querySelectorAll("[data-wish-id]").forEach((btn) => {
      const saved = window.SolisWishlist.has(btn.dataset.wishId);
      btn.setAttribute("aria-pressed", String(saved));
      btn.innerHTML = saved
        ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" stroke="currentColor" stroke-width="1.8"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>'
        : '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
    });
  }
  window.syncWishlistUI = syncWishlistUI;

  let state = loadJSON(BAG_KEY, { items: [], promo: null });

  function saveBag() {
    saveJSON(BAG_KEY, state);
  }

  window.SolisStore = {
    getState() {
      return state;
    },
    addItem({ id, variant = "Full Vessel", qty = 1 }) {
      const prod = window.SOLIS_PRODUCTS.find((p) => p.id === id);
      if (!prod) return;
      const unitPrice = variant === "Refill" ? prod.refillPrice : prod.price;
      const key = `${id}__${variant}`;
      const existing = state.items.find((i) => i.key === key);
      if (existing) {
        existing.qty += qty;
      } else {
        state.items.push({
          key,
          id: prod.id,
          name: prod.name,
          variant,
          volume: prod.volume,
          price: unitPrice,
          img: prod.img,
          qty
        });
      }
      saveBag();
      renderBag();
    },
    updateQty(key, delta) {
      const item = state.items.find((i) => i.key === key);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) {
        state.items = state.items.filter((i) => i.key !== key);
      }
      saveBag();
      renderBag();
    },
    removeItem(key) {
      state.items = state.items.filter((i) => i.key !== key);
      saveBag();
      renderBag();
    },
    applyPromo(code) {
      const clean = (code || "").trim().toUpperCase();
      if (clean === "SOLIS15") {
        state.promo = { code: "SOLIS15", rate: 0.15 };
        saveBag();
        renderBag();
        return { ok: true, msg: "SOLIS15 applied — 15% off your order." };
      }
      return { ok: false, msg: "Invalid code. Try SOLIS15 for 15% off." };
    },
    clearBag() {
      state = { items: [], promo: null };
      saveBag();
      renderBag();
    }
  };

  function syncAuthUI() {
    const user = window.SolisAuth.getUser();
    document.querySelectorAll("[data-auth-label]").forEach((el) => {
      el.textContent = user ? user.name.split(" ")[0] : "Sign In";
    });
  }

  function renderBag() {
    const count = state.items.reduce((sum, i) => sum + i.qty, 0);
    document.querySelectorAll("[data-bag-count]").forEach((el) => {
      el.textContent = count;
    });

    const listEl = document.getElementById("bagItemsList");
    if (!listEl) return;

    const sub = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const shipThreshold = 50;
    const ship = !state.items.length ? 0 : sub >= shipThreshold ? 0 : 6;
    const disc = state.promo ? sub * state.promo.rate : 0;
    const tot = Math.max(0, sub - disc + ship);

    const shipText = document.getElementById("bagShipText");
    const shipFill = document.getElementById("bagShipFill");
    if (shipText && shipFill) {
      const rem = Math.max(0, shipThreshold - sub);
      shipText.textContent = rem === 0 && sub > 0
        ? "Unlocked: Free Carbon-Neutral US Shipping"
        : `Add $${rem.toFixed(0)} more for Free US Shipping ($50+)`;
      shipFill.style.width = `${Math.min(100, (sub / shipThreshold) * 100)}%`;
    }

    if (!state.items.length) {
      listEl.innerHTML = `<p style="color:var(--ink-muted); padding-block:2rem; text-align:center;">Your ritual bag is empty. Explore our daily barrier formulas or take the 3-step ritual quiz.</p>`;
    } else {
      listEl.innerHTML = state.items
        .map(
          (i) => `
          <div style="display:flex; gap:0.85rem; padding-block:0.9rem; border-bottom:1px solid var(--border-hairline); align-items:center;">
            <img src="${i.img}" alt="${i.name}" width="64" height="64" style="width:64px; height:64px; border-radius:4px; object-fit:cover;">
            <div style="flex:1; min-width:0;">
              <div style="font-weight:600; font-size:0.92rem;">${i.name}</div>
              <div style="font-size:0.8rem; color:var(--ink-muted);">${i.variant} · $${i.price}</div>
              <div style="display:flex; align-items:center; gap:0.65rem; margin-top:0.45rem;">
                <div class="qty-stepper">
                  <button type="button" class="qty-btn" data-qty-key="${i.key}" data-qty-delta="-1" aria-label="Decrease quantity">−</button>
                  <span class="t-num" style="min-width:20px; text-align:center; font-size:0.86rem;">${i.qty}</span>
                  <button type="button" class="qty-btn" data-qty-key="${i.key}" data-qty-delta="1" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" data-remove-key="${i.key}" style="font-size:0.78rem; color:var(--ink-muted); background:none; border:none; cursor:pointer; text-decoration:underline; min-height:44px;">Remove</button>
              </div>
            </div>
            <div class="t-num" style="font-weight:700; font-size:0.92rem;">$${(i.price * i.qty).toFixed(2)}</div>
          </div>`
        )
        .join("");
    }

    const subEl = document.getElementById("bagSubtotal");
    const shipEl = document.getElementById("bagShippingVal");
    const discRow = document.getElementById("bagDiscountRow");
    const discEl = document.getElementById("bagDiscountVal");
    const totEl = document.getElementById("bagTotal");

    if (subEl) subEl.textContent = `$${sub.toFixed(2)}`;
    if (shipEl) shipEl.textContent = !state.items.length ? "$0.00" : ship === 0 ? "FREE" : `$${ship.toFixed(2)}`;
    if (discRow && discEl) {
      discRow.style.display = disc > 0 ? "flex" : "none";
      discEl.textContent = `-$${disc.toFixed(2)}`;
    }
    if (totEl) totEl.textContent = `$${tot.toFixed(2)}`;
    document.dispatchEvent(new CustomEvent("solis:bag-updated"));
  }

  function openBag() {
    document.getElementById("bagDrawer")?.classList.add("is-open");
    document.getElementById("drawerBackdrop")?.classList.add("is-open");
  }

  function closeDrawers() {
    document.getElementById("bagDrawer")?.classList.remove("is-open");
    document.getElementById("drawerBackdrop")?.classList.remove("is-open");
    document.getElementById("mobileDrawer")?.classList.remove("is-open");
    document.querySelector("[data-mobile-menu]")?.setAttribute("aria-expanded", "false");
  }

  window.SolisUI = { openBag, closeDrawers, renderBag };

  document.addEventListener("DOMContentLoaded", () => {
    syncAuthUI();
    syncWishlistUI();
    renderBag();

    document.addEventListener("click", (e) => {
      const wishBtn = e.target.closest("[data-wish-id]");
      if (wishBtn) {
        e.preventDefault();
        e.stopPropagation();
        window.SolisWishlist.toggle(wishBtn.dataset.wishId);
      }
    });

    document.querySelectorAll("[data-open-bag]").forEach((btn) => {
      btn.addEventListener("click", openBag);
    });
    document.querySelectorAll("[data-close-drawer], #drawerBackdrop").forEach((el) => {
      el.addEventListener("click", closeDrawers);
    });

    const mobBtn = document.querySelector("[data-mobile-menu]");
    const mobDrawer = document.getElementById("mobileDrawer");
    if (mobBtn && mobDrawer) {
      mobBtn.addEventListener("click", () => {
        const open = mobDrawer.classList.toggle("is-open");
        mobBtn.setAttribute("aria-expanded", String(open));
      });
      mobDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeDrawers);
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawers();
    });

    document.getElementById("bagItemsList")?.addEventListener("click", (e) => {
      const qBtn = e.target.closest("[data-qty-key]");
      if (qBtn) {
        window.SolisStore.updateQty(qBtn.dataset.qtyKey, Number(qBtn.dataset.qtyDelta));
        return;
      }
      const rBtn = e.target.closest("[data-remove-key]");
      if (rBtn) {
        window.SolisStore.removeItem(rBtn.dataset.removeKey);
      }
    });

    document.getElementById("bagPromoBtn")?.addEventListener("click", () => {
      const input = document.getElementById("bagPromoInput");
      const msgEl = document.getElementById("bagPromoMsg");
      if (!input || !msgEl) return;
      const res = window.SolisStore.applyPromo(input.value);
      msgEl.style.display = "block";
      msgEl.style.color = res.ok ? "var(--accent-fig)" : "#B91C1C";
      msgEl.textContent = res.msg;
    });

    document.addEventListener("click", (e) => {
      const quickBtn = e.target.closest("[data-quick-add]");
      if (quickBtn) {
        e.preventDefault();
        window.SolisStore.addItem({ id: quickBtn.dataset.quickAdd, variant: "Full Vessel", qty: 1 });
        openBag();
      }
    });
  });

  window.SolisRenderProductTile = function (p) {
    const shortStep = (p.step || "").split("·")[0].trim();
    return `
      <article class="product-tile">
        <div class="product-well">
          <a href="product.html?id=${p.id}" class="product-well-link" aria-label="View ${p.name}">
            <img src="${p.img}" alt="${p.name}" class="product-img-primary" loading="lazy">
            <img src="${p.textureImg || p.img}" alt="${p.name} clinical texture" class="product-img-texture" loading="lazy">
          </a>
          <span class="product-step-badge">${shortStep}</span>
          <button type="button" class="product-quick-add" data-quick-add="${p.id}">Quick Add — $${p.price}</button>
        </div>
        <div class="product-meta">
          <div class="product-meta-top">
            <h3 class="product-title"><a href="product.html?id=${p.id}">${p.name}</a></h3>
            <span class="product-price">$${p.price}</span>
          </div>
          <p class="product-sensory">${p.weight} · ${p.activesShort}</p>
          <span class="clinical-spec">${p.ph} · ${p.volume.split("/")[0].trim()} · ${p.rating} ★ (${p.reviews})</span>
        </div>
      </article>
    `;
  };
})();
