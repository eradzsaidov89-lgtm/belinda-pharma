
"use strict";

/* =========================================
   BELINDA PHARMA — APP.JS
========================================= */

// МАССИВИ АСЛИИ 176 ДОРУРО ДАР ИН ҶО ГУЗОР
// const products = [ ... ];

let isSending = false;
let toastTimer = null;
let activeGroup = "Все группы";

const $ = id => document.getElementById(id);

function getTelegram() {
  return window.Telegram?.WebApp || null;
}

function initializeTelegram() {
  const telegram = getTelegram();

  if (telegram) {
    telegram.ready();
    telegram.expand();
  }
}

function money(number) {
  return Number(number || 0).toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function selectedProducts() {
  return products.filter(product => Number(product.quantity) > 0);
}

function totalAmount() {
  return selectedProducts().reduce(
    (sum, product) =>
      sum + Number(product.price || 0) * Number(product.quantity || 0),
    0
  );
}

function totalQuantity() {
  return selectedProducts().reduce(
    (sum, product) => sum + Number(product.quantity || 0),
    0
  );
}

/* =========================================
   TOAST
========================================= */

function showToast(message) {
  const toast = $("toast");

  if (!toast) {
    console.log(message);
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

/* =========================================
   GROUP FILTER
========================================= */

function getProductGroup(product) {
  return String(
    product.group || product.category || "Без группы"
  ).trim();
}

function renderGroups() {
  const container = $("groups");

  if (!container) return;

  const groups = [
    "Все группы",
    ...new Set(products.map(getProductGroup))
  ];

  container.innerHTML = "";

  groups.forEach(group => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "group-button";
    button.textContent = group;

    if (group === activeGroup) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      activeGroup = group;
      renderGroups();
      renderProducts();

      if ($("activeGroupName")) {
        $("activeGroupName").textContent = group;
      }
    });

    container.appendChild(button);
  });

  if ($("activeGroupName")) {
    $("activeGroupName").textContent = activeGroup;
  }
}

/* =========================================
   PRODUCT CATALOG
========================================= */

function renderProducts() {
  const container = $("products");
  const searchInput = $("search");

  if (!container) return;

  const query = (searchInput?.value || "")
    .trim()
    .toLocaleLowerCase("ru");

  const visible = products.filter(product => {
    const searchable = [
      product.name,
      product.mnn,
      product.expiry,
      getProductGroup(product)
    ].join(" ").toLocaleLowerCase("ru");

    const matchesSearch = searchable.includes(query);

    const matchesGroup =
      activeGroup === "Все группы" ||
      getProductGroup(product) === activeGroup;

    return matchesSearch && matchesGroup;
  });

  container.innerHTML = "";

  if ($("productCount")) {
    $("productCount").textContent =
      `${visible.length} из ${products.length}`;
  }

  if (!visible.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Препараты не найдены.";
    container.appendChild(empty);
    return;
  }

  visible.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const main = document.createElement("div");
    main.className = "product-main";

    const information = document.createElement("div");
    information.className = "product-information";

    const name = document.createElement("div");
    name.className = "product-name";
    name.textContent = product.name;

    const mnn = document.createElement("div");
    mnn.className = "product-meta";
    mnn.textContent =
      `МНН: ${product.mnn || "Не указано"}`;

    const details = document.createElement("div");
    details.className = "product-meta";

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = `${money(product.price)} сомони`;

    const expiry = document.createElement("span");
    expiry.className = "product-expiry";
    expiry.textContent =
      `Срок: ${product.expiry || "Не указан"}`;

    details.append(price, expiry);

    const group = document.createElement("div");
    group.className = "product-group";
    group.textContent = getProductGroup(product);

    information.append(name, mnn, details, group);

    const counter = document.createElement("div");
    counter.className = "counter";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.className = "minus";
    minus.textContent = "−";
    minus.disabled = Number(product.quantity) <= 0;
    minus.setAttribute("aria-label", "Уменьшить количество");

    const quantity = document.createElement("strong");
    quantity.textContent = Number(product.quantity || 0);

    const plus = document.createElement("button");
    plus.type = "button";
    plus.className = "plus";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Увеличить количество");

    minus.addEventListener("click", () => {
      if (Number(product.quantity) > 0) {
        product.quantity--;
        renderProducts();
        updateFooter();
      }
    });

    plus.addEventListener("click", () => {
      product.quantity = Number(product.quantity || 0) + 1;
      renderProducts();
      updateFooter();
    });

    counter.append(minus, quantity, plus);
    main.append(information, counter);
    card.appendChild(main);
    container.appendChild(card);
  });
}

/* =========================================
   FOOTER
========================================= */

function updateFooter() {
  if ($("footerCount")) {
    $("footerCount").textContent = totalQuantity();
  }

  if ($("footerTotal")) {
    $("footerTotal").textContent =
      `${money(totalAmount())} сомони`;
  }
}

/* =========================================
   ORDER SUMMARY
========================================= */

function openSummary() {
  const selected = selectedProducts();

  if (!selected.length) {
    showToast("Сначала выберите препараты.");
    return;
  }

  const customerFields = {
    resultName: $("customerName")?.value.trim() || "Не указан",
    resultCity: $("city")?.value.trim() || "Не указан",
    resultPhone: $("phone")?.value.trim() || "Не указан",
    resultPharmacy: $("pharmacy")?.value.trim() || "Не указана"
  };

  Object.entries(customerFields).forEach(([id, value]) => {
    if ($(id)) $(id).textContent = value;
  });

  const summary = $("summaryProducts");

  if (summary) {
    summary.innerHTML = "";

    selected.forEach(product => {
      const row = document.createElement("div");
      row.className = "summary-product";

      const name = document.createElement("span");
      name.textContent =
        `${product.name} | МНН: ${product.mnn || "—"} | Срок: ${product.expiry || "—"} | ${product.quantity} шт.`;

      const subtotal = document.createElement("strong");
      subtotal.textContent =
        `${money(product.price * product.quantity)} сомони`;

      row.append(name, subtotal);
      summary.appendChild(row);
    });
  }

  if ($("resultCount")) {
    $("resultCount").textContent = `${totalQuantity()} шт.`;
  }

  if ($("resultTotal")) {
    $("resultTotal").textContent =
      `${money(totalAmount())} сомони`;
  }

  $("summaryModal")?.classList.remove("hidden");
}

function closeSummary() {
  $("summaryModal")?.classList.add("hidden");
}

/* =========================================
   REPORT
========================================= */

function makeReportText() {
  const selected = selectedProducts();

  return [
    "BELINDA PHARMA — ЗАКАЗ",
    "",
    `Представитель: ${$("customerName")?.value.trim() || ""}`,
    `Город: ${$("city")?.value.trim() || ""}`,
    `Телефон: ${$("phone")?.value.trim() || ""}`,
    `Аптека: ${$("pharmacy")?.value.trim() || ""}`,
    "",
    "ВЫБРАННЫЕ ПРЕПАРАТЫ:",
    ...selected.map((product, index) =>
      `${index + 1}. ${product.name} | МНН: ${product.mnn || "—"} | Срок: ${product.expiry || "—"} | ${product.quantity} шт. | ${money(product.price * product.quantity)} сомони`
    ),
    "",
    `Количество: ${totalQuantity()} шт.`,
    `ИТОГО: ${money(totalAmount())} сомони`
  ].join("\n");
}

/* =========================================
   TELEGRAM DIAGNOSTIC
========================================= */

function showTelegramDiagnostic() {
  $("telegramDiagnostic")?.remove();

  const telegram = getTelegram();

  const panel = document.createElement("div");
  panel.id = "telegramDiagnostic";

  panel.style.cssText = `
    position:fixed;
    top:10px;
    left:10px;
    right:10px;
    z-index:999999;
    background:#14213d;
    color:white;
    padding:15px;
    border-radius:12px;
    font-family:Arial,sans-serif;
    font-size:13px;
    line-height:1.8;
    max-height:45vh;
    overflow:auto;
  `;

  const heading = document.createElement("strong");
  heading.textContent = "BELINDA PHARMA — DIAGNOSTIC";
  panel.appendChild(heading);

  [
    `Telegram SDK: ${!!window.Telegram}`,
    `WebApp: ${!!telegram}`,
    `initData: ${!!telegram?.initData}`,
    `Platform: ${telegram?.platform || "unknown"}`,
    `Version: ${telegram?.version || "unknown"}`
  ].forEach(value => {
    const row = document.createElement("div");
    row.textContent = value;
    panel.appendChild(row);
  });

  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "Закрыть";
  close.style.cssText = `
    margin-top:12px;
    padding:9px 15px;
    border:0;
    border-radius:7px;
    background:white;
    color:#14213d;
    font-weight:bold;
  `;

  close.addEventListener("click", () => panel.remove());

  panel.appendChild(close);
  document.body.appendChild(panel);
}

/* =========================================
   SEND ORDER TO SERVER
========================================= */

async function sendOrder() {
  const button = $("sendOrder");

  if (!button || isSending) return;

  const selected = selectedProducts();

  if (!selected.length) {
    showToast("Сначала выберите препараты.");
    return;
  }

  const customer = {
    name: $("customerName")?.value.trim() || "",
    city: $("city")?.value.trim() || "",
    phone: $("phone")?.value.trim() || "",
    pharmacy: $("pharmacy")?.value.trim() || ""
  };

  if (Object.values(customer).some(value => !value)) {
    showToast("Заполните все поля заказчика.");
    return;
  }

  const telegram = getTelegram();

  if (!telegram?.initData) {
    showToast("Откройте Mini App через кнопку Telegram-бота.");
    showTelegramDiagnostic();
    return;
  }

  const originalText = button.textContent;

  isSending = true;
  button.disabled = true;
  button.textContent = "Отправка...";

  try {
    const response = await fetch("/api/order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Telegram-Init-Data": telegram.initData
      },
      body: JSON.stringify({
        customer,
        items: selected.map(product => ({
          name: product.name,
          mnn: product.mnn || "",
          expiry: product.expiry || "",
          price: Number(product.price || 0),
          quantity: Number(product.quantity || 0)
        }))
      })
    });

    const result = await response.json().catch(() => null);

    if (!response.ok || !result?.success) {
      throw new Error(
        result?.message || "Не удалось отправить заказ."
      );
    }

    showToast(
      result.orderNumber
        ? `Заявка №${result.orderNumber} отправлена!`
        : "Заявка успешно отправлена!"
    );

    telegram.HapticFeedback?.notificationOccurred("success");

    button.textContent = "✓ Заявка отправлена";

    setTimeout(() => {
      closeSummary();

      products.forEach(product => {
        product.quantity = 0;
      });

      renderProducts();
      updateFooter();

      button.disabled = false;
      button.textContent = originalText;
    }, 1800);

  } catch (error) {
    console.error("BELINDA order error:", error);

    showToast(error.message || "Ошибка отправки заказа.");

    button.disabled = false;
    button.textContent = originalText;

    telegram.HapticFeedback?.notificationOccurred("error");

  } finally {
    isSending = false;
  }
}

/* =========================================
   EVENTS
========================================= */

function bindClick(id, handler) {
  $(id)?.addEventListener("click", handler);
}

function initializeEvents() {
  const customerPicker =
    $("customerList") || $("customerSelect");

  customerPicker?.addEventListener("change", event => {
    const selectedName = event.target.value;

    if (selectedName && $("customerName")) {
      $("customerName").value = selectedName;
    }
  });

  $("search")?.addEventListener("input", renderProducts);

  bindClick("openSummary", openSummary);
  bindClick("closeSummary", closeSummary);
  bindClick("closeApp", closeSummary);
  bindClick("sendOrder", sendOrder);

  bindClick("copySummary", async () => {
    try {
      await navigator.clipboard.writeText(makeReportText());
      showToast("Заказ скопирован!");
    } catch (error) {
      console.error(error);
      showToast("Не удалось скопировать заказ.");
    }
  });

  $("summaryModal")?.addEventListener("click", event => {
    if (event.target === $("summaryModal")) {
      closeSummary();
    }
  });

  bindClick("settingsButton", () => {
    showToast("BELINDA PHARMA");
  });
}

/* =========================================
   START
========================================= */

function startApplication() {
  if (!Array.isArray(products)) {
    console.error("Массив products ёфт нашуд.");
    showToast("Ошибка загрузки каталога препаратов.");
    return;
  }

  initializeTelegram();
  initializeEvents();
  renderGroups();
  renderProducts();
  updateFooter();

  console.info(
    `BELINDA PHARMA: загружено ${products.length} препаратов`
  );
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startApplication);
} else {
  startApplication();
}
