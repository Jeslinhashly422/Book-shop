(() => {
  const { SHOP_CONFIG, SHOP_ITEMS } = window;
  const IMPRINT_FEE = 8.5;
  const DELIVERY_FEE = 5.0;
  const FREE_DELIVERY_MIN = 50.0;
  const STORAGE_KEY = "grace_page_simple_basket_v1";

  const state = {
    category: "all",
    cart: loadCart()
  };

  const itemGridEl = document.getElementById("book-grid");
  const navCatLinks = document.querySelectorAll("[data-nav-cat]");

  const modalEl = document.getElementById("item-modal");
  const modalContentEl = document.getElementById("modal-content");
  const closeModalBtn = document.getElementById("close-modal-btn");

  const cartDrawerEl = document.getElementById("cart-drawer");
  const cartBackdropEl = document.getElementById("cart-backdrop");
  const openCartBtn = document.getElementById("open-cart-btn");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const cartCountEl = document.getElementById("cart-count");
  const cartItemsEl = document.getElementById("cart-items");
  const cartFooterEl = document.getElementById("cart-footer");
  const cartSubtotalEl = document.getElementById("cart-subtotal");
  const cartShippingEl = document.getElementById("cart-shipping");
  const cartTotalEl = document.getElementById("cart-total");
  const checkoutFormEl = document.getElementById("checkout-form");

  const contactFormEl = document.getElementById("contact-form");
  const contactStatusEl = document.getElementById("contact-status");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const toastEl = document.getElementById("toast");

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // ignore
    }
  }

  function formatMoney(n) {
    return `$${n.toFixed(2)}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2500);
  }

  function initShopInfo() {
    document.getElementById("shop-name").textContent = SHOP_CONFIG.name;
    document.getElementById("shop-sub").textContent = SHOP_CONFIG.subtitle;
    document.getElementById("shop-address").textContent = SHOP_CONFIG.address;

    const phoneEl = document.getElementById("shop-phone");
    phoneEl.textContent = SHOP_CONFIG.phone;
    phoneEl.href = `tel:${SHOP_CONFIG.phone.replace(/[^\d+]/g, "")}`;

    const emailEl = document.getElementById("shop-email");
    emailEl.textContent = SHOP_CONFIG.email;
    emailEl.href = `mailto:${SHOP_CONFIG.email}`;

    document.getElementById("shop-hours-list").innerHTML = SHOP_CONFIG.hours
      .map((h) => `<li><span>${escapeHtml(h.days)}</span><strong>${escapeHtml(h.time)}</strong></li>`)
      .join("");
  }

  function renderVisual(item) {
    const theme = item.coverTheme || { bg: "#2E4A3E", accent: "#D4B475", text: "#FAF6EE" };

    if (item.itemType === "board") {
      return `
        <div class="board-mockup" style="background:${theme.bg}; color:${theme.text}; border-color:${theme.frame || "#6b4c32"};">
          <div style="color:${theme.accent}; font-size:0.85rem;">✝</div>
          <div class="board-mockup__quote">“${escapeHtml(item.verseQuote)}”</div>
          <div class="board-mockup__ref" style="color:${theme.accent};">${escapeHtml(item.verseRef)}</div>
        </div>
      `;
    }

    if (item.itemType === "keychain") {
      return `
        <div class="keychain-mockup">
          <div class="keychain-ring"></div>
          <div class="keychain-clasp"></div>
          <div class="keychain-fob" style="background:${theme.bg}; color:${theme.text};">
            <span style="color:${theme.accent}; font-size:0.85rem;">✝</span>
            <span class="keychain-fob__quote">${escapeHtml(item.verseQuote)}</span>
            <span class="keychain-fob__ref" style="color:${theme.accent};">${escapeHtml(item.verseRef)}</span>
          </div>
        </div>
      `;
    }

    return `
      <div class="book-mockup" style="background:${theme.bg}; color:${theme.text};">
        <div>
          <div class="book-mockup__title">${escapeHtml(item.title)}</div>
          <div class="book-mockup__rule" style="background:${theme.accent};"></div>
        </div>
        <div class="book-mockup__sub">${escapeHtml(item.subtitle)}</div>
      </div>
    `;
  }

  function updateNavActive() {
    document.querySelectorAll(".nav-cat-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.navCat === state.category);
    });
  }

  function renderItems() {
    const list = SHOP_ITEMS.filter(
      (item) => state.category === "all" || item.category === state.category
    );

    if (list.length === 0) {
      itemGridEl.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><p>No items in this category yet.</p></div>`;
      return;
    }

    itemGridEl.innerHTML = list
      .map(
        (item) => `
        <article class="item-card">
          <div class="item-visual" data-action="details" data-id="${item.id}">
            ${renderVisual(item)}
          </div>
          <div class="item-body">
            <h3 class="item-title" data-action="details" data-id="${item.id}">${escapeHtml(item.title)}</h3>
            <p class="item-sub">${escapeHtml(item.subtitle)}</p>
            <div class="item-footer">
              <span class="item-price">${formatMoney(item.price)}</span>
              <button type="button" class="btn btn-primary btn-sm" data-action="add" data-id="${item.id}">+ Basket</button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  navCatLinks.forEach((link) => {
    link.addEventListener("click", () => {
      state.category = link.dataset.navCat;
      updateNavActive();
      renderItems();
    });
  });

  function openModal(itemId) {
    const item = SHOP_ITEMS.find((i) => i.id === itemId);
    if (!item) return;

    modalContentEl.innerHTML = `
      <div class="modal-grid">
        <div style="display:grid;place-items:center;padding:1rem;background:var(--bg-soft);border-radius:12px;">
          ${renderVisual(item)}
        </div>
        <div>
          <h2 id="modal-title">${escapeHtml(item.title)}</h2>
          <p class="item-sub" style="margin-top:0.25rem;">${escapeHtml(item.subtitle)}</p>
          <p>${escapeHtml(item.description)}</p>
          <p style="font-weight:700;font-size:1.15rem;margin:0.75rem 0;">${formatMoney(item.price)}</p>
          ${
            item.imprintable
              ? `
            <div class="imprint-box">
              <label for="modal-imprint-text">${escapeHtml(item.imprintLabel || "Optional Personalization")} (+${formatMoney(IMPRINT_FEE)})</label>
              <input type="text" id="modal-imprint-text" maxlength="28" placeholder="Leave blank or enter name / text" />
            </div>
          `
              : ""
          }
          <button type="button" id="modal-add-btn" class="btn btn-primary">Add to Basket</button>
        </div>
      </div>
    `;

    document.getElementById("modal-add-btn").addEventListener("click", () => {
      const input = document.getElementById("modal-imprint-text");
      addToCart(item.id, input ? input.value.trim() : "");
      closeModal();
      openCart();
    });

    modalEl.hidden = false;
    modalEl.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modalEl.hidden = true;
    modalEl.setAttribute("aria-hidden", "true");
  }

  closeModalBtn.addEventListener("click", closeModal);
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeModal();
  });

  itemGridEl.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-action]");
    if (!trigger) return;
    if (trigger.dataset.action === "details") openModal(trigger.dataset.id);
    if (trigger.dataset.action === "add") addToCart(trigger.dataset.id, "");
  });

  function addToCart(itemId, imprintName) {
    const item = SHOP_ITEMS.find((i) => i.id === itemId);
    if (!item) return;

    const existing = state.cart.find(
      (c) => c.id === itemId && (c.imprintName || "") === imprintName
    );
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        id: item.id,
        title: item.title,
        price: item.price,
        imprintName,
        qty: 1
      });
    }

    saveCart();
    renderCart();
    showToast(`Added "${item.title}" to basket`);
  }

  function renderCart() {
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = count;

    if (state.cart.length === 0) {
      cartItemsEl.innerHTML = `<div class="empty-state"><p>Your basket is empty.</p></div>`;
      cartFooterEl.hidden = true;
      return;
    }

    cartFooterEl.hidden = false;
    cartItemsEl.innerHTML = state.cart
      .map((item, idx) => {
        const unit = item.price + (item.imprintName ? IMPRINT_FEE : 0);
        return `
          <div class="cart-item">
            <div>
              <strong>${escapeHtml(item.title)}</strong>
              <div class="cart-item-meta">${formatMoney(unit)} each</div>
              ${
                item.imprintName
                  ? `<div class="cart-item-meta" style="color:#8a4f38;font-weight:600;">Personalization: “${escapeHtml(item.imprintName)}” (+${formatMoney(IMPRINT_FEE)})</div>`
                  : ""
              }
              <div class="qty-controls">
                <button type="button" class="qty-btn" data-cart="dec" data-idx="${idx}" aria-label="Decrease">−</button>
                <span>${item.qty}</span>
                <button type="button" class="qty-btn" data-cart="inc" data-idx="${idx}" aria-label="Increase">+</button>
              </div>
              <div><button type="button" class="remove-btn" data-cart="remove" data-idx="${idx}">Remove</button></div>
            </div>
            <strong>${formatMoney(unit * item.qty)}</strong>
          </div>
        `;
      })
      .join("");

    const subtotal = state.cart.reduce(
      (sum, item) => sum + (item.price + (item.imprintName ? IMPRINT_FEE : 0)) * item.qty,
      0
    );
    const fulfillment = document.querySelector('input[name="fulfillment"]:checked')?.value || "pickup";
    const shipping = fulfillment === "delivery" && subtotal < FREE_DELIVERY_MIN ? DELIVERY_FEE : 0;

    cartSubtotalEl.textContent = formatMoney(subtotal);
    cartShippingEl.textContent = fulfillment === "pickup" ? "Free (Pickup)" : shipping === 0 ? "Free ($50+)" : formatMoney(shipping);
    cartTotalEl.textContent = formatMoney(subtotal + shipping);
  }

  cartItemsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cart]");
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    const action = btn.dataset.cart;
    if (action === "inc") state.cart[idx].qty += 1;
    if (action === "dec") {
      state.cart[idx].qty -= 1;
      if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    }
    if (action === "remove") state.cart.splice(idx, 1);
    saveCart();
    renderCart();
  });

  document.querySelectorAll('input[name="fulfillment"]').forEach((radio) => {
    radio.addEventListener("change", renderCart);
  });

  function openCart() {
    cartDrawerEl.hidden = false;
    cartBackdropEl.hidden = false;
  }

  function closeCart() {
    cartDrawerEl.hidden = true;
    cartBackdropEl.hidden = true;
  }

  openCartBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);
  cartBackdropEl.addEventListener("click", closeCart);

  checkoutFormEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cust-name").value.trim();
    const phone = document.getElementById("cust-phone").value.trim();
    const total = cartTotalEl.textContent;
    if (!name || !phone || state.cart.length === 0) return;

    const ref = `GP-${Math.floor(1000 + Math.random() * 9000)}`;
    state.cart = [];
    saveCart();
    renderCart();
    cartItemsEl.innerHTML = `
      <div class="empty-state">
        <h3>Thank you, ${escapeHtml(name)}!</h3>
        <p>Order <strong>#${ref}</strong> (${escapeHtml(total)}) is reserved. We will contact <strong>${escapeHtml(phone)}</strong> when it is ready.</p>
      </div>
    `;
    checkoutFormEl.reset();
    showToast(`Order #${ref} reserved`);
  });

  contactFormEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    contactStatusEl.textContent = `Thank you, ${name}! We received your message and will reply soon.`;
    contactFormEl.reset();
    showToast("Message sent");
  });

  mobileMenuBtn.addEventListener("click", () => {
    const hidden = mobileNav.hidden;
    mobileNav.hidden = !hidden;
    mobileMenuBtn.setAttribute("aria-expanded", String(hidden));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!modalEl.hidden) closeModal();
      if (!cartDrawerEl.hidden) closeCart();
    }
  });

  document.getElementById("year-now").textContent = new Date().getFullYear();
  initShopInfo();
  updateNavActive();
  renderItems();
  renderCart();
})();
