(function () {
  "use strict";

  const ADMIN_TELEGRAM = "Nazarbek1777";
  const CHANNEL_TELEGRAM = "https://t.me/nazarbek_tg";

  const TRANSLATIONS = {
    uz: {
      nav_channel: "Telegram Kanal",
      nav_home: "Bosh sahifa",
      nav_services: "Xizmatlar",
      btn_help: "Yordam",
      hero_eyebrow: "Rasmiy va shaffof xizmat",
      hero_title: "Telegram Stars va Premium ishonchli qo'llardan",
      hero_subtitle: "O'zingiz yoki yaqinlaringiz uchun Telegram Stars paketlari, Gifts hamda Premium obunasini bir necha daqiqada xavfsiz buyurtma qiling.",
      hero_cta: "Buyurtma berish",
      badge_popular: "Ommabop",
      old_price_label: "Eski narx:",
      currency: "so'm",
      btn_order: "Buyurtma berish",
      footer_rights: "Barcha huquqlar himoyalangan.",
      services_title: "Xizmatlar va paketlar",
      services_subtitle: "Kerakli toifani tanlang va buyurtmani @Nazarbek1777 ga yuboring.",
      filter_all: "Barchasi", filter_stars: "Telegram Stars", filter_gifts: "Gifts", filter_premium: "Telegram Premium",
      s_50_title: "50 Stars", s_75_title: "75 Stars", s_100_title: "100 Stars", s_150_title: "150 Stars",
      s_200_title: "200 Stars", s_250_title: "250 Stars", s_350_title: "350 Stars", s_500_title: "500 Stars",
      s_desc_short: "Botlar, kanallar va mini-ilovalar uchun tezkor paket.",
      g_desc: "Telegram profiliga yuboriladigan raqamli sovg'a.",
      g_heart: "Yurak", g_bear: "Ayiqcha", g_box: "Sovg'a qutisi", g_rose: "Atirgul", g_cake: "Tort",
      g_bouquet: "Guldasta", g_rocket: "Raketa", g_champagne: "Shampan", g_trophy: "Kubok", g_ring: "Uzuk", g_diamond: "Olmos",
      p4_title: "Telegram Premium (3 oy)", p4_desc: "Kengaytirilgan limitlar, reklamasiz kanallar va maxsus profil belgisi.",
      p5_title: "Telegram Premium (6 oy)", p5_desc: "Yarim yillik qulay obuna: biznes va faol foydalanuvchilar uchun foydaliroq narx.",
      p6_title: "Telegram Premium (12 oy)", p6_desc: "Bir yillik to'liq obuna — maksimal tejash va uzluksiz barcha imkoniyatlar.",
      modal_title: "Buyurtmani rasmiylashtirish",
      label_service: "Tanlangan xizmat", label_username: "Telegram @username",
      label_contact: "Telefon raqami (bog'lanish uchun)", label_note: "Izoh (ixtiyoriy)",
      btn_submit: "Telegram'da @Nazarbek1777 ga yozish", status_ok: "Telegram ochilmoqda... Xabarni yuboring."
    },
    ru: {
      nav_channel: "Telegram Канал",
      nav_home: "Главная",
      nav_services: "Услуги",
      btn_help: "Помощь",
      hero_eyebrow: "Официальный и прозрачный сервис",
      hero_title: "Telegram Stars и Premium из надёжных рук",
      hero_subtitle: "Оформите пакеты Telegram Stars, Gifts и подписку Premium для себя или близких безопасно и за несколько минут.",
      hero_cta: "Оформить заказ",
      badge_popular: "Популярно",
      old_price_label: "Старая цена:",
      currency: "сум",
      btn_order: "Заказать",
      footer_rights: "Все права защищены.",
      services_title: "Услуги и пакеты",
      services_subtitle: "Выберите категорию и отправьте заказ @Nazarbek1777.",
      filter_all: "Все", filter_stars: "Telegram Stars", filter_gifts: "Gifts", filter_premium: "Telegram Premium",
      s_50_title: "50 Stars", s_75_title: "75 Stars", s_100_title: "100 Stars", s_150_title: "150 Stars",
      s_200_title: "200 Stars", s_250_title: "250 Stars", s_350_title: "350 Stars", s_500_title: "500 Stars",
      s_desc_short: "Быстрый пакет для ботов, каналов и мини-приложений.",
      g_desc: "Цифровой подарок с отправкой на профиль Telegram.",
      g_heart: "Сердце", g_bear: "Мишка", g_box: "Коробка подарка", g_rose: "Роза", g_cake: "Торт",
      g_bouquet: "Букет", g_rocket: "Ракета", g_champagne: "Шампанское", g_trophy: "Кубок", g_ring: "Кольцо", g_diamond: "Алмаз",
      p4_title: "Telegram Premium (3 мес.)", p4_desc: "Расширенные лимиты, каналы без рекламы и фирменный значок профиля.",
      p5_title: "Telegram Premium (6 мес.)", p5_desc: "Полгода подписки по выгодной цене для бизнеса и активных пользователей.",
      p6_title: "Telegram Premium (12 мес.)", p6_desc: "Годовая подписка — максимальная экономия и все возможности без перерывов.",
      modal_title: "Оформление заказа",
      label_service: "Выбранная услуга", label_username: "Telegram @username",
      label_contact: "Номер телефона (для связи)", label_note: "Комментарий (необязательно)",
      btn_submit: "Написать @Nazarbek1777 в Telegram", status_ok: "Открывается Telegram... Отправьте сообщение."
    },
    en: {
      nav_channel: "Telegram Channel",
      nav_home: "Home",
      nav_services: "Services",
      btn_help: "Help",
      hero_eyebrow: "Reliable and transparent service",
      hero_title: "Telegram Stars and Premium you can trust",
      hero_subtitle: "Order Telegram Stars packages, Gifts, and Premium subscriptions safely in just minutes.",
      hero_cta: "Place an Order",
      badge_popular: "Popular",
      old_price_label: "Was:",
      currency: "UZS",
      btn_order: "Order now",
      footer_rights: "All rights reserved.",
      services_title: "Services & Packages",
      services_subtitle: "Select a category and send your order to @Nazarbek1777.",
      filter_all: "All", filter_stars: "Telegram Stars", filter_gifts: "Gifts", filter_premium: "Telegram Premium",
      s_50_title: "50 Stars", s_75_title: "75 Stars", s_100_title: "100 Stars", s_150_title: "150 Stars",
      s_200_title: "200 Stars", s_250_title: "250 Stars", s_350_title: "350 Stars", s_500_title: "500 Stars",
      s_desc_short: "Fast delivery pack for bots, channels, and mini-apps.",
      g_desc: "Digital gift delivered to a Telegram profile.",
      g_heart: "Heart", g_bear: "Bear", g_box: "Gift Box", g_rose: "Rose", g_cake: "Cake",
      g_bouquet: "Bouquet", g_rocket: "Rocket", g_champagne: "Champagne", g_trophy: "Trophy", g_ring: "Ring", g_diamond: "Diamond",
      p4_title: "Telegram Premium (3 mo)", p4_desc: "Higher limits, ad-free channels, and an exclusive profile badge.",
      p5_title: "Telegram Premium (6 mo)", p5_desc: "Half-year subscription at a better rate for active users.",
      p6_title: "Telegram Premium (12 mo)", p6_desc: "Full-year access with maximum savings and uninterrupted features.",
      modal_title: "Complete your order",
      label_service: "Selected service", label_username: "Telegram @username",
      label_contact: "Phone number (for contact)", label_note: "Note (optional)",
      btn_submit: "Message @Nazarbek1777 on Telegram", status_ok: "Opening Telegram... Send the prefilled message."
    }
  };

  function getSavedLang() {
    const saved = localStorage.getItem("stars_lang");
    return saved && TRANSLATIONS[saved] ? saved : "uz";
  }

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    localStorage.setItem("stars_lang", lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });
  }

  function initLanguageSwitcher() {
    applyLanguage(getSavedLang());
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
    });
    document.querySelectorAll('a[href*="t.me/nazarbek_tg"]').forEach((a) => {
      a.href = CHANNEL_TELEGRAM;
    });
  }

  function initTheme() {
    const saved = localStorage.getItem("stars_theme") || "dark";
    document.documentElement.setAttribute("data-theme", saved);
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("stars_theme", next);
    });
  }

  function initMobileMenu() {
    const burger = document.getElementById("burger-btn");
    const nav = document.getElementById("main-nav");
    if (!burger || !nav) return;
    burger.addEventListener("click", () => {
      const isOpen = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });
  }

  function initRevealObserver() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    items.forEach((el) => observer.observe(el));
  }

  function initPageTransitions() {
    const overlay = document.getElementById("page-transition");
    requestAnimationFrame(() => { if (overlay) overlay.classList.add("is-ready"); });
    window.addEventListener("pageshow", () => {
      if (overlay) { overlay.classList.remove("is-leaving"); overlay.classList.add("is-ready"); }
    });
    document.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || link.target === "_blank") return;
      link.addEventListener("click", (e) => {
        if (!overlay) return;
        e.preventDefault();
        overlay.classList.remove("is-ready");
        overlay.classList.add("is-leaving");
        setTimeout(() => { window.location.href = href; }, 260);
      });
    });
  }

  function initClickStars() {
    const colors = ["#fde047", "#eab308", "#facc15", "#fef08a", "#fbbf24"];
    document.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const count = 7;
      for (let i = 0; i < count; i++) {
        const star = document.createElement("span");
        star.className = "click-star";
        star.textContent = i % 2 === 0 ? "★" : "✦";
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const dist = 34 + Math.random() * 44;
        star.style.left = `${e.clientX}px`;
        star.style.top = `${e.clientY}px`;
        star.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
        star.style.setProperty("--dy", `${Math.sin(angle) * dist - 14}px`);
        star.style.setProperty("--star-color", colors[i % colors.length]);
        star.style.setProperty("--star-size", `${14 + Math.random() * 10}px`);
        document.body.appendChild(star);
        star.addEventListener("animationend", () => star.remove(), { once: true });
      }
    });
  }

  function init3DStarCanvas() {
    const canvas = document.getElementById("star-3d-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 440;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // 10 ta kontur nuqtasi (5 tashqi uch + 5 ichki botiq)
    const rim = [];
    const outerR = 128;
    const innerR = 52;
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const r = i % 2 === 0 ? outerR : innerR;
      rim.push([Math.cos(a) * r, Math.sin(a) * r, 0]);
    }

    const frontApex = [0, 0, 56];
    const backApex = [0, 0, -56];

    // Piramida uchburchaklari (har bir qirra yorug'likka qarab soya oladi)
    const triangles = [];
    for (let i = 0; i < 10; i++) {
      const next = (i + 1) % 10;
      triangles.push([rim[i], rim[next], frontApex]);
      triangles.push([rim[next], rim[i], backApex]);
    }

    // Fon yulduzchalari (rasmdagi kosmik doira ichidagi nuqtalar)
    const stars = Array.from({ length: 46 }, (_, idx) => ({
      angle: (idx * 2.39996) % (Math.PI * 2),
      dist: 42 + ((idx * 37) % 162),
      radius: (idx % 3 === 0) ? 1.5 : 0.9,
      phase: idx * 0.7
    }));

    const lightDir = normalize([0.45, -0.62, 0.64]);
    let pointerX = 0;
    let pointerY = 0;

    canvas.parentElement?.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    function normalize(v) {
      const len = Math.hypot(v[0], v[1], v[2]) || 1;
      return [v[0] / len, v[1] / len, v[2] / len];
    }

    function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }

    function cross(a, b) {
      return [
        a[1] * b[2] - a[2] * b[1],
        a[2] * b[0] - a[0] * b[2],
        a[0] * b[1] - a[1] * b[0]
      ];
    }

    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }

    function rotateVec(v, rotY, rotX) {
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const x1 = v[0] * cy - v[2] * sy;
      const z1 = v[2] * cy + v[0] * sy;

      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      const y2 = v[1] * cx - z1 * sx;
      const z2 = z1 * cx + v[1] * sx;
      return [x1, y2, z2];
    }

    function project(v) {
      const fov = 520;
      const s = fov / (fov + v[2]);
      return { sx: size / 2 + v[0] * s, sy: size / 2 + v[1] * s, z: v[2] };
    }

    let t = 0;
    function render() {
      t += 0.016;
      ctx.clearRect(0, 0, size, size);

      // Qora kosmik doira fon
      const cx = size / 2;
      const cy = size / 2;
      const bgGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 214);
      bgGrad.addColorStop(0, "#121622");
      bgGrad.addColorStop(0.75, "#07090f");
      bgGrad.addColorStop(1, "#030407");
      ctx.fillStyle = bgGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 214, 0, Math.PI * 2);
      ctx.fill();

      // Mayda fon yulduzchalari
      stars.forEach((st) => {
        const twinkle = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2 + st.phase));
        const x = cx + Math.cos(st.angle + t * 0.06) * st.dist;
        const y = cy + Math.sin(st.angle + t * 0.06) * st.dist;
        ctx.fillStyle = `rgba(255, 248, 220, ${twinkle.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(x, y, st.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      const rotY = t;
      const rotX = -0.22 + Math.sin(t * 0.65) * 0.14 + pointerY * 0.26;
      const extraTiltZ = pointerX * 0.08;

      const faces = triangles.map((tri) => {
        const r0 = rotateVec(tri[0], rotY, rotX);
        const r1 = rotateVec(tri[1], rotY, rotX);
        const r2 = rotateVec(tri[2], rotY, rotX);

        const n = normalize(cross(sub(r1, r0), sub(r2, r0)));
        const avgZ = (r0[2] + r1[2] + r2[2]) / 3;

        const p0 = project(r0);
        const p1 = project(r1);
        const p2 = project(r2);

        const area = (p1.sx - p0.sx) * (p2.sy - p0.sy) - (p1.sy - p0.sy) * (p2.sx - p0.sx);
        const diff = Math.max(0, dot(n, lightDir));
        const spec = Math.pow(Math.max(0, dot(n, normalize([0.2, -0.8, 0.9]))), 4);

        return { p0, p1, p2, avgZ, area, diff, spec };
      });

      // Chuqurlik bo'yicha tartiblash (painter's algorithm)
      faces.sort((a, b) => a.avgZ - b.avgZ);

      faces.forEach((f) => {
        if (f.area < -0.5) return; // orqa yuzni chizmaslik

        const brightness = 0.42 + f.diff * 0.65 + f.spec * 0.35;
        const r = Math.min(255, Math.round(234 * brightness));
        const g = Math.min(242, Math.round(182 * brightness));
        const b = Math.min(140, Math.round(46 * Math.pow(brightness, 1.4)));

        ctx.beginPath();
        ctx.moveTo(f.p0.sx + extraTiltZ * 40, f.p0.sy);
        ctx.lineTo(f.p1.sx + extraTiltZ * 40, f.p1.sy);
        ctx.lineTo(f.p2.sx + extraTiltZ * 40, f.p2.sy);
        ctx.closePath();

        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 232, 145, 0.22)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });

      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  }

  function initCatalogFilter() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".product-card");
    if (!buttons.length || !cards.length) return;
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        cards.forEach((card) => {
          const match = filter === "all" || card.getAttribute("data-category") === filter;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  function buildTelegramUrl(service, username, phone, note) {
    const lines = [
      "Assalomu alaykum! Yangi buyurtma (stars.uz):",
      `Xizmat: ${service}`,
      `Telegram: ${username}`,
      `Telefon: ${phone}`
    ];
    if (note) lines.push(`Izoh: ${note}`);
    return `https://t.me/${ADMIN_TELEGRAM}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function initOrderModal() {
    const modal = document.getElementById("order-modal");
    const form = document.getElementById("order-form");
    const serviceInput = document.getElementById("order-service");
    const statusEl = document.getElementById("form-status");
    if (!modal || !form || !serviceInput) return;

    const openModal = (name) => {
      serviceInput.value = name;
      statusEl.textContent = "";
      modal.hidden = false;
      document.getElementById("order-username").focus();
    };
    const closeModal = () => { modal.hidden = true; };

    document.querySelectorAll(".js-order-btn").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.getAttribute("data-service-name")));
    });
    modal.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

    const preselectedId = new URLSearchParams(window.location.search).get("service");
    if (preselectedId) {
      const targetBtn = document.querySelector(`.product-card[data-id="${preselectedId}"] .js-order-btn`);
      if (targetBtn) openModal(targetBtn.getAttribute("data-service-name"));
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const dict = TRANSLATIONS[getSavedLang()];
      const tgUrl = buildTelegramUrl(
        serviceInput.value.trim(),
        document.getElementById("order-username").value.trim(),
        document.getElementById("order-contact").value.trim(),
        document.getElementById("order-note").value.trim()
      );
      statusEl.textContent = dict.status_ok;
      window.open(tgUrl, "_blank", "noopener,noreferrer");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguageSwitcher();
    initMobileMenu();
    initRevealObserver();
    initPageTransitions();
    initClickStars();
    init3DStarCanvas();
    initCatalogFilter();
    initOrderModal();
  });
})();