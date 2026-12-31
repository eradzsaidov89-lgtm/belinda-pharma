
const $ = (id) => document.getElementById(id);

let isSending = false;
let toastTimer = null;
let activeProducts = [];

// ҚИСМИ rawProducts ВА products-РО АЗ КОДИ ХУДАТ
// БЕТАҒЙИР ДАР ҲАМИН ҶО ГУЗОР.

function getTelegram() {
  return window.Telegram?.WebApp || null;
}

function initializeTelegram() {
  const telegram = getTelegram();

  if (telegram) {
    telegram.ready();
    telegram.expand();
    telegram.setHeaderColor("#ffffff");
    telegram.setBackgroundColor("#f7f8fa");
  }
}

function money(value) {
  return Number(value || 0).toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + " сомони";
}

function selectedProducts() {
  return products.filter(product => product.quantity > 0);
}

function totalAmount() {
  return selectedProducts().reduce(
    (sum, product) => sum + product.price * product.quantity, 0
  );
}

function totalQuantity() {
  return selectedProducts().reduce(
    (sum, product) => sum + product.quantity, 0
  );
}

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.remove("hidden");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}

function renderProducts() {
  const container = $("products");
  if (!container) return;

  const search = ($("search")?.value || "").toLowerCase().trim();

  activeProducts = products.filter(product =>
    product.name.toLowerCase().includes(search)
  );

  container.innerHTML = "";

  if (!activeProducts.length) {
    container.innerHTML = '<div class="empty-state">Дору ёфт нашуд.</div>';
    updateFooter();
    return;
  }

  activeProducts.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-main">
        <div class="product-information">
          <div class="product-name"></div>
          <div class="product-meta">
            <span class="product-expiry"></span>
          </div>
          <div class="product-price"></div>
        </div>
        <div class="counter">
          <button class="minus" type="button">−</button>
          <span class="quantity"></span>
          <button class="plus" type="button">+</button>
        </div>
      </div>
    `;

    card.querySelector(".product-name").textContent = product.name;
    card.querySelector(".product-expiry").textContent =
      "Срок: " + product.expiry;
    card.querySelector(".product-price").textContent = money(product.price);
    card.querySelector(".quantity").textContent = product.quantity;

    card.querySelector(".minus").addEventListener("click", () => {
      if (product.quantity > 0) {
        product.quantity--;
        renderProducts();
      }
    });

    card.querySelector(".plus").addEventListener("click", () => {
      product.quantity++;
      renderProducts();
    });

    container.appendChild(card);
  });

  updateFooter();
}

function updateFooter() {
  if ($("footerCount")) {
    $("footerCount").textContent = totalQuantity();
  }

  if ($("footerTotal")) {
    $("footerTotal").textContent = money(totalAmount());
  }

  if ($("productCount")) {
    $("productCount").textContent = products.length;
  }
}

function openSummary() {
  const items = selectedProducts();

  if (!items.length) {
    showToast("Аввал дору интихоб кунед.");
    return;
  }

  const customer = {
    name: $("customerName")?.value.trim() || "",
    city: $("city")?.value.trim() || "",
    phone: $("phone")?.value.trim() || "",
    pharmacy: $("pharmacy")?.value.trim() || ""
  };

  if (!customer.name || !customer.city ||
      !customer.phone || !customer.pharmacy) {
    showToast("Ҳамаи маълумоти муштариро пур кунед.");
    return;
  }

  $("resultName").textContent = customer.name;
  $("resultCity").textContent = customer.city;
  $("resultPhone").textContent = customer.phone;
  $("resultPharmacy").textContent = customer.pharmacy;

  const list = $("summaryProducts");
  list.innerHTML = "";

  items.forEach(product => {
    const row = document.createElement("div");
    row.className = "summary-product";

    const name = document.createElement("span");
    name.textContent = `${product.name} × ${product.quantity}`;

    const price = document.createElement("strong");
    price.textContent = money(product.price * product.quantity);

    row.append(name, price);
    list.appendChild(row);
  });

  $("resultCount").textContent = totalQuantity();
  $("resultTotal").textContent = money(totalAmount());

  $("summaryModal").classList.remove("hidden");
}

function closeSummary() {
  $("summaryModal")?.classList.add("hidden");
}

function makeReportText() {
  const customer = {
    name: $("customerName")?.value || "",
    city: $("city")?.value || "",
    phone: $("phone")?.value || "",
    pharmacy: $("pharmacy")?.value || ""
  };

  return [
    "BELINDA PHARMA",
    "ЗАЯВКА АПТЕКА",
    "-------------------------",
    `Аптека: ${customer.pharmacy}`,
    `ФИО: ${customer.name}`,
    `Город: ${customer.city}`,
    `Телефон: ${customer.phone}`,
    "-------------------------",
    ...selectedProducts().map((product, index) =>
      `${index + 1}. ${product.name} | ${product.quantity} шт. | ${money(product.price * product.quantity)} | Срок: ${product.expiry}`
    ),
    "-------------------------",
    `Количество: ${totalQuantity()}`,
    `Итого: ${money(totalAmount())}`
  ].join("\n");
}

async function copySummary() {
  try {
    await navigator.clipboard.writeText(makeReportText());
    showToast("Заявка нусхабардорӣ шуд.");
  } catch {
    showToast("Нусхабардорӣ иҷро нашуд.");
  }
}

async function sendOrder() {
  if (isSending) return;

  const telegram = getTelegram();

  if (!telegram?.initData) {
    showToast("Барномаро аз дохили Telegram кушоед.");
    return;
  }

  const customer = {
    name: $("customerName")?.value.trim() || "",
    city: $("city")?.value.trim() || "",
    phone: $("phone")?.value.trim() || "",
    pharmacy: $("pharmacy")?.value.trim() || ""
  };

  if (!customer.name || !customer.city ||
      !customer.phone || !customer.pharmacy) {
    showToast("Ҳамаи маълумоти муштариро пур кунед.");
    return;
  }

  const items = selectedProducts().map(product => ({
    name: product.name,
    mnn: product.mnn,
    expiry: product.expiry,
    price: product.price,
    quantity: product.quantity
  }));

  if (!items.length) {
    showToast("Аввал дору интихоб кунед.");
    return;
  }

  isSending = true;

  const button = $("sendOrder");
  const originalText = button.textContent;

  button.disabled = true;
  button.textContent = "⏳ Отправка...";

  try {
    const response = await fetch("/api/order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Telegram-Init-Data": telegram.initData
      },
      body: JSON.stringify({ customer, items })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Ошибка отправки заявки.");
    }

    products.forEach(product => {
      product.quantity = 0;
    });

    renderProducts();
    closeSummary();

    showToast(`✅ Заявка №${result.orderNumber} отправлена!`);

    telegram.HapticFeedback?.notificationOccurred("success");

  } catch (error) {
    console.error("Order error:", error);
    showToast(error.message || "Ошибка отправки заявки.");
    telegram.HapticFeedback?.notificationOccurred("error");

  } finally {
    isSending = false;
    button.disabled = false;
    button.textContent = originalText;
  }
}

function initializeEvents() {
  $("search")?.addEventListener("input", renderProducts);

  $("openSummary")?.addEventListener("click", openSummary);
  $("closeSummary")?.addEventListener("click", closeSummary);
  $("copySummary")?.addEventListener("click", copySummary);
  $("sendOrder")?.addEventListener("click", sendOrder);

  $("closeApp")?.addEventListener("click", () => {
    const telegram = getTelegram();
    if (telegram) telegram.close();
    else closeSummary();
  });

  $("summaryModal")?.addEventListener("click", event => {
    if (event.target.id === "summaryModal") {
      closeSummary();
    }
  });

  $("customerList")?.addEventListener("change", event => {
    const option = event.target.selectedOptions?.[0];

    if (option?.value && $("customerName")) {
      $("customerName").value = option.value;
    }
  });
}

function startApplication() {
  initializeTelegram();
  initializeEvents();
  renderProducts();

  console.log(
    `BELINDA PHARMA: ${products.length} дору бор карда шуд.`
  );
}

document.addEventListener("DOMContentLoaded", startApplication);
