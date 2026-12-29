
require("dotenv").config();

const express = require("express");
const { Bot } = require("grammy");
const path = require("path");
const crypto = require("crypto");

const BOT_TOKEN = process.env.BOT_TOKEN;
const WEB_APP_URL = process.env.WEB_APP_URL;
const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID;
const PORT = Number(process.env.PORT) || 3000;

if (!BOT_TOKEN || !WEB_APP_URL || !ADMIN_CHAT_ID) {
  throw new Error(
    "BOT_TOKEN, WEB_APP_URL ва ADMIN_CHAT_ID-ро дар .env пур кунед."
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

// Санҷиши маълумоти Telegram Web App
function verifyTelegram(initData) {
  if (!initData) return null;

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

  if (!authDate || Date.now() / 1000 - authDate > 3600) {
    return null;
  }

  try {
    const user = JSON.parse(params.get("user") || "{}");
    return user.id ? user : null;
  } catch {
    return null;
  }
}

// Фиристодани заявка ба маъмур
app.post("/api/order", async (req, res) => {
  try {
    const user = verifyTelegram(
      req.get("X-Telegram-Init-Data")
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Приложение должно быть открыто через Telegram."
      });
    }

    const { customer, items } = req.body;

    if (
      !customer ||
      !Array.isArray(items) ||
      items.length === 0 ||
      items.length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Некорректные данные заявки."
      });
    }

    const fields = ["name", "city", "phone", "pharmacy", "group"];

    for (const field of fields) {
      if (
        typeof customer[field] !== "string" ||
        !customer[field].trim() ||
        customer[field].length > 150
      ) {
        return res.status(400).json({
          success: false,
          message: "Заполните все поля заказчика."
        });
      }
    }

    const safeItems = items.map(item => {
      const price = Number(item.price);
      const quantity = Number(item.quantity);

      if (
        typeof item.name !== "string" ||
        !item.name.trim() ||
        item.name.length > 150 ||
        !Number.isFinite(price) ||
        price < 0 ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 100000
      ) {
        throw new Error("Некорректные данные товара.");
      }

      return {
        name: item.name.trim(),
        group: String(item.group || "Без группы").slice(0, 80),
        price,
        quantity
      };
    });

    const total = safeItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const money = value =>
      Number(value).toLocaleString("ru-RU", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

    const orderNumber = "BL-" + Date.now();

    const productLines = safeItems.map((item, index) => [
      `${index + 1}. ${item.name}`,
      `Группа: ${item.group}`,
      `Количество: ${item.quantity} шт.`,
      `Цена: ${money(item.price)} сомони`,
      `Сумма: ${money(item.price * item.quantity)} сомони`
    ].join("\n"));

    const message = [
      "📋 НОВАЯ ЗАЯВКА — BELINDA PHARMA",
      "",
      `🆔 Номер: ${orderNumber}`,
      "",
      "👤 ИНФОРМАЦИЯ О ЗАКАЗЧИКЕ",
      `Представитель: ${customer.name.trim()}`,
      `Город / район: ${customer.city.trim()}`,
      `Телефон: ${customer.phone.trim()}`,
      `Аптека: ${customer.pharmacy.trim()}`,
      `Группы: ${customer.group.trim()}`,
      "",
      "💊 ВЫБРАННЫЕ ПРЕПАРАТЫ",
      "",
      ...productLines,
      "",
      "━━━━━━━━━━━━━━━━",
      `Всего единиц: ${safeItems.reduce((s, i) => s + i.quantity, 0)}`,
      `💰 ИТОГО: ${money(total)} сомони`,
      "━━━━━━━━━━━━━━━━",
      "",
      `Telegram ID: ${user.id}`
    ].join("\n");

    await bot.api.sendMessage(ADMIN_CHAT_ID, message);

    return res.json({
      success: true,
      orderNumber,
      message: "Заявка успешно отправлена!"
    });

  } catch (error) {
    console.error("Order error:", error);

    return res.status(500).json({
      success: false,
      message: "Не удалось отправить заявку."
    });
  }
});

// Оғози бот
bot.command("start", async ctx => {
  await ctx.reply(
    "Хуш омадед ба BELINDA PHARMA!\n\nКаталоги доруҳоро кушоед:",
    {
      reply_markup: {
        inline_keyboard: [[
          {
            text: "🛍 Кушодани каталог",
            web_app: {
              url: WEB_APP_URL
            }
          }
        ]]
      }
    }
  );
});

// Гирифтани ID-и чат
bot.command("chatid", async ctx => {
  await ctx.reply(`Chat ID: ${ctx.chat.id}`);
});

bot.command("help", async ctx => {
  await ctx.reply(
    "BELINDA PHARMA\n/start — Оғози бот\n/chatid — Гирифтани ID-и чат"
  );
});

bot.catch(error => {
  console.error("Telegram error:", error);
});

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
