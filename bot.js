
require("dotenv").config();

const express = require("express");
const { Bot, InlineKeyboard } = require("grammy");
const crypto = require("crypto");

const requiredEnv = ["BOT_TOKEN", "WEB_APP_URL", "GROUP_CHAT_ID"];

for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Missing environment variable: ${key}`);
  }
}

const app = express();
const bot = new Bot(process.env.BOT_TOKEN);

const PORT = process.env.PORT || 3000;
const WEB_APP_URL = process.env.WEB_APP_URL;
const GROUP_CHAT_ID = process.env.GROUP_CHAT_ID;
const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID;

app.use(express.json({ limit: "1mb" }));
app.use(express.static("webapp"));

function verifyTelegramInitData(initData) {
  try {
    if (!initData) return false;

    const params = new URLSearchParams(initData);
    const hash = params.get("hash");

    if (!hash) return false;

    params.delete("hash");

    const authDate = Number(params.get("auth_date"));
    const now = Math.floor(Date.now() / 1000);

    if (!authDate || now - authDate > 3600 || authDate > now + 60) {
      return false;
    }

    const dataCheckString = [...params.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => `${key}=${value}`)
      .join("\n");

    const secretKey = crypto
      .createHmac("sha256", "WebAppData")
      .update(process.env.BOT_TOKEN)
      .digest();

    const calculatedHash = crypto
      .createHmac("sha256", secretKey)
      .update(dataCheckString)
      .digest("hex");

    const received = Buffer.from(hash, "hex");
    const calculated = Buffer.from(calculatedHash, "hex");

    return received.length === calculated.length &&
      crypto.timingSafeEqual(received, calculated);
  } catch (error) {
    console.error("Auth error:", error.message);
    return false;
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function money(value) {
  return Number(value).toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function createOrderMessage(orderNumber, customer, items) {
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const quantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const lines = [
    "🔴 <b>BELINDA PHARMA</b>",
    "📋 <b>НОВАЯ ЗАЯВКА</b>",
    "",
    `Номер: <b>${escapeHtml(orderNumber)}</b>`,
    "",
    "👤 <b>ДАННЫЕ КЛИЕНТА</b>",
    `Аптека: ${escapeHtml(customer.pharmacy)}`,
    `ФИО: ${escapeHtml(customer.name)}`,
    `Город: ${escapeHtml(customer.city)}`,
    `Телефон: ${escapeHtml(customer.phone)}`,
    "",
    "💊 <b>ЗАКАЗАННЫЕ ПРЕПАРАТЫ</b>",
    ""
  ];

  items.forEach((item, index) => {
    lines.push(
      `${index + 1}. <b>${escapeHtml(item.name)}</b>`,
      `Количество: ${item.quantity}`,
      `Цена: ${money(item.price)}`,
      `Срок: ${escapeHtml(item.expiry || "Не указан")}`,
      `Сумма: ${money(item.price * item.quantity)} сомони`,
      ""
    );
  });

  lines.push(
    "━━━━━━━━━━━━━━━━",
    `📦 Всего упаковок: <b>${quantity}</b>`,
    `💰 ИТОГО: <b>${money(total)} сомони</b>`,
    "━━━━━━━━━━━━━━━━",
    "BELINDA PHARMA"
  );

  return lines.join("\n");
}

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    app: "BELINDA PHARMA"
  });
});

app.post("/api/order", async (req, res) => {
  try {
    const initData = req.headers["x-telegram-init-data"];

    if (!verifyTelegramInitData(initData)) {
      return res.status(401).json({
        success: false,
        message: "Авторизация Telegram не прошла проверку."
      });
    }

    const { customer, items } = req.body;

    if (!customer || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Заявка пуста."
      });
    }

    for (const field of ["name", "city", "phone", "pharmacy"]) {
      if (
        typeof customer[field] !== "string" ||
        !customer[field].trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Заполните все данные клиента."
        });
      }
    }

    if (items.length > 200) {
      return res.status(400).json({
        success: false,
        message: "Слишком много позиций."
      });
    }

    for (const item of items) {
      const price = Number(item.price);
      const quantity = Number(item.quantity);

      if (
        typeof item.name !== "string" ||
        !item.name.trim() ||
        !Number.isFinite(price) ||
        price < 0 ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 10000
      ) {
        return res.status(400).json({
          success: false,
          message: "Некорректные данные препарата."
        });
      }
    }

    const orderNumber =
      "BP-" +
      Date.now().toString().slice(-8);

    const message = createOrderMessage(
      orderNumber,
      customer,
      items
    );

    // Аввал ба гурӯҳи Telegram мефиристем.
    await bot.api.sendMessage(GROUP_CHAT_ID, message, {
      parse_mode: "HTML"
    });

    // Агар ADMIN_CHAT_ID бошад, ба администратор низ мефиристем.
    if (ADMIN_CHAT_ID && ADMIN_CHAT_ID !== GROUP_CHAT_ID) {
      try {
        await bot.api.sendMessage(ADMIN_CHAT_ID, message, {
          parse_mode: "HTML"
        });
      } catch (adminError) {
        console.error("Admin notification error:", adminError.message);
      }
    }

    console.log(`Order ${orderNumber} sent to group.`);

    return res.json({
      success: true,
      orderNumber,
      message: "Заявка отправлена."
    });

  } catch (error) {
    console.error("Order sending error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Не удалось отправить заявку в Telegram."
    });
  }
});

bot.command("start", async (ctx) => {
  const keyboard = new InlineKeyboard().webApp(
    "🛒 Открыть BELINDA PHARMA",
    WEB_APP_URL
  );

  await ctx.reply(
    "🔴 BELINDA PHARMA\n\n" +
    "Добро пожаловать!\n" +
    "Нажмите кнопку ниже, чтобы оформить заявку.",
    { reply_markup: keyboard }
  );
});

bot.catch((error) => {
  console.error("Bot error:", error.message);
});

// Сервер аввал портро мекушояд.
app.listen(PORT, "0.0.0.0", () => {
  console.log(`BELINDA PHARMA server started on port ${PORT}`);
});

// Бот дар замина оғоз мешавад.
bot.start({
  onStart: (botInfo) => {
    console.log(`Bot started: @${botInfo.username}`);
  }
}).catch((error) => {
  console.error("Bot startup error:", error);
});
