
require("dotenv").config();

const express = require("express");
const { Bot, Keyboard } = require("grammy");
const path = require("path");
const crypto = require("crypto");

const BOT_TOKEN = process.env.BOT_TOKEN;
const WEB_APP_URL = process.env.WEB_APP_URL || "";
const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID;
const PORT = Number(process.env.PORT) || 3000;

if (!BOT_TOKEN || !ADMIN_CHAT_ID) {
  throw new Error("BOT_TOKEN ва ADMIN_CHAT_ID бояд дар Environment Variables бошанд.");
}

const bot = new Bot(BOT_TOKEN);
const app = express();

app.use(express.json({ limit: "100kb" }));
app.use(express.static(path.join(__dirname, "webapp")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "webapp", "index.html"));
});

app.get("/health", (req, res) => {
  res.json({ status: "OK", app: "BELINDA PHARMA" });
});

// Санҷиши маълумоти Telegram Mini App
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

// Қабули фармоиш
app.post("/api/order", async (req, res) => {
  try {
    const user = verifyTelegram(req.get("X-Telegram-Init-Data"));

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Сайт бояд аз Telegram кушода шавад."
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
        message: "Маълумоти фармоиш нодуруст аст."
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
          message: "Ҳамаи майдонҳои фармоишро пур кунед."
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
        throw new Error("Маълумоти маҳсулот нодуруст аст.");
      }

      return {
        name: item.name.trim(),
        group: String(item.group || "Бе гурӯҳ").slice(0, 80),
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
      `Гурӯҳ: ${item.group}`,
      `Миқдор: ${item.quantity} дона`,
      `Нарх: ${money(item.price)} сомонӣ`,
      `Ҷамъ: ${money(item.price * item.quantity)} сомонӣ`
    ].join("\n"));

    const message = [
      "📋 ФАРМОИШИ НАВ — BELINDA PHARMA",
      "",
      `🔢 Рақам: ${orderNumber}`,
      "",
      "👤 МАЪЛУМОТИ ФАРМОИШДИҲАНДА",
      `Намоянда: ${customer.name.trim()}`,
      `Шаҳр / ноҳия: ${customer.city.trim()}`,
      `Телефон: ${customer.phone.trim()}`,
      `Дорухона: ${customer.pharmacy.trim()}`,
      `Гурӯҳҳо: ${customer.group.trim()}`,
      "",
      "💊 МАҲСУЛОТИ ИНТИХОБШУДА",
      "",
      ...productLines,
      "",
      "━━━━━━━━━━━━━━━━",
      `Ҳамагӣ адад: ${safeItems.reduce((s, i) => s + i.quantity, 0)}`,
      `💰 ҲАМАГӢ: ${money(total)} сомонӣ`,
      "━━━━━━━━━━━━━━━━",
      "",
      `Telegram ID: ${user.id}`
    ].join("\n");

    await bot.api.sendMessage(ADMIN_CHAT_ID, message);

    return res.json({
      success: true,
      orderNumber,
      message: "Дархост бомуваффақият фиристода шуд!"
    });

  } catch (error) {
    console.error("Order error:", error);

    return res.status(500).json({
      success: false,
      message: "Фиристодани дархост муваффақ нашуд."
    });
  }
});

// Тугмаи доимии поёни Telegram
bot.command("start", async ctx => {
  if (!WEB_APP_URL) {
    await ctx.reply(
      "Хуш омадед ба BELINDA PHARMA!\nКаталог ҳоло омода шуда истодааст."
    );
    return;
  }

  const keyboard = new Keyboard()
    .webApp("🛒 Заявка аптеки", WEB_APP_URL)
    .resized()
    .persistent();

  await ctx.reply(
    "Хуш омадед ба BELINDA PHARMA!\n\nБарои кушодани каталоги доруҳо тугмаи поёни экранро пахш кунед.",
    { reply_markup: keyboard }
  );
});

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
