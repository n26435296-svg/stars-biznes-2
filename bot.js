import http from "node:http";

const BOT_TOKEN = process.env.BOT_TOKEN;
const ADMIN_USERNAME = (process.env.ADMIN_USERNAME || "Nazarbek1777").replace(/^@/, "");
const SITE_URL = process.env.SITE_URL || "https://stars-uzb.netlify.app";
const PORT = Number(process.env.PORT || 3000);

if (!BOT_TOKEN) {
  console.error("BOT_TOKEN muhit o'zgaruvchisi kiritilmagan.");
  process.exit(1);
}

const API_BASE = `https://api.telegram.org/bot${BOT_TOKEN}`;

const STARS_ITEMS = [
  { id: "stars-50", label: "50 Stars — 10 590 so'm (eski: 10 990)", name: "50 Stars (10 590 so'm)" },
  { id: "stars-75", label: "75 Stars — 15 990 so'm (eski: 16 490)", name: "75 Stars (15 990 so'm)" },
  { id: "stars-100", label: "100 Stars — 21 090 so'm (eski: 21 790)", name: "100 Stars (21 090 so'm)" },
  { id: "stars-150", label: "150 Stars — 31 590 so'm (eski: 32 590)", name: "150 Stars (31 590 so'm)" },
  { id: "stars-200", label: "200 Stars — 41 990 so'm (eski: 43 390)", name: "200 Stars (41 990 so'm)" },
  { id: "stars-250", label: "250 Stars (Ommabop) — 52 490 so'm", name: "250 Stars (52 490 so'm)" },
  { id: "stars-350", label: "350 Stars — 73 490 so'm (eski: 75 790)", name: "350 Stars (73 490 so'm)" },
  { id: "stars-500", label: "500 Stars — 105 190 so'm (eski: 108 190)", name: "500 Stars (105 190 so'm)" }
];

const GIFTS_ITEMS = [
  { id: "gift-yurak", label: "Yurak — 3 590 so'm", name: "Gift: Yurak (3 590 so'm)" },
  { id: "gift-ayiqcha", label: "Ayiqcha — 3 590 so'm", name: "Gift: Ayiqcha (3 590 so'm)" },
  { id: "gift-quti", label: "Sovg'a qutisi — 5 890 so'm", name: "Gift: Sovg'a qutisi (5 890 so'm)" },
  { id: "gift-atirgul", label: "Atirgul — 5 890 so'm", name: "Gift: Atirgul (5 890 so'm)" },
  { id: "gift-tort", label: "Tort — 11 590 so'm", name: "Gift: Tort (11 590 so'm)" },
  { id: "gift-guldasta", label: "Guldasta — 11 590 so'm", name: "Gift: Guldasta (11 590 so'm)" },
  { id: "gift-raketa", label: "Raketa — 11 590 so'm", name: "Gift: Raketa (11 590 so'm)" },
  { id: "gift-shampan", label: "Shampan — 11 590 so'm", name: "Gift: Shampan (11 590 so'm)" },
  { id: "gift-kubok", label: "Kubok — 22 590 so'm", name: "Gift: Kubok (22 590 so'm)" },
  { id: "gift-uzuk", label: "Uzuk — 22 590 so'm", name: "Gift: Uzuk (22 590 so'm)" },
  { id: "gift-olmos", label: "Olmos — 22 590 so'm", name: "Gift: Olmos (22 590 so'm)" }
];

const PREMIUM_ITEMS = [
  { id: "premium-3m", label: "Telegram Premium (3 oy) — 165 000 so'm", name: "Telegram Premium 3 oy (165 000 so'm)" },
  { id: "premium-6m", label: "Telegram Premium (6 oy) — 225 000 so'm", name: "Telegram Premium 6 oy (225 000 so'm)" },
  { id: "premium-12m", label: "Telegram Premium (12 oy) — 395 000 so'm", name: "Telegram Premium 12 oy (395 000 so'm)" }
];

const ALL_ITEMS = [...STARS_ITEMS, ...GIFTS_ITEMS, ...PREMIUM_ITEMS];
const userDrafts = new Map();

async function tgRequest(method, payload) {
  const res = await fetch(`${API_BASE}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!data.ok) {
    console.error(`Telegram API xatosi (${method}):`, data);
  }
  return data;
}

function mainMenuKeyboard() {
  return {
    keyboard: [
      [{ text: "Telegram Stars" }, { text: "Gifts" }],
      [{ text: "Telegram Premium" }, { text: "Saytni ochish" }],
      [{ text: "Admin bilan bog'lanish" }]
    ],
    resize_keyboard: true
  };
}

function itemsInlineKeyboard(items) {
  return {
    inline_keyboard: items.map((item) => [
      { text: item.label, callback_data: `pick:${item.id}` }
    ])
  };
}

function buildAdminOrderUrl(draft, fromUser) {
  const buyerUser = fromUser?.username ? `@${fromUser.username}` : "ko'rsatilmagan";
  const lines = [
    "Assalomu alaykum! Yangi buyurtma (stars.uz bot):",
    `Xizmat: ${draft.serviceName}`,
    `Qabul qiluvchi @username: ${draft.recipientUsername}`,
    `Telefon: ${draft.phone}`,
    `Yuboruvchi akkaunt: ${buyerUser}`
  ];
  return `https://t.me/${ADMIN_USERNAME}?text=${encodeURIComponent(lines.join("\n"))}`;
}

async function handleMessage(msg) {
  const chatId = msg.chat?.id;
  const userId = msg.from?.id;
  const text = (msg.text || "").trim();
  if (!chatId || !text) return;

  if (text === "/start" || text === "/menu") {
    userDrafts.delete(userId);
    await tgRequest("sendMessage", {
      chat_id: chatId,
      text: "stars.uz rasmiy botiga xush kelibsiz! Kerakli bo'limni tanlang yoki sayt orqali buyurtma bering.",
      reply_markup: mainMenuKeyboard()
    });
    return;
  }

  if (text === "Telegram Stars") {
    await tgRequest("sendMessage", {
      chat_id: chatId,
      text: "Telegram Stars paketini tanlang:",
      reply_markup: itemsInlineKeyboard(STARS_ITEMS)
    });
    return;
  }

  if (text === "Gifts") {
    await tgRequest("sendMessage", {
      chat_id: chatId,
      text: "Sovg'a (Gift) turini tanlang:",
      reply_markup: itemsInlineKeyboard(GIFTS_ITEMS)
    });
    return;
  }

  if (text === "Telegram Premium") {
    await tgRequest("sendMessage", {
      chat_id: chatId,
      text: "Telegram Premium muddatini tanlang:",
      reply_markup: itemsInlineKeyboard(PREMIUM_ITEMS)
    });
    return;
  }

  if (text === "Saytni ochish") {
    await tgRequest("sendMessage", {
      chat_id: chatId,
      text: "Veb-sayt katalogi:",
      reply_markup: {
        inline_keyboard: [
          [{ text: "stars.uz saytini ochish", web_app: { url: `${SITE_URL}/services.html` } }]
        ]
      }
    });
    return;
  }

  if (text === "Admin bilan bog'lanish") {
    await tgRequest("sendMessage", {
      chat_id: chatId,
      text: `Buyurtmalar va savollar uchun admin: @${ADMIN_USERNAME}`,
      reply_markup: {
        inline_keyboard: [
          [{ text: `@${ADMIN_USERNAME} ga yozish`, url: `https://t.me/${ADMIN_USERNAME}` }]
        ]
      }
    });
    return;
  }

  const draft = userDrafts.get(userId);
  if (!draft) {
    await tgRequest("sendMessage", {
      chat_id: chatId,
      text: "Buyurtma berish uchun pastdagi menyudan bo'lim tanlang.",
      reply_markup: mainMenuKeyboard()
    });
    return;
  }

  if (draft.step === "username") {
    draft.recipientUsername = text.startsWith("@") ? text : `@${text}`;
    draft.step = "phone";
    userDrafts.set(userId, draft);
    await tgRequest("sendMessage", {
      chat_id: chatId,
      text: "Bog'lanish uchun telefon raqamingizni kiriting (masalan: +998 90 123 45 67):"
    });
    return;
  }

  if (draft.step === "phone") {
    draft.phone = text;
    const adminUrl = buildAdminOrderUrl(draft, msg.from);
    userDrafts.delete(userId);

    await tgRequest("sendMessage", {
      chat_id: chatId,
      text: [
        "Buyurtma ma'lumotlari tayyor:",
        `• Xizmat: ${draft.serviceName}`,
        `• Qabul qiluvchi: ${draft.recipientUsername}`,
        `• Telefon: ${draft.phone}`,
        "",
        `Davom etish uchun quyidagi tugmani bosib @${ADMIN_USERNAME} ga xabar yuboring:`
      ].join("\n"),
      reply_markup: {
        inline_keyboard: [
          [{ text: `Adminga yuborish (@${ADMIN_USERNAME})`, url: adminUrl }]
        ]
      }
    });
  }
}

async function handleCallbackQuery(cq) {
  const data = cq.data || "";
  const chatId = cq.message?.chat?.id;
  const userId = cq.from?.id;

  await tgRequest("answerCallbackQuery", { callback_query_id: cq.id });

  if (!data.startsWith("pick:") || !chatId || !userId) return;
  const itemId = data.slice(5);
  const item = ALL_ITEMS.find((entry) => entry.id === itemId);
  if (!item) return;

  userDrafts.set(userId, {
    step: "username",
    serviceName: item.name
  });

  await tgRequest("sendMessage", {
    chat_id: chatId,
    text: `Tanlandi: ${item.name}\nStars/Gift/Premium tushiriladigan Telegram @username ni yuboring:`
  });
}

async function pollUpdates() {
  let offset = 0;
  while (true) {
    try {
      const res = await fetch(`${API_BASE}/getUpdates?timeout=25&offset=${offset}`);
      const data = await res.json();
      if (data.ok && Array.isArray(data.result)) {
        for (const update of data.result) {
          offset = update.update_id + 1;
          if (update.message) {
            await handleMessage(update.message);
          } else if (update.callback_query) {
            await handleCallbackQuery(update.callback_query);
          }
        }
      }
    } catch (err) {
      console.error("Polling xatosi:", err);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

// Render / Railway / VPS kabi hostinglarda sog'lomlik (health) porti uchun
http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("stars.uz bot ishlamoqda");
  })
  .listen(PORT, () => {
    console.log(`stars.uz bot ${PORT}-portda ishga tushdi.`);
  });

pollUpdates();