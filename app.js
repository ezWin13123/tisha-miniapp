let PRODUCTS = [
  {
    id: "cp-crewneck",
    title: "Свитшот C.P. Company Olive",
    category: "Одежда",
    price: 10490,
    badge: "ОРИГИНАЛ",
    badgeType: "red",
    img: "assets/cp_sweatshirt.jpg",
    gallery: ["assets/cp_sweatshirt.jpg", "assets/hoodie_black.jpg", "assets/avatar.jpg"],
    desc: "Оригинальный свитшот C.P. Company в цвете хаки/олива. Карман на рукаве, проверка по Certilogo.",
    material: "100% органический хлопок (диагональный флис). Комфортная посадка, плотные манжеты.",
    sizes: ["S", "M", "L"],
    sizeChart: [
      { size: "S", chest: "53 см", length: "67 см", sleeve: "62 см", height: "165–174 см" },
      { size: "M", chest: "56 см", length: "70 см", sleeve: "64 см", height: "173–181 см" },
      { size: "L", chest: "59 см", length: "72 см", sleeve: "66 см", height: "180–188 см" },
    ],
  },
  {
    id: "nike-dunk-bw",
    title: "Кроссовки Nike Low Black/White",
    category: "Кроссовки",
    price: 11990,
    badge: "ХИТ",
    badgeType: "red",
    img: "assets/nike_sneakers.jpg",
    gallery: ["assets/nike_sneakers.jpg", "assets/nb_sneakers.jpg"],
    desc: "Классическая черно-белая пара из натуральной кожи. Оригинал, любая проверка на месте в Екб.",
    material: "Натуральная кожа, текстильная подкладка, износостойкая резиновая подошва.",
    sizes: ["41 EU", "42 EU", "43 EU", "44 EU"],
    sizeChart: [
      { size: "41 EU", chest: "US 8", length: "26.0 см", sleeve: "UK 7", height: "В наличии" },
      { size: "42 EU", chest: "US 8.5", length: "26.5 см", sleeve: "UK 7.5", height: "В наличии" },
      { size: "43 EU", chest: "US 9.5", length: "27.5 см", sleeve: "UK 8.5", height: "В наличии" },
      { size: "44 EU", chest: "US 10", length: "28.0 см", sleeve: "UK 9", height: "В наличии" },
    ],
  },
  {
    id: "nb-2002r-grey",
    title: "Кроссовки New Balance 2002R Grey",
    category: "Кроссовки",
    price: 12490,
    badge: "NEW",
    badgeType: "",
    img: "assets/nb_sneakers.jpg",
    gallery: ["assets/nb_sneakers.jpg", "assets/nike_sneakers.jpg"],
    desc: "Премиальная замша и дышащая сетка. Максимальный комфорт на каждый день.",
    material: "Натуральная замша + сетчатый текстиль, амортизация N-ergy / ABZORB.",
    sizes: ["40 EU", "41 EU", "42 EU", "43 EU"],
    sizeChart: [
      { size: "40 EU", chest: "US 7", length: "25.0 см", sleeve: "UK 6.5", height: "В наличии" },
      { size: "41 EU", chest: "US 8", length: "26.0 см", sleeve: "UK 7.5", height: "В наличии" },
      { size: "42 EU", chest: "US 8.5", length: "26.5 см", sleeve: "UK 8", height: "В наличии" },
      { size: "43 EU", chest: "US 9.5", length: "27.5 см", sleeve: "UK 9", height: "В наличии" },
    ],
  },
  {
    id: "hoodie-black-orig",
    title: "Худи Heavyweight Black",
    category: "Одежда",
    price: 6990,
    badge: "В НАЛИЧИИ",
    badgeType: "",
    img: "assets/hoodie_black.jpg",
    gallery: ["assets/hoodie_black.jpg", "assets/cp_sweatshirt.jpg"],
    desc: "Плотный базовый оверсайз-худи в чёрном цвете. Отлично держит капюшон.",
    material: "100% хлопок высокой плотности 450 г/м², стирка 30°C.",
    sizes: ["S", "M", "L", "XL"],
    sizeChart: [
      { size: "S", chest: "58 см", length: "68 см", sleeve: "59 см", height: "162–172 см" },
      { size: "M", chest: "61 см", length: "71 см", sleeve: "61 см", height: "170–179 см" },
      { size: "L", chest: "64 см", length: "74 см", sleeve: "63 см", height: "178–187 см" },
      { size: "XL", chest: "67 см", length: "77 см", sleeve: "65 см", height: "186–195 см" },
    ],
  },
  {
    id: "tisha-secret-box",
    title: "Секретный бокс TISHA STORE",
    category: "Боксы",
    price: 3490,
    badge: "ХИТ",
    badgeType: "red",
    img: "assets/secret_box.jpg",
    gallery: ["assets/secret_box.jpg", "assets/avatar.jpg"],
    desc: "Фирменный бокс с оригинальной одеждой или аксессуарами под твой размер. Выгоднее розницы!",
    material: "Только оригинальные вещи от мировых брендов (подбираем индивидуально под твой размер).",
    sizes: ["S", "M", "L", "XL"],
    sizeChart: [
      { size: "S", chest: "Подбор под S", length: "Рост 160–172", sleeve: "—", height: "160–172 см" },
      { size: "M", chest: "Подбор под M", length: "Рост 170–180", sleeve: "—", height: "170–180 см" },
      { size: "L", chest: "Подбор под L", length: "Рост 178–187", sleeve: "—", height: "178–187 см" },
      { size: "XL", chest: "Подбор под XL", length: "Рост 185–195", sleeve: "—", height: "185–195 см" },
    ],
  },
];

const REVIEWS = [
  {
    author: "Максим Е.",
    city: "Екатеринбург",
    stars: "★★★★★",
    item: "Свитшот C.P. Company, размер M",
    text: "Встретились на Хохрякова, всё проверил по Certilogo — 100% оригинал. Замеры в таблице точные, сел идеально.",
  },
  {
    author: "Илья Р.",
    city: "Екатеринбург",
    stars: "★★★★★",
    item: "Nike Low Black/White, 42 EU",
    text: "Курьер привёз в день заказа. Удобно, что в приложении сразу видно какие размеры в сантиметрах остались.",
  },
  {
    author: "Никита К.",
    city: "Тюмень",
    stars: "★★★★★",
    item: "Секретный бокс TISHA STORE, L",
    text: "Заказывал СДЭКом, дошло за 2 дня. Бокс реально окупил себя, вещи топ!",
  },
  {
    author: "Влад Д.",
    city: "Первоуральск",
    stars: "★★★★★",
    item: "New Balance 2002R, 43 EU",
    text: "Брал Авито Доставкой через @Tisha_69 — всё чётко, фото и замеры совпали на 100%.",
  },
];

const CATEGORIES = ["Все", "Кроссовки", "Одежда", "Боксы", "Аксессуары"];

let activeCategory = "Все";
let searchQuery = "";
let selectedSizes = {};
let cart = JSON.parse(localStorage.getItem("tisha_cart") || "[]");

const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
if (tg) {
  tg.ready();
  tg.expand();
}

function saveCart() {
  localStorage.setItem("tisha_cart", JSON.stringify(cart));
}

function formatPrice(num) {
  return Number(num || 0).toLocaleString("ru-RU") + " ₽";
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add("hidden"), 2000);
}

function renderTabs() {
  const wrap = document.getElementById("categoryTabs");
  wrap.innerHTML = CATEGORIES.map(
    (cat) =>
      `<button class="tab-btn ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">${cat}</button>`
  ).join("");

  wrap.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderTabs();
      renderProducts();
    });
  });
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "Все" || p.category === activeCategory;
    const matchQ =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery) ||
      p.desc.toLowerCase().includes(searchQuery);
    return matchCat && matchQ;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:36px 12px;color:var(--muted);font-weight:700;">Ничего не найдено по запросу</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const currentSize = selectedSizes[p.id] || p.sizes[0];
      const sizePills = p.sizes
        .map(
          (s) =>
            `<button class="size-pill ${s === currentSize ? "active" : ""}" data-id="${p.id}" data-size="${s}">${s}</button>`
        )
        .join("");

      return `
      <article class="product-card">
        <div class="product-img-wrap product-clickable" data-open="${p.id}">
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
          ${p.badge ? `<span class="product-badge ${p.badgeType}">${p.badge}</span>` : ""}
        </div>
        <div class="product-body">
          <div class="product-cat">${p.category} · ${(p.gallery || [p.img]).length} фото</div>
          <h3 class="product-title product-clickable" data-open="${p.id}">${p.title}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="sizes-row">${sizePills}</div>
          <div class="product-footer">
            <span class="product-price">${formatPrice(p.price)}</span>
            <button class="btn btn-dark btn-sm add-cart-btn" data-id="${p.id}">В корзину</button>
          </div>
        </div>
      </article>`;
    })
    .join("");

  grid.querySelectorAll(".product-clickable").forEach((el) => {
    el.addEventListener("click", () => openProductModal(el.dataset.open));
  });

  grid.querySelectorAll(".size-pill").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      selectedSizes[btn.dataset.id] = btn.dataset.size;
      renderProducts();
    });
  });

  grid.querySelectorAll(".add-cart-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(btn.dataset.id);
    });
  });
}

function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  const modal = document.getElementById("productModal");
  document.getElementById("pmTitle").textContent = p.title;
  const body = document.getElementById("productModalBody");

  const gallery = p.gallery && p.gallery.length ? p.gallery : [p.img];
  let activeImg = gallery[0];
  let showSizeChart = false;

  function renderModalContent() {
    const thumbsHtml = gallery
      .map(
        (imgUrl) =>
          `<img src="${imgUrl}" class="pm-thumb ${imgUrl === activeImg ? "active" : ""}" data-src="${imgUrl}" alt="Ракурс" />`
      )
      .join("");

    const sizePills = p.sizes
      .map(
        (s) =>
          `<button class="size-pill ${s === (selectedSizes[p.id] || p.sizes[0]) ? "active" : ""}" data-size="${s}">${s}</button>`
      )
      .join("");

    const curS = selectedSizes[p.id] || p.sizes[0];
    const chartRows = (p.sizeChart || [])
      .map(
        (row) => `
        <tr class="${row.size === curS ? "active-row" : ""}">
          <td>${row.size}</td>
          <td>${row.chest}</td>
          <td>${row.length}</td>
          <td>${row.sleeve}</td>
          <td>${row.height}</td>
        </tr>`
      )
      .join("");

    body.innerHTML = `
      <div class="pm-gallery">
        <img src="${activeImg}" class="pm-main-img" alt="${p.title}" />
        <div class="pm-thumbs">${thumbsHtml}</div>
      </div>

      <div class="pm-specs-box">
        <div><strong>Описание:</strong> ${p.desc}</div>
        <div><strong>Материал и детали:</strong> ${p.material}</div>
      </div>

      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:0.82rem;font-weight:800;">Выбери размер:</span>
          <button type="button" class="btn btn-outline btn-sm" id="toggleSizeChartBtn">
            ${showSizeChart ? "Скрыть сетку ▲" : "📏 Размерная сетка ▼"}
          </button>
        </div>
        <div class="sizes-row">${sizePills}</div>
      </div>

      ${
        showSizeChart
          ? `<div class="size-chart-wrap">
              <div class="size-chart-title">
                <span>📏 Замеры / Сетка</span>
                <span>Выбран: ${curS}</span>
              </div>
              <table class="size-chart-table">
                <thead>
                  <tr>
                    <th>Размер</th>
                    <th>Грудь / US</th>
                    <th>Длина / СМ</th>
                    <th>Рукав / UK</th>
                    <th>Рост / Статус</th>
                  </tr>
                </thead>
                <tbody>${chartRows}</tbody>
              </table>
            </div>`
          : ""
      }
    `;

    document.getElementById("productModalFooter").innerHTML = `
      <span class="font-display" style="font-size:1.45rem;">${formatPrice(p.price)}</span>
      <button class="btn btn-red" id="pmAddCartBtn" style="flex:1;">В корзину (${curS})</button>
    `;

    document.getElementById("toggleSizeChartBtn").addEventListener("click", () => {
      showSizeChart = !showSizeChart;
      renderModalContent();
      if (showSizeChart) {
        const modalBody = document.getElementById("productModalBody");
        setTimeout(() => { modalBody.scrollTop = modalBody.scrollHeight; }, 30);
      }
    });

    body.querySelectorAll(".pm-thumb").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        activeImg = thumb.dataset.src;
        renderModalContent();
      });
    });

    body.querySelectorAll(".size-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        selectedSizes[p.id] = pill.dataset.size;
        renderModalContent();
        renderProducts();
      });
    });

    document.getElementById("pmAddCartBtn").addEventListener("click", () => {
      addToCart(p.id);
      closeProductModal();
    });
  }

  renderModalContent();
  modal.classList.remove("hidden");
}

function closeProductModal() {
  document.getElementById("productModal").classList.add("hidden");
}

function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  grid.innerHTML = REVIEWS.map(
    (r) => `
    <article class="review-card">
      <div class="review-top">
        <strong>${r.author} · <span style="color:var(--muted);font-weight:600;">${r.city}</span></strong>
        <span class="review-stars">${r.stars}</span>
      </div>
      <p class="review-text">${r.text}</p>
      <div class="review-meta">Товар: ${r.item}</div>
    </article>`
  ).join("");
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const size = selectedSizes[productId] || product.sizes[0];

  const existing = cart.find((item) => item.id === productId && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      img: product.img,
      size,
      qty: 1,
    });
  }
  saveCart();
  updateCartUI();
  showToast(`Добавлено: ${product.title} (${size})`);
}

function updateCartUI() {
  const totalCount = cart.reduce((acc, i) => acc + i.qty, 0);
  const totalSum = cart.reduce((acc, i) => acc + i.price * i.qty, 0);

  document.getElementById("cartCountBadge").textContent = totalCount;
  const bar = document.getElementById("floatingCartBar");
  if (totalCount > 0) {
    bar.classList.remove("hidden");
    document.getElementById("floatingCartText").textContent = `Корзина (${totalCount} шт.)`;
    document.getElementById("floatingCartSum").textContent = formatPrice(totalSum);
  } else {
    bar.classList.add("hidden");
  }
}

function openCartModal() {
  const modal = document.getElementById("cartModal");
  modal.classList.remove("hidden");
  renderCartModal();
}

function closeCartModal() {
  document.getElementById("cartModal").classList.add("hidden");
}

function renderCartModal() {
  const body = document.getElementById("cartModalBody");
  const summary = document.getElementById("cartModalSummary");

  if (!cart.length) {
    body.innerHTML = `<div style="text-align:center;padding:30px 10px;color:var(--muted);">
      <div style="font-size:2rem;margin-bottom:8px;">🛒</div>
      <div style="font-weight:700;">Корзина пока пуста</div>
      <div style="font-size:0.84rem;margin-top:4px;">Выбери вещи из наличия и нажми «В корзину»</div>
    </div>`;
    summary.style.display = "none";
    return;
  }

  summary.style.display = "flex";
  const totalSum = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  document.getElementById("modalTotalSum").textContent = formatPrice(totalSum);

  const itemsHtml = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.title}" />
        <div class="cart-item-info">
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-meta">Размер: <strong>${item.size}</strong> · ${formatPrice(item.price)}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-idx="${idx}" data-delta="-1">−</button>
          <span style="font-weight:800;min-width:18px;text-align:center;">${item.qty}</span>
          <button class="qty-btn" data-idx="${idx}" data-delta="1">+</button>
        </div>
      </div>`
    )
    .join("");

  const tgUser = tg && tg.initDataUnsafe && tg.initDataUnsafe.user ? tg.initDataUnsafe.user : null;
  const defaultName = tgUser ? [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ") : "";
  const defaultContact = tgUser && tgUser.username ? `@${tgUser.username}` : "";

  body.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:8px;">${itemsHtml}</div>
    <div class="form-group">
      <label>Способ получения</label>
      <select id="deliveryMethod">
        <option value="Встреча / Самовывоз (Екб, Хохрякова 72)">Встреча / Самовывоз (Екб, ул. Хохрякова, 72)</option>
        <option value="Курьер по Екатеринбургу">Курьер по Екатеринбургу</option>
        <option value="СДЭК / Почта России / Авито Доставка">СДЭК / Почта России / Авито Доставка</option>
      </select>
    </div>
    <div class="form-group">
      <label>Имя</label>
      <input type="text" id="customerName" placeholder="Как к тебе обращаться" value="${defaultName}" />
    </div>
    <div class="form-group">
      <label>Telegram или телефон</label>
      <input type="text" id="customerContact" placeholder="@username или +7..." value="${defaultContact}" />
    </div>
    <div class="form-group">
      <label>Комментарий / адрес доставки (если нужна)</label>
      <textarea id="orderComment" rows="2" placeholder="Например: СДЭК в Казань или курьер в центр"></textarea>
    </div>
  `;

  body.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.idx);
      const delta = Number(btn.dataset.delta);
      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      saveCart();
      updateCartUI();
      renderCartModal();
    });
  });
}

function submitOrder() {
  if (!cart.length) return;
  const name = (document.getElementById("customerName")?.value || "").trim() || "Покупатель";
  const contact = (document.getElementById("customerContact")?.value || "").trim();
  const delivery = document.getElementById("deliveryMethod")?.value || "Встреча / Самовывоз (Екб)";
  const comment = (document.getElementById("orderComment")?.value || "").trim();

  if (!contact) {
    showToast("Укажи @username или телефон для связи");
    document.getElementById("customerContact")?.focus();
    return;
  }

  const totalSum = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const orderId = "TS-" + Math.floor(1000 + Math.random() * 9000);
  const tgUser = tg && tg.initDataUnsafe && tg.initDataUnsafe.user ? tg.initDataUnsafe.user : {};

  const orderPayload = {
    id: orderId,
    createdAt: new Date().toLocaleString("ru-RU"),
    name,
    contact,
    delivery,
    comment,
    items: cart.map((i) => ({ title: i.title, size: i.size, qty: i.qty, price: i.price })),
    total: totalSum,
    tgUser,
    status: "Новый",
  };

  const existingOrders = JSON.parse(localStorage.getItem("tisha_orders") || "[]");
  existingOrders.unshift(orderPayload);
  localStorage.setItem("tisha_orders", JSON.stringify(existingOrders));

  fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderPayload),
  }).catch(() => {});

  const lines = cart.map(
    (i, n) => `${n + 1}. ${i.title} (${i.size}) × ${i.qty} = ${formatPrice(i.price * i.qty)}`
  );

  const orderText =
    `🔥 Заказ ${orderId} · TISHA STORE\n\n` +
    lines.join("\n") +
    `\n\nИтого: ${formatPrice(totalSum)}` +
    `\nДоставка: ${delivery}` +
    `\nИмя: ${name}` +
    `\nКонтакт: ${contact}` +
    (comment ? `\nКомментарий: ${comment}` : "");

  if (tg && typeof tg.sendData === "function") {
    try {
      tg.sendData(JSON.stringify({ id: orderId, items: cart, total: totalSum, delivery, name, contact, comment }));
    } catch (_) {}
  }

  const tgLink = `https://t.me/Tisha_69?text=${encodeURIComponent(orderText)}`;
  const body = document.getElementById("cartModalBody");
  const summary = document.getElementById("cartModalSummary");
  summary.style.display = "none";

  body.innerHTML = `
    <div class="success-box">
      <div style="font-size:2.4rem;">✅</div>
      <h3 class="font-display" style="font-size:1.35rem;">Заказ ${orderId} оформлен!</h3>
      <p style="font-size:0.86rem;color:var(--muted);max-width:360px;">
        Заказ сохранён. Нажми кнопку ниже, чтобы сразу отправить его менеджеру <strong>@Tisha_69</strong> в Telegram.
      </p>
      <a href="${tgLink}" target="_blank" rel="noopener noreferrer" class="btn btn-red" style="width:100%;">
        Отправить заказ @Tisha_69 ↗
      </a>
      <button class="btn btn-outline" id="clearAfterOrderBtn" style="width:100%;">Вернуться в каталог</button>
    </div>
  `;

  cart = [];
  saveCart();
  updateCartUI();

  document.getElementById("clearAfterOrderBtn").addEventListener("click", closeCartModal);
}

async function loadLiveProducts() {
  try {
    const res = await fetch("/api/products");
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.products) && data.products.length) {
        PRODUCTS = data.products;
        renderProducts();
      }
    }
  } catch (_) {}
}

document.addEventListener("DOMContentLoaded", () => {
  renderTabs();
  renderProducts();
  renderReviews();
  updateCartUI();
  loadLiveProducts();

  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderProducts();
  });

  document.getElementById("openCartBtn").addEventListener("click", openCartModal);
  document.getElementById("floatingCartBar").addEventListener("click", openCartModal);
  document.getElementById("closeCartBtn").addEventListener("click", closeCartModal);
  document.getElementById("cartModal").addEventListener("click", (e) => {
    if (e.target.id === "cartModal") closeCartModal();
  });

  document.getElementById("closeProductBtn").addEventListener("click", closeProductModal);
  document.getElementById("productModal").addEventListener("click", (e) => {
    if (e.target.id === "productModal") closeProductModal();
  });

  document.getElementById("submitOrderBtn").addEventListener("click", submitOrder);
});
