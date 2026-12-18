(function () {
  "use strict";

  const TRANSLATIONS = {
    uz: {
      nav_home: "Bosh sahifa",
      nav_services: "Xizmatlar",
      nav_pricing: "Tariflar",
      hero_eyebrow: "Rasmiy va shaffof xizmat",
      hero_title: "Telegram Stars va Premium ishonchli qo'llardan",
      hero_subtitle: "O'zingiz yoki yaqinlaringiz uchun Telegram Stars paketlari hamda Premium obunasini bir necha daqiqada xavfsiz buyurtma qiling.",
      hero_cta: "Buyurtma berish",
      features_title: "Nima uchun aynan stars.uz?",
      feat1_title: "Tezkor yetkazib berish",
      feat1_text: "Buyurtma tasdiqlangach, Stars yoki Premium obuna odatda 5–15 daqiqa ichida hisobingizga tushiriladi.",
      feat2_title: "Hisob xavfsizligi",
      feat2_text: "Biz sizning parolingiz yoki SMS kodingizni hech qachon so'ramaymiz. Faqat Telegram @username manzili kifoya.",
      feat3_title: "Shaffof narxlar",
      feat3_text: "Yashirin komissiyalarsiz aniq narxlar. Buyurtma berishdan oldin barcha shartlarni oldindan ko'rib chiqasiz.",
      pricing_title: "Ommabop tariflar",
      plan1_name: "50 Telegram Stars",
      plan1_desc: "Kichik xaridlar, sovg'alar va botlarda tezkor to'lovlar uchun qulay boshlang'ich paket.",
      plan2_name: "Telegram Premium (3 oy)",
      plan2_desc: "Kengaytirilgan cheklovlar, tezkor yuklash, ovozli xabarlarni matnga o'girish va reklamasiz tajriba.",
      plan3_name: "250 Telegram Stars",
      plan3_desc: "Doimiy foydalanuvchilar, kanallarni qo'llab-quvvatlash va mini-ilovalar uchun foydali hajm.",
      badge_recommended: "Tavsiya",
      badge_popular: "Ommabop",
      old_price_label: "Eski narx:",
      currency: "so'm",
      btn_order: "Buyurtma berish",
      footer_rights: "Barcha huquqlar himoyalangan.",
      footer_cta: "Barcha xizmatlarni ko'rish",
      services_title: "Xizmatlar va paketlar",
      services_subtitle: "Kerakli toifani tanlang va buyurtmani bir necha soniyada rasmiylashtiring.",
      filter_all: "Barchasi",
      filter_stars: "Telegram Stars",
      filter_gifts: "Gifts",
      filter_premium: "Telegram Premium",
      s_50_title: "50 Stars",
      s_75_title: "75 Stars",
      s_100_title: "100 Stars",
      s_150_title: "150 Stars",
      s_200_title: "200 Stars",
      s_250_title: "250 Stars",
      s_350_title: "350 Stars",
      s_500_title: "500 Stars",
      s_desc_short: "Botlar, kanallar va mini-ilovalar uchun tezkor paket.",
      g_desc: "Telegram profiliga yuboriladigan raqamli sovg'a.",
      g_heart: "Yurak",
      g_bear: "Ayiqcha",
      g_box: "Sovg'a qutisi",
      g_rose: "Atirgul",
      g_cake: "Tort",
      g_bouquet: "Guldasta",
      g_rocket: "Raketa",
      g_champagne: "Shampan",
      g_trophy: "Kubok",
      g_ring: "Uzuk",
      g_diamond: "Olmos",
      p4_title: "Telegram Premium (3 oy)",
      p4_desc: "Kengaytirilgan limitlar, reklamasiz kanallar va maxsus profil belgisi.",
      p5_title: "Telegram Premium (6 oy)",
      p5_desc: "Yarim yillik qulay obuna: biznes va faol foydalanuvchilar uchun foydaliroq narx.",
      p6_title: "Telegram Premium (12 oy)",
      p6_desc: "Bir yillik to'liq obuna — maksimal tejash va uzluksiz barcha imkoniyatlar.",
      modal_title: "Buyurtmani rasmiylashtirish",
      label_service: "Tanlangan xizmat",
      label_username: "Telegram @username",
      label_contact: "Telefon raqami (bog'lanish uchun)",
      label_note: "Izoh (ixtiyoriy)",
      btn_submit: "Buyurtma yuborish",
      status_sending: "Yuborilmoqda...",
      status_ok: "Buyurtmangiz qabul qilindi. Tez orada bog'lanamiz.",
      status_err: "Xatolik yuz berdi. Iltimos, qayta urinib ko'ring."
    },
    ru: {
      nav_home: "Главная",
      nav_services: "Услуги",
      nav_pricing: "Тарифы",
      hero_eyebrow: "Официальный и прозрачный сервис",
      hero_title: "Telegram Stars и Premium из надёжных рук",
      hero_subtitle: "Оформите пакеты Telegram Stars и подписку Premium для себя или близких безопасно и за несколько минут.",
      hero_cta: "Оформить заказ",
      features_title: "Почему выбирают stars.uz?",
      feat1_title: "Быстрая доставка",
      feat1_text: "После подтверждения заказа Stars или Premium обычно поступают на ваш аккаунт в течение 5–15 минут.",
      feat2_title: "Безопасность аккаунта",
      feat2_text: "Мы никогда не запрашиваем пароль или код из SMS. Достаточно указать ваш @username.",
      feat3_title: "Прозрачные цены",
      feat3_text: "Фиксированная стоимость без скрытых комиссий. Все условия понятны ещё до оформления.",
      pricing_title: "Популярные тарифы",
      plan1_name: "50 Telegram Stars",
      plan1_desc: "Удобный стартовый пакет для небольших покупок, подарков и оплаты в ботах.",
      plan2_name: "Telegram Premium (3 мес.)",
      plan2_desc: "Расширенные лимиты, быстрая загрузка, расшифровка голосовых и работа без рекламы.",
      plan3_name: "250 Telegram Stars",
      plan3_desc: "Выгодный объём для поддержки каналов и регулярного использования мини-приложений.",
      badge_recommended: "Рекомендуем",
      badge_popular: "Популярно",
      old_price_label: "Старая цена:",
      currency: "сум",
      btn_order: "Заказать",
      footer_rights: "Все права защищены.",
      footer_cta: "Смотреть все услуги",
      services_title: "Услуги и пакеты",
      services_subtitle: "Выберите подходящую категорию и оформите заявку за несколько секунд.",
      filter_all: "Все",
      filter_stars: "Telegram Stars",
      filter_gifts: "Gifts",
      filter_premium: "Telegram Premium",
      s_50_title: "50 Stars",
      s_75_title: "75 Stars",
      s_100_title: "100 Stars",
      s_150_title: "150 Stars",
      s_200_title: "200 Stars",
      s_250_title: "250 Stars",
      s_350_title: "350 Stars",
      s_500_title: "500 Stars",
      s_desc_short: "Быстрый пакет для ботов, каналов и мини-приложений.",
      g_desc: "Цифровой подарок с отправкой на профиль Telegram.",
      g_heart: "Сердце",
      g_bear: "Мишка",
      g_box: "Коробка подарка",
      g_rose: "Роза",
      g_cake: "Торт",
      g_bouquet: "Букет",
      g_rocket: "Ракета",
      g_champagne: "Шампанское",
      g_trophy: "Кубок",
      g_ring: "Кольцо",
      g_diamond: "Алмаз",
      p4_title: "Telegram Premium (3 мес.)",
      p4_desc: "Расширенные лимиты, каналы без рекламы и фирменный значок профиля.",
      p5_title: "Telegram Premium (6 мес.)",
      p5_desc: "Полгода подписки по выгодной цене для бизнеса и активных пользователей.",
      p6_title: "Telegram Premium (12 мес.)",
      p6_desc: "Годовая подписка — максимальная экономия и все возможности без перерывов.",
      modal_title: "Оформление заказа",
      label_service: "Выбранная услуга",
      label_username: "Telegram @username",
      label_contact: "Номер телефона (для связи)",
      label_note: "Комментарий (необязательно)",
      btn_submit: "Отправить заказ",
      status_sending: "Отправка...",
      status_ok: "Заказ принят. Мы скоро свяжемся с вами.",
      status_err: "Произошла ошибка. Пожалуйста, попробуйте снова."
    },
    en: {
      nav_home: "Home",
      nav_services: "Services",
      nav_pricing: "Pricing",
      hero_eyebrow: "Reliable and transparent service",
      hero_title: "Telegram Stars and Premium you can trust",
      hero_subtitle: "Order Telegram Stars packages and Premium subscriptions for yourself or others safely in just minutes.",
      hero_cta: "Place an Order",
      features_title: "Why choose stars.uz?",
      feat1_title: "Fast delivery",
      feat1_text: "Once confirmed, Stars or Premium subscriptions are typically delivered within 5–15 minutes.",
      feat2_title: "Account safety",
      feat2_text: "We never ask for passwords or SMS codes. Only your public Telegram @username is required.",
      feat3_title: "Transparent pricing",
      feat3_text: "Clear fixed rates with no hidden fees. You review all terms before submitting an order.",
      pricing_title: "Popular plans",
      plan1_name: "50 Telegram Stars",
      plan1_desc: "A convenient starter pack for small purchases, gifts, and instant bot payments.",
      plan2_name: "Telegram Premium (3 mo)",
      plan2_desc: "Increased limits, faster downloads, voice-to-text, and an ad-free Telegram experience.",
      plan3_name: "250 Telegram Stars",
      plan3_desc: "Best value for supporting channels and regular mini-app purchases.",
      badge_recommended: "Recommended",
      badge_popular: "Popular",
      old_price_label: "Was:",
      currency: "UZS",
      btn_order: "Order now",
      footer_rights: "All rights reserved.",
      footer_cta: "View all services",
      services_title: "Services & Packages",
      services_subtitle: "Select a category and submit your order in seconds.",
      filter_all: "All",
      filter_stars: "Telegram Stars",
      filter_gifts: "Gifts",
      filter_premium: "Telegram Premium",
      s_50_title: "50 Stars",
      s_75_title: "75 Stars",
      s_100_title: "100 Stars",
      s_150_title: "150 Stars",
      s_200_title: "200 Stars",
      s_250_title: "250 Stars",
      s_350_title: "350 Stars",
      s_500_title: "500 Stars",
      s_desc_short: "Fast delivery pack for bots, channels, and mini-apps.",
      g_desc: "Digital gift delivered to a Telegram profile.",
      g_heart: "Heart",
      g_bear: "Bear",
      g_box: "Gift Box",
      g_rose: "Rose",
      g_cake: "Cake",
      g_bouquet: "Bouquet",
      g_rocket: "Rocket",
      g_champagne: "Champagne",
      g_trophy: "Trophy",
      g_ring: "Ring",
      g_diamond: "Diamond",
      p4_title: "Telegram Premium (3 mo)",
      p4_desc: "Higher limits, ad-free channels, and an exclusive profile badge.",
      p5_title: "Telegram Premium (6 mo)",
      p5_desc: "Half-year subscription at a better rate for active users.",
      p6_title: "Telegram Premium (12 mo)",
      p6_desc: "Full-year access with maximum savings and uninterrupted features.",
      modal_title: "Complete your order",
      label_service: "Selected service",
      label_username: "Telegram @username",
      label_contact: "Phone number (for contact)",
      label_note: "Note (optional)",
      btn_submit: "Submit order",
      status_sending: "Sending...",
      status_ok: "Order received. We will contact you shortly.",
      status_err: "Something went wrong. Please try again."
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
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });
  }

  function initLanguageSwitcher() {
    applyLanguage(getSavedLang());
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });
  }

  function initTheme() {
    const saved = localStorage.getItem("stars_theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", initialTheme);

    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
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

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        burger.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  }

  function initRevealObserver() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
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

  function initOrderModal() {
    const modal = document.getElementById("order-modal");
    const form = document.getElementById("order-form");
    const serviceInput = document.getElementById("order-service");
    const statusEl = document.getElementById("form-status");
    const submitBtn = document.getElementById("submit-btn");
    if (!modal || !form || !serviceInput) return;

    function openModal(serviceName) {
      serviceInput.value = serviceName;
      statusEl.textContent = "";
      statusEl.className = "form-status";
      modal.hidden = false;
      document.getElementById("order-username").focus();
    }

    function closeModal() {
      modal.hidden = true;
    }

    document.querySelectorAll(".js-order-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(btn.getAttribute("data-service-name"));
      });
    });

    modal.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });

    const params = new URLSearchParams(window.location.search);
    const preselectedId = params.get("service");
    if (preselectedId) {
      const targetBtn = document.querySelector(`.product-card[data-id="${preselectedId}"] .js-order-btn`);
      if (targetBtn) {
        openModal(targetBtn.getAttribute("data-service-name"));
      }
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const lang = getSavedLang();
      const dict = TRANSLATIONS[lang];

      submitBtn.disabled = true;
      statusEl.className = "form-status";
      statusEl.textContent = dict.status_sending;

      const payload = {
        service: serviceInput.value.trim(),
        username: document.getElementById("order-username").value.trim(),
        phone: document.getElementById("order-contact").value.trim(),
        note: document.getElementById("order-note").value.trim()
      };

      try {
        const res = await fetch("/api/order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error("Network response error");

        const data = await res.json();
        const idSuffix = data.orderId ? ` (#${data.orderId})` : "";
        statusEl.textContent = `${dict.status_ok}${idSuffix}`;
        statusEl.classList.add("is-success");
        form.reset();
      } catch (err) {
        statusEl.textContent = dict.status_err;
        statusEl.classList.add("is-error");
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguageSwitcher();
    initMobileMenu();
    initRevealObserver();
    initCatalogFilter();
    initOrderModal();
  });
})();