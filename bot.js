
"use strict";

require("dotenv").config();

const express = require("express");
const { Bot, InlineKeyboard } = require("grammy");
const path = require("path");
const crypto = require("crypto");

const BOT_TOKEN = process.env.BOT_TOKEN;
const WEB_APP_URL = process.env.WEB_APP_URL;
const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID;
const GROUP_CHAT_ID = process.env.GROUP_CHAT_ID;
const PORT = Number(process.env.PORT) || 3000;

if (!BOT_TOKEN || !ADMIN_CHAT_ID || !GROUP_CHAT_ID || !WEB_APP_URL) {
  throw new Error(
    "BOT_TOKEN, ADMIN_CHAT_ID, GROUP_CHAT_ID ва WEB_APP_URL бояд танзим шаванд."
  );
}

const bot = new Bot(BOT_TOKEN);
const app = express();

app.use(express.json({ limit: "100kb" }));
app.use(express.static(path.join(__dirname, "webapp")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "webapp", "index.html"));
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    app: "BELINDA PHARMA"
  });
});

// =========================================
// TELEGRAM MINI APP AUTHENTICATION
// =========================================

function verifyTelegram(initData) {
  if (!initData) return null;

  try {
    const params = new URLSearchParams(initData);
    const hash = params.get("hash");

    if (!hash) return null;

    params.delete("hash");

    const dataCheckString = [...params.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => `${key}=${value}`)
      .join("\n");

    const secret = crypto
      .createHmac("sha256", "WebAppData")
      .update(BOT_TOKEN)
      .digest();

    const calculatedHash = crypto
      .createHmac("sha256", secret)
      .update(dataCheckString)
      .digest("hex");

    const received = Buffer.from(hash, "hex");
    const calculated = Buffer.from(calculatedHash, "hex");

    if (
      received.length !== calculated.length ||
      !crypto.timingSafeEqual(received, calculated)
    ) {
      return null;
    }

    const authDate = Number(params.get("auth_date"));
    const now = Date.now() / 1000;

    if (
      !authDate ||
      now - authDate > 3600 ||
      authDate > now + 60
    ) {
      return null;
    }

    const user = JSON.parse(params.get("user") || "{}");

    return user.id ? user : null;

  } catch (error) {
    console.error("Telegram verification error:", error);
    return null;
  }
}

// =========================================
// HELPERS
// =========================================

function money(value) {
  return Number(value || 0).toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function cleanText(value, maxLength = 150) {
  return String(value || "").trim().slice(0, maxLength);
}

// =========================================
// RECEIVE PHARMACY ORDER
// =========================================

app.post("/api/order", async (req, res) => {
  try {
    const initData = req.get("X-Telegram-Init-Data");
    const user = verifyTelegram(initData);

    if (!user) {
      return res.status(401).json({
        success: false,
        message:
          "Откройте Mini App через кнопку бота BELINDA PHARMA."
      });
    }

    const { customer, items } = req.body || {};

    if (
      !customer ||
      !Array.isArray(items) ||
      items.length === 0 ||
      items.length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Данные заявки заполнены неправильно."
      });
    }

    // Дар ин версия гурӯҳ талаб карда намешавад.
    const customerFields = ["name", "city", "phone", "pharmacy"];

    const safeCustomer = {};

    for (const field of customerFields) {
      const value = cleanText(customer[field]);

      if (!value) {
        return res.status(400).json({
          success: false,
          message: "Заполните все поля заказчика."
        });
      }

      safeCustomer[field] = value;
    }

    // Санҷиши маҳсулот
    const safeItems = items.map(item => {
      const name = cleanText(item.name);
      const mnn = cleanText(item.mnn, 300);
      const expiry = cleanText(item.expiry, 50);
      const price = Number(item.price);
      const quantity = Number(item.quantity);

      if (
        !name ||
        !Number.isFinite(price) ||
        price < 0 ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 100000
      ) {
        throw new Error("Некорректные данные товара.");
      }

      return {
        name,
        mnn,
        expiry,
        price,
        quantity
      };
    });

    const total = safeItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const totalQuantity = safeItems.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    const orderNumber =
      "BL-" + Date.now();

    // Рӯйхати доруҳо
    const productLines = safeItems.map((item, index) => [
      `${index + 1}. ${item.name}`,
      `   МНН: ${item.mnn || "Не указано"}`,
      `   Срок годности: ${item.expiry || "Не указан"}`,
      `   Количество: ${item.quantity} шт.`,
      `   Цена: ${money(item.price)} сомони`,
      `   Сумма: ${money(item.price * item.quantity)} сомони`
    ].join("\n"));

    // Матни пурраи заявка
    const message = [
      "🔔 НОВАЯ ЗАЯВКА — BELINDA PHARMA",
      "",
      `🔢 Номер заявки: ${orderNumber}`,
      "",
      "👤 ИНФОРМАЦИЯ О ЗАКАЗЧИКЕ",
      `Представитель: ${safeCustomer.name}`,
      `Город / Район: ${safeCustomer.city}`,
      `Телефон: ${safeCustomer.phone}`,
      `Аптека / Объект: ${safeCustomer.pharmacy}`,
      "",
      "💊 ВЫБРАННЫЕ ПРЕПАРАТЫ",
      "",
      ...productLines,
      "",
      "━━━━━━━━━━━━━━━━━━",
      `📦 Всего товаров: ${safeItems.length}`,
      `🔢 Общее количество: ${totalQuantity}`,
      `💰 ИТОГО: ${money(total)} сомони`,
      "━━━━━━━━━━━━━━━━━━",
      "",
      `Telegram ID: ${user.id}`,
      `Дата: ${new Date().toLocaleString("ru-RU", {
        timeZone: "Asia/Dushanbe"
      })}`
    ].join("\n");

    // Фиристодан ба админ ва гурӯҳи BELINDA
    const destinations = [
      ...new Set([ADMIN_CHAT_ID, GROUP_CHAT_ID])
    ];

    const results = await Promise.allSettled(
      destinations.map(chatId =>
        bot.api.sendMessage(chatId, message)
      )
    );

    const failed = results.filter(
      result => result.status === "rejected"
    );

    if (failed.length > 0) {
      failed.forEach(result => {
        console.error("Telegram delivery error:", result.reason);
      });

      return res.status(502).json({
        success: false,
        message:
          "Не удалось отправить заявку. Проверьте настройки Telegram-группы и бота."
      });
    }

    console.log(`Заявка ${orderNumber} успешно отправлена.`);

    return res.json({
      success: true,
      orderNumber,
      message: "Заявка успешно отправлена в BELINDA PHARMA."
    });

  } catch (error) {
    console.error("Order error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Ошибка сервера."
    });
  }
});

// =========================================
// TELEGRAM BOT
// =========================================

bot.command("start", async ctx => {
  const keyboard = new InlineKeyboard()
    .webApp("🛒 Заявка аптеки", WEB_APP_URL);

  await ctx.reply(
    "Добро пожаловать в BELINDA PHARMA!\n\nНажмите кнопку ниже, чтобы открыть каталог препаратов и оформить заявку.",
    {
      reply_markup: keyboard
    }
  );
});

bot.command("chatid", async ctx => {
  await ctx.reply(`Chat ID: ${ctx.chat.id}`);
});

bot.command("help", async ctx => {
  await ctx.reply(
    "BELINDA PHARMA\n/start — Открыть приложение\n/chatid — Получить ID чата"
  );
});

bot.catch(error => {
  console.error("Telegram bot error:", error);
});

// =========================================
// START SERVER AND BOT
// =========================================

async function start() {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BELINDA PHARMA running on port ${PORT}`);
  });

  await bot.start();
}

start().catch(error => {
  console.error("Startup error:", error);
  process.exit(1);
});
