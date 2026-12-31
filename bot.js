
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

if (!BOT_TOKEN || !WEB_APP_URL || !ADMIN_CHAT_ID || !GROUP_CHAT_ID) {
  throw new Error(
    "BOT_TOKEN, WEB_APP_URL, ADMIN_CHAT_ID ва GROUP_CHAT_ID бояд дар .env танзим шаванд."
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
  if (!initData || typeof initData !== "string") {
    return null;
  }

  try {
    const params = new URLSearchParams(initData);
    const receivedHash = params.get("hash");

    if (!receivedHash || !/^[a-f0-9]{64}$/i.test(receivedHash)) {
      return null;
    }

    params.delete("hash");

    const dataCheckString = [...params.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => `${key}=${value}`)
      .join("\n");

    const secretKey = crypto
      .createHmac("sha256", "WebAppData")
      .update(BOT_TOKEN)
      .digest();

    const calculatedHash = crypto
      .createHmac("sha256", secretKey)
      .update(dataCheckString)
      .digest("hex");

    const receivedBuffer = Buffer.from(receivedHash, "hex");
    const calculatedBuffer = Buffer.from(calculatedHash, "hex");

    if (
      receivedBuffer.length !== calculatedBuffer.length ||
      !crypto.timingSafeEqual(receivedBuffer, calculatedBuffer)
    ) {
      return null;
    }

    const authDate = Number(params.get("auth_date"));
    const now = Math.floor(Date.now() / 1000);

    if (
      !Number.isFinite(authDate) ||
      authDate <= 0 ||
      now - authDate > 3600 ||
      authDate > now + 60
    ) {
      return null;
    }

    const user = JSON.parse(params.get("user") || "{}");

    if (!user.id) {
      return null;
    }

    return user;
  } catch (error) {
    console.error("Telegram verification error:", error);
    return null;
  }
}

// =========================================
// HELPERS
// =========================================

function cleanText(value, maxLength = 150) {
  return String(value ?? "").trim().slice(0, maxLength);
}

function money(value) {
  return Number(value || 0).toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function splitMessage(message, maxLength = 3900) {
  const lines = message.split("\n");
  const chunks = [];
  let current = "";

  for (const line of lines) {
    const next = current ? `${current}\n${line}` : line;

    if (next.length > maxLength && current) {
      chunks.push(current);
      current = line;
    } else {
      current = next;
    }

    if (current.length > maxLength) {
      for (let i = 0; i < current.length; i += maxLength) {
        chunks.push(current.slice(i, i + maxLength));
      }
      current = "";
    }
  }

  if (current) {
    chunks.push(current);
  }

  return chunks;
}

async function sendLongMessage(chatId, message) {
  const chunks = splitMessage(message);

  for (let i = 0; i < chunks.length; i++) {
    const partLabel =
      chunks.length > 1
        ? `\n\n📄 Қисми ${i + 1}/${chunks.length}`
        : "";

    await bot.api.sendMessage(
      chatId,
      chunks[i] + partLabel
    );
  }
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
        message: "Откройте Mini App через кнопку бота BELINDA PHARMA."
      });
    }

    const { customer, items } = req.body || {};

    if (
      !customer ||
      typeof customer !== "object" ||
      !Array.isArray(items) ||
      items.length === 0 ||
      items.length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Данные заявки заполнены неправильно."
      });
    }

    const customerFields = [
      "name",
      "city",
      "phone",
      "pharmacy"
    ];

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

    const safeItems = [];

    for (const item of items) {
      if (!item || typeof item !== "object") {
        return res.status(400).json({
          success: false,
          message: "Некорректные данные товара."
        });
      }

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
        return res.status(400).json({
          success: false,
          message: "Некорректные данные товара."
        });
      }

      safeItems.push({
        name,
        mnn,
        expiry,
        price,
        quantity
      });
    }

    const total = safeItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const totalQuantity = safeItems.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    const orderNumber = "BL-" + Date.now();

    const productLines = safeItems.map((item, index) => [
      `${index + 1}. ${item.name}`,
      `   МНН: ${item.mnn || "Не указано"}`,
      `   Срок годности: ${item.expiry || "Не указан"}`,
      `   Количество: ${item.quantity} шт.`,
      `   Цена: ${money(item.price)} сомони`,
      `   Сумма: ${money(item.price * item.quantity)} сомони`
    ].join("\n"));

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
      `📦 Всего наименований: ${safeItems.length}`,
      `🔢 Общее количество: ${totalQuantity}`,
      `💰 ИТОГО: ${money(total)} сомони`,
      "━━━━━━━━━━━━━━━━━━",
      "",
      `Telegram ID: ${user.id}`,
      `Дата: ${new Date().toLocaleString("ru-RU", {
        timeZone: "Asia/Dushanbe"
      })}`
    ].join("\n");

    const destinations = [
      ...new Set([ADMIN_CHAT_ID, GROUP_CHAT_ID])
    ];

    const results = await Promise.allSettled(
      destinations.map(chatId =>
        sendLongMessage(chatId, message)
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
        message: "Не удалось отправить заявку. Проверьте настройки Telegram."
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
      message: "Ошибка сервера при обработке заявки."
    });
  }
});

// =========================================
// TELEGRAM BOT COMMANDS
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
    "BELINDA PHARMA\n\n" +
    "/start — Открыть приложение\n" +
    "/chatid — Получить ID чата\n" +
    "/help — Помощь"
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
