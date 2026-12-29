
const telegram = window.Telegram?.WebApp;

if (telegram) {
  telegram.ready();
  telegram.expand();
}

const groups = [
  "Все группы",
  "Альфа",
  "Без группы",
  "Бета",
  "Гамма",
  "Дельта",
  "Кардио",
  "Линда",
  "Линда-ОТС",
  "Нейро",
  "Нейро/Кардио",
  "OTC",
  "СуперАкция",
  "Эндо"
];

// Маҳсулоти намоишӣ.
// Номҳо ва нархҳоро баъд бо каталоги воқеӣ иваз мекунем.
const products = [
  { id: 1, name: "Демонстрационный товар 01", group: "СуперАкция", price: 35, quantity: 0 },
  { id: 2, name: "Демонстрационный товар 02", group: "СуперАкция", price: 150, quantity: 0 },
  { id: 3, name: "Демонстрационный товар 03", group: "СуперАкция", price: 34, quantity: 0 },
  { id: 4, name: "Демонстрационный товар 04", group: "СуперАкция", price: 65, quantity: 0 },
  {
    id: 5,
    name: "Демонстрационный товар 05",
    group: "СуперАкция",
    price: 58,
    quantity: 0,
    batches: [
      { date: "01.10.2027", count: 1 },
      { date: "01.02.2028", count: 24 },
      { date: "01.07.2028", count: 429 },
      { date: "01.10.2028", count: 1257 },
      { date: "01.02.2029", count: 2951 }
    ]
  },
  { id: 6, name: "Демонстрационный товар 06", group: "Альфа", price: 42, quantity: 0 },
  { id: 7, name: "Демонстрационный товар 07", group: "Бета", price: 25, quantity: 0 },
  { id: 8, name: "Демонстрационный товар 08", group: "Гамма", price: 70, quantity: 0 },
  { id: 9, name: "Демонстрационный товар 09", group: "Дельта", price: 45, quantity: 0 },
  { id: 10, name: "Демонстрационный товар 10", group: "Кардио", price: 30, quantity: 0 },
  { id: 11, name: "Демонстрационный товар 11", group: "Линда", price: 80, quantity: 0 },
  { id: 12, name: "Демонстрационный товар 12", group: "Линда-ОТС", price: 55, quantity: 0 },
  { id: 13, name: "Демонстрационный товар 13", group: "Нейро", price: 95, quantity: 0 },
  { id: 14, name: "Демонстрационный товар 14", group: "OTC", price: 20, quantity: 0 },
  { id: 15, name: "Демонстрационный товар 15", group: "Эндо", price: 60, quantity: 0 },
  { id: 16, name: "Демонстрационный товар 16", group: "Без группы", price: 15, quantity: 0 }
];

let activeGroup = "Все группы";

const $ = id => document.getElementById(id);

const money = number =>
  Number(number).toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

function selectedProducts() {
  return products.filter(product => product.quantity > 0);
}

function totalAmount() {
  return selectedProducts().reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );
}

function totalQuantity() {
  return selectedProducts().reduce(
    (sum, product) => sum + product.quantity,
    0
  );
}

function renderGroups() {
  $("groups").innerHTML = "";

  groups.forEach(group => {
    const button = document.createElement("button");

    button.type = "button";
    button.className =
      "group-button" + (group === activeGroup ? " active" : "");

    button.textContent = group;

    button.addEventListener("click", () => {
      activeGroup = group;
      $("activeGroupName").textContent = group;
      renderGroups();
      renderProducts();
    });

    $("groups").appendChild(button);
  });
}

function createBatchArea(product) {
  if (!product.batches) return null;

  const area = document.createElement("div");
  area.className = "batch-area";

  product.batches.forEach(batch => {
    const item = document.createElement("div");
    item.className = "batch-item";

    const date = document.createElement("strong");
    date.textContent = batch.date;

    const count = document.createElement("span");
    count.textContent = `${batch.count} шт.`;

    item.append(date, count);
    area.appendChild(item);
  });

  return area;
}

function renderProducts() {
  const query = $("search").value.trim().toLowerCase();

  const visible = products.filter(product => {
    const matchesGroup =
      activeGroup === "Все группы" ||
      product.group === activeGroup;

    const matchesSearch =
      product.name.toLowerCase().includes(query);

    return matchesGroup && matchesSearch;
  });

  $("products").innerHTML = "";
  $("productCount").textContent = `${visible.length} товаров`;

  if (!visible.length) {
    $("products").textContent = "Товары не найдены.";
    return;
  }

  visible.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const main = document.createElement("div");
    main.className = "product-main";

    const information = document.createElement("div");

    const name = document.createElement("div");
    name.className = "product-name";
    name.textContent = product.name;

    const meta = document.createElement("div");
    meta.className = "product-meta";

    const group = document.createElement("span");
    group.className = "product-group";
    group.textContent = product.group.toUpperCase();

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = `₸ ${money(product.price)}`;

    meta.append(group, price);
    information.append(name, meta);

    const counter = document.createElement("div");
    counter.className = "counter";

    const minus = document.createElement("button");
    minus.className = "minus";
    minus.type = "button";
    minus.textContent = "−";

    const number = document.createElement("strong");
    number.textContent = product.quantity;

    const plus = document.createElement("button");
    plus.className = "plus";
    plus.type = "button";
    plus.textContent = "+";

    minus.addEventListener("click", () => {
      product.quantity = Math.max(0, product.quantity - 1);
      renderProducts();
      updateFooter();
    });

    plus.addEventListener("click", () => {
      product.quantity++;
      renderProducts();
      updateFooter();
    });

    counter.append(minus, number, plus);
    main.append(information, counter);
    card.appendChild(main);

    const batchArea = createBatchArea(product);

    if (batchArea) card.appendChild(batchArea);

    $("products").appendChild(card);
  });
}

function updateFooter() {
  $("footerCount").textContent = totalQuantity();
  $("footerTotal").textContent =
    `${money(totalAmount())} сомони`;
}

function openSummary() {
  const selected = selectedProducts();

  if (!selected.length) {
    showToast("Сначала выберите товар.");
    return;
  }

  $("resultName").textContent =
    $("customerName").value.trim() || "Не указан";

  $("resultCity").textContent =
    $("city").value.trim() || "Не указана";

  $("resultPhone").textContent =
    $("phone").value.trim() || "Не указан";

  $("resultPharmacy").textContent =
    $("pharmacy").value.trim() || "Не указана";

  $("resultGroup").textContent =
    [...new Set(selected.map(p => p.group))].join(", ");

  $("summaryProducts").innerHTML = "";

  selected.forEach(product => {
    const row = document.createElement("div");
    row.className = "summary-product";

    const name = document.createElement("span");
    name.textContent =
      `${product.name} — ${product.quantity} шт.`;

    const subtotal = document.createElement("strong");
    subtotal.textContent =
      `${money(product.price * product.quantity)} сомони`;

    row.append(name, subtotal);
    $("summaryProducts").appendChild(row);
  });

  $("resultCount").textContent = totalQuantity();
  $("resultTotal").textContent = money(totalAmount());

  $("summaryModal").classList.remove("hidden");
}

function closeSummary() {
  $("summaryModal").classList.add("hidden");
}

function showToast(message) {
  const toast = $("toast");

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function makeReportText() {
  const selected = selectedProducts();

  return [
    "BELINDA PHARMA — ОТЧЁТ",
    "",
    `Представитель: ${$("customerName").value}`,
    `Город: ${$("city").value}`,
    `Телефон: ${$("phone").value}`,
    `Аптека: ${$("pharmacy").value}`,
    "",
    "ВЫБРАННЫЕ ПРЕПАРАТЫ:",
    ...selected.map((p, i) =>
      `${i + 1}. ${p.name} | ${p.group} | ${p.quantity} шт. | ${money(p.price)} | ${money(p.price * p.quantity)} сомони`
    ),
    "",
    `Количество: ${totalQuantity()}`,
    `ИТОГО: ${money(totalAmount())} сомони`
  ].join("\n");
}

async function sendOrder() {
  const button = $("sendOrder");

  if (!selectedProducts().length) {
    showToast("Сначала выберите товары.");
    return;
  }

  const customer = {
    name: $("customerName").value.trim(),
    city: $("city").value.trim(),
    phone: $("phone").value.trim(),
    pharmacy: $("pharmacy").value.trim(),
    group: [...new Set(
      selectedProducts().map(p => p.group)
    )].join(", ")
  };

  for (const [key, value] of Object.entries(customer)) {
    if (!value) {
      showToast("Заполните все поля заказчика.");
      return;
    }
  }

  if (!telegram || !telegram.initData) {
    showToast("Откройте приложение через Telegram.");
    return;
  }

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
        items: selectedProducts().map(p => ({
          name: p.name,
          group: p.group,
          price: p.price,
          quantity: p.quantity
        }))
      })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Ошибка отправки.");
    }

    showToast(`Заявка ${result.orderNumber} отправлена!`);

    button.textContent = "✓ Заявка отправлена";

    if (telegram) {
      telegram.HapticFeedback?.notificationOccurred("success");
    }

    setTimeout(() => {
      closeSummary();
    }, 1800);

  } catch (error) {
    console.error(error);
    showToast(error.message || "Ошибка отправки заявки.");
    button.disabled = false;
    button.textContent = "📤 Отправить заявку";
  }
}

$("customerList").addEventListener("change", event => {
  if (event.target.value) {
    $("customerName").value = event.target.value;
  }
});

$("search").addEventListener("input", renderProducts);

$("openSummary").addEventListener("click", openSummary);

$("closeSummary").addEventListener("click", closeSummary);
$("closeApp").addEventListener("click", closeSummary);

$("sendOrder").addEventListener("click", sendOrder);

$("copySummary").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(makeReportText());
    showToast("Текст отчёта скопирован!");
  } catch {
    showToast("Не удалось скопировать текст.");
  }
});

$("summaryModal").addEventListener("click", event => {
  if (event.target === $("summaryModal")) closeSummary();
});

$("settingsButton").addEventListener("click", () => {
  showToast("Настройки BELINDA PHARMA");
});

renderGroups();
renderProducts();
updateFooter();
