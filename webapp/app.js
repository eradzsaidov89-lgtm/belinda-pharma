
const $ = (id) => document.getElementById(id);

let isSending = false;
let toastTimer = null;
let activeProducts = [];

// Каталоги доруҳо: ном | нарх | муҳлати истифода
const rawProducts = `
Авторекс А тб №30|52.00|01.11.2027
Айдип гл/уш капли 10мл|36.00|01.06.2028
Албаленс жев тб 400мг №3|23.00|01.08.2028
Алгоренс р-р для инф 1г 100мл|35.00|01.08.2027
Амбаксин фл 1,5г №1|31.00|01.04.2028
Амлизект тб 10мг/20мг №30|120.00|01.02.2029
Амлизект тб 5мг/10мг №30|95.00|01.10.2027
Амлизект тб 5мг/5мг №30|74.00|01.09.2028
Амокварт 500мг №1 фл|20.00|01.01.2028
Амокварт сусп 125мг/5мл 100мл|25.00|01.01.2028
Амокварт сусп 250мг/5мл 100мл|30.00|01.06.2027
Асномит сусп 200мл|42.00|01.10.2027
Ацемагнил тб 150мг/30,39 №100|58.00|01.02.2028
Ацемагнил тб 75мг/15,2мг №100|52.00|01.10.2027
Ашвабуст капс №120|205.00|01.04.2027
Белазидим 1гр|35.00|01.10.2028
Беламицин тб 3млн МЕ №10|85.00|01.12.2027
Беландж тб 2,5мг №30|35.00|01.12.2026
Беландж тб 5мг №30|45.00|01.01.2028
Белацеф фл 1гр №1|23.00|01.10.2027
Белацеф фл 1гр №10|200.00|01.05.2028
Белибакт фл 1,5г №1|36.50|01.08.2028
Белкарнитин Q10 тб 100мг/10мг №30|155.00|01.05.2027
Белкарнитин амп 1г/5мл №5|125.00|01.03.2030
Белкарнитин питьевой 1г 10мл №10|125.00|01.01.2028
Белкарнитин плюс питьевой 2г/0,2г/10мл №10|165.00|01.10.2027
Белнефрокс тб №60|100.00|01.05.2027
Биомексин амп 5% 5мл №5|135.00|01.06.2029
Вилгалин Мет тб 50мг/850мг №30|145.00|01.12.2026
Виплактин Амино орал капли 10мл №10|105.00|01.07.2027
Виплактин бейби саше №10|55.00|01.12.2027
Виплактин капс №20|55.00|01.08.2027
ВиТериа саше для женщин №30|495.00|01.12.2028
ВиТериа саше для мужчин №30|495.00|01.12.2028
Гварденс тб 1мг №30|48.00|01.09.2027
Гварденс тб 2мг №30|60.00|01.01.2028
Гварденс тб 3мг №30|73.00|01.09.2027
Гварденс тб 4мг №30|85.00|01.09.2027
Гексабел спрей 40мл|60.00|01.11.2027
Гелоцер MR тб 60мг №30|82.00|01.01.2028
Гинотизон св ваг №7|120.00|01.12.2027
Грицен уш.капли 10мл|43.00|01.11.2027
Дейстрек тб 20мг №4|58.00|01.11.2028
Деятекс гель 30г|38.00|01.12.2027
Дианейро софтжел капс №30|100.00|01.12.2028
Доксилакт капс 100мг №10|39.00|01.01.2028
Драматек сусп 5мг/20мг 5мл 60мл|44.00|01.09.2028
Драматек тб 10мг №20|47.00|01.06.2028
Дуотрипсин тб №20|117.00|01.06.2028
Ибулайт гель 30г|22.00|01.03.2028
Ибулайт Кидс сусп 100мг/5мл 100мл|27.00|01.11.2028
Ибулайт тб №10х10|90.00|01.11.2028
Изистрим Дуо капс 0,5мг/8мг №20|130.00|01.07.2028
Изистрим св рек №10|115.00|01.03.2028
Иммубелс капли 50мл|58.00|01.04.2028
Йодовин тб 100мкг №100|38.00|01.11.2027
Йодовин тб 200мкг №100|48.00|01.08.2028
Карниактив капс №120|300.00|01.06.2027
Категор амп 30мг/мл 1мл №10|50.00|01.05.2029
Ко-Авторекс тб 4мг/1,25мг/5мг №30|75.00|01.01.2027
Ко-Авторекс тб 8мг/2,5мг/10мг №30|105.00|01.01.2027
Ко-Авторекс тб 8мг/2,5мг/5мг №30|100.00|01.01.2027
Ко-Багровен тб 10мг/12,5мг №20|55.00|01.07.2028
Ко-Багровен тб 20мг/12,5мг №20|60.00|01.11.2027
Комневрол амп 3мл №5|50.00|01.03.2028
Кредавейт мазь 30г|46.00|01.02.2027
Ламбротин пастилки 5мг/5мг №200|200.00|01.02.2029
Ламбротин Плюс сироп 100мл|40.00|01.11.2027
Ламбротин сироп 15мг/2,5мг 100мл|38.00|01.03.2028
Ламбротин сироп 30мг/5мг 100мл|41.00|01.07.2028
Ламбротин тб 30мг/5мг №20|38.00|01.03.2028
Линдавит Вижн капс №30|95.00|01.06.2027
Линдавит Д3 капли 15000МЕ/мл 10мл|25.00|01.12.2027
Линдавит Д3 капс 60000МЕ №8|70.00|01.09.2027
Линдавит для Женщин тб №30|70.00|01.01.2028
Линдавит для Мужчин капс №30|66.00|01.09.2027
Линдавит Е 400мг софтжел капс №30|55.00|01.04.2028
Линдавит Железо капс №30|45.00|01.12.2027
Линдавит Железо сироп 150мл|44.00|01.02.2028
Линдавит кальциум тб шип №20|90.00|01.02.2028
Линдавит кардио шип.тб №20|130.00|01.09.2027
Линдавит Омега 3 софтжел капс №30|90.00|01.12.2027
Линдавит Остео капли 20мл|120.00|01.09.2027
Линдавит остео капс №60|150.00|01.10.2028
Линдавит плюс тб №30|125.00|01.06.2028
Линдавит Прегна тб №30|60.00|01.01.2028
Линдавит Пренатал капс №30|80.00|01.04.2028
Линдавит С тб шип 1000мг №20|44.00|01.01.2028
Линдавит С тб шип 500мг №20|30.50|01.01.2028
Линдавит селен тб 200мкг/60мг №30|95.00|01.03.2029
Линдавит сироп 150мл|47.00|01.07.2027
Линдавит Цинк капли 20мг/мл 15мл|75.00|01.03.2028
Линдакалц актив тб №30|49.00|01.01.2028
Линдакалц сироп 150мл|37.00|01.03.2028
Линдацинк тб 20мг №25|65.00|01.02.2028
Линдесан амп 300000МЕ/1мл №1|60.00|01.01.2028
Магнивит B6 стик 15мл №10|100.00|01.02.2028
Мемибел-Л св ваг 750мг/200мг/100мг №7|100.00|01.07.2028
Меридон сусп 60мл|23.00|01.11.2028
Меридон тб 400мг/100мг №10|21.00|01.03.2028
Меритро сусп 125мг/5мл 60мл|36.00|01.06.2028
Меритро сусп 250мг/5мл 60мл|60.00|01.10.2027
Метфиалк тб 1000мг №30|48.00|01.03.2028
Метфиалк тб 500мг №30|38.00|01.02.2028
Метфиалк тб 850мг №30|43.00|01.02.2028
Миконет сусп 100000ЕД/мл 30мл|36.00|01.09.2028
Монтелиз сусп 4мг+2,5мг/5мл 60мл|55.00|01.10.2027
Монтелиз тб 10мг/5мг №20|77.00|01.08.2028
Найтвитал капс №30|130.00|01.09.2027
Нейродакс амп 15мг/мл 1мл №10|260.00|01.08.2028
Нейродакс амп 5мг/мл 1мл №10|155.00|01.08.2028
Нейродакс тб 20мг №50|170.00|01.07.2028
Новоспаз тб 500мг №10|15.00|01.03.2028
Нормджигар сироп 90мл|35.00|01.08.2028
Панолект пор 40мг №1 фл|42.00|01.08.2027
Пиногал тб 75мг №30|85.00|01.06.2028
Прикладер крем 20г|52.00|01.03.2028
Ривалект амп 75мг 3мл №5|35.00|01.01.2028
Ривалект гель 1% 50г туба|42.00|01.06.2027
Риглодем тб 10мг №30|85.00|01.04.2029
Риглодем тб 20мг №30|95.00|01.06.2028
Родилоза сироп 150мл|70.00|01.11.2027
Седалайт бейби капли 30мл|48.00|01.08.2028
Седалайт тб №40|48.00|01.03.2028
Сепард тб 25мг №20|24.00|01.02.2027
Стофексим сусп 100мг/5мл 50мл|50.00|01.12.2027
Стофексим сусп 50мг/5мл 30мл|28.00|01.06.2028
Стофексим тб 200мг №12|55.00|01.01.2028
Стофексим тб 400мг №12|90.00|01.11.2028
Тавестин амп 1мг/мл 2мл №5|82.00|01.07.2028
Тавестин тб 1мг №20|45.00|01.08.2028
Тадес сусп 2,5мг/5мг 100мл|48.00|01.07.2028
Тадес тб 5мг №10|46.00|01.07.2027
Тадрета тб 10мг №20|60.00|01.01.2028
Тадрета тб 5мг №20|50.00|01.01.2028
Тваксипим 1г фл|61.00|01.02.2028
Тестобуст Актив капс №120|435.00|01.06.2027
Тиобел р-р 600мг/50мл №1|54.00|01.09.2028
Торизонт инфуз фл 250мл №1|52.00|01.09.2028
Траволайф леденци №12 Мед+Лимон|14.00|01.01.2028
Траволайф мазь 20г|23.50|01.06.2027
Траволайф сироп 100мл|23.00|01.11.2027
Тривейт мазь 15г|23.00|01.03.2028
Фарфолекс р-р 200мг 100мл|29.00|01.05.2028
Фебутен пор саше 100мг №10|56.00|01.10.2028
Фебутен тб 250мг №20|158.00|01.10.2028
Фиатфон тб 20мг №30|26.00|01.02.2029
Флекси Буст Актив саше 11,8г №30|800.00|01.07.2027
Флекси В12 амп 3мл №5|175.00|01.10.2028
Церебрал Mg+B6 р-р д/п/внутрь стиков 15мл №10|100.00|01.11.2028
Церебрал Беби капли орал 20мл|90.00|01.03.2028
Церебрал Голд 50+ капс №30|220.00|01.09.2027
Церебрал Кидс капли орал 20мл|100.00|01.02.2028
Церебрал Ког капс №30|200.00|01.06.2028
Церебрал пит. фл №20|380.00|01.03.2027
Церебрал Цирон стик 45мг/50мг №10|115.00|01.07.2029
Ципробел сусп 125мг/5мл 60мл|35.00|01.10.2028
Эзолект пор 40мг №1|45.00|01.10.2027
Эзолект тб 20мг №20|65.00|01.02.2028
Эзолект тб 40мг №20|80.00|01.09.2028
Эксталонг спрей 100мг/1мл 20мл|39.00|01.01.2027
Эктивейн софтжел капс 500мг №30|80.00|01.06.2028
Эмглизин тб 25мг №14|135.00|01.04.2028
Энокт амп 4000МЕ №1|82.00|01.10.2027
Энокт амп 6000МЕ №1|100.00|01.03.2027
Эспактив капс 80мг/250мг №20|33.00|01.06.2028
Эспактив Кидс 40мг/5мл сироп 100мл|43.00|01.07.2027
Эсфаж амп 5мл №5|120.00|01.12.2027
Эсфаж софтжел капс 300мг №30|85.00|01.09.2028
`;

const products = rawProducts.trim().split("\n").map((line, index) => {
  const [name, price, expiry] = line.split("|");
  return {
    id: index + 1,
    name: name.trim(),
    mnn: "Не указано",
    price: Number(price),
    expiry: expiry.trim(),
    quantity: 0
  };
});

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
  }, 2500);
}

function renderProducts() {
  const container = $("products");
  if (!container) return;

  const search = ($("search")?.value || "").toLowerCase().trim();

  activeProducts = products.filter(product =>
    product.name.toLowerCase().includes(search)
  );

  container.innerHTML = "";

  if (activeProducts.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        Дору ёфт нашуд.
      </div>
    `;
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
          <span class="quantity">${product.quantity}</span>
          <button class="plus" type="button">+</button>
        </div>
      </div>
    `;

    card.querySelector(".product-name").textContent = product.name;
    card.querySelector(".product-expiry").textContent =
      "Срок: " + product.expiry;
    card.querySelector(".product-price").textContent =
      money(product.price);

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
  const count = totalQuantity();
  const total = totalAmount();

  if ($("footerCount")) $("footerCount").textContent = count;
  if ($("footerTotal")) $("footerTotal").textContent = money(total);
  if ($("productCount")) $("productCount").textContent = products.length;
}

function openSummary() {
  const items = selectedProducts();

  if (!items.length) {
    showToast("Аввал дору интихоб кунед.");
    return;
  }

  if ($("resultName")) {
    $("resultName").textContent = $("customerName")?.value || "";
  }
  if ($("resultCity")) {
    $("resultCity").textContent = $("city")?.value || "";
  }
  if ($("resultPhone")) {
    $("resultPhone").textContent = $("phone")?.value || "";
  }
  if ($("resultPharmacy")) {
    $("resultPharmacy").textContent = $("pharmacy")?.value || "";
  }

  const list = $("summaryProducts");
  if (list) {
    list.innerHTML = "";

    items.forEach(product => {
      const row = document.createElement("div");
      row.className = "summary-product";

      const name = document.createElement("span");
      name.textContent =
        `${product.name} × ${product.quantity}`;

      const price = document.createElement("strong");
      price.textContent =
        money(product.price * product.quantity);

      row.append(name, price);
      list.appendChild(row);
    });
  }

  if ($("resultCount")) {
    $("resultCount").textContent = totalQuantity();
  }

  if ($("resultTotal")) {
    $("resultTotal").textContent = money(totalAmount());
  }

  $("summaryModal")?.classList.remove("hidden");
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

  const lines = [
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
  ];

  return lines.join("\n");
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
    showToast("Ягон дору интихоб нашудааст.");
    return;
  }

  isSending = true;

  const button = $("sendOrder");
  if (button) {
    button.disabled = true;
    button.textContent = "Фиристода мешавад...";
  }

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
      throw new Error(result.message || "Фиристодани фармоиш ноком шуд.");
    }

    showToast(
      `Фармоиш №${result.orderNumber} фиристода шуд!`
    );

    products.forEach(product => product.quantity = 0);
    renderProducts();
    closeSummary();

    telegram.HapticFeedback?.notificationOccurred("success");

  } catch (error) {
    console.error("Order error:", error);
    showToast(error.message || "Хатогӣ ҳангоми фиристодани фармоиш.");
  } finally {
    isSending = false;

    if (button) {
      button.disabled = false;
      button.textContent = "Фиристодани фармоиш";
    }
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

    if (telegram) {
      telegram.close();
    } else {
      closeSummary();
    }
  });

  $("summaryModal")?.addEventListener("click", event => {
    if (event.target.id === "summaryModal") {
      closeSummary();
    }
  });

  $("customerList")?.addEventListener("change", event => {
    const option = event.target.selectedOptions?.[0];

    if (option?.value) {
      if ($("customerName")) {
        $("customerName").value = option.value;
      }
    }
  });
}

function startApplication() {
  initializeTelegram();
  initializeEvents();

  if ($("productCount")) {
    $("productCount").textContent = products.length;
  }

  renderProducts();

  console.log(
    `BELINDA PHARMA: ${products.length} дору бор карда шуд.`
  );
}

document.addEventListener("DOMContentLoaded", startApplication);
