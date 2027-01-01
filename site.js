// Do not edit by hand
    const __d = JSON.parse(document.getElementById("landingPageData").textContent);
    const COPY = __d.copy;
    if (!COPY.en) COPY.en = COPY[__d.lang];
    const STORE_SOON_LABEL = __d.soon;
    const COPY_EMAIL_LABEL = __d.copyEmail;
    const STORE_ETA_COPY = __d.eta;
    const NAME_VARIANTS_ALL = __d.nameVariants;
const STORE_LINKS = {
      appStore: "https://apps.apple.com/app/alertlinkguard/id6760777059",
      googlePlay: "https://play.google.com/store/apps/details?id=com.glyphguard.offline",
      appGallery: "",
      xiaomiStore: "",
      galaxyStore: "",
      donate: "https://buy.stripe.com/cNibJ2gzv0fJabJbRp0Jq00",
      donateCrypto: "https://nowpayments.io/donation/glyphguard",
      donateCryptoSignup: "https://account.nowpayments.io/create-account?link_id=2260973027",
      donateLabel: "Stripe",
      donateCryptoLabel: "NOWPayments",
      privacyPolicy: "https://alertlinkguard.com/privacy-policy.html"
    };
    const STORES_COMING_SOON = true;
    const CARD_DONATIONS_ENABLED = false;
    const CRYPTO_DONATIONS_ENABLED = false;
    const STORE_BUTTON_IDS = ["appStoreLink", "googlePlayLink", "appGalleryLink", "xiaomiStoreLink", "galaxyStoreLink"];
    function copyEmailLabels() { return COPY_EMAIL_LABEL[storeSoonLang] || COPY_EMAIL_LABEL.en; }
    function initCopyEmail() {
      const button = document.getElementById("copyEmailButton");
      if (!button) return;
      const setLabel = (index) => {
        button.setAttribute("aria-label", copyEmailLabels()[index]);
        button.setAttribute("title", copyEmailLabels()[index]);
      };
      if (!button.classList.contains("copied")) setLabel(0);
      if (button.dataset.bound) return;
      button.dataset.bound = "1";
      button.addEventListener("click", async () => {
        const email = button.dataset.email;
        let done = false;
        try { await navigator.clipboard.writeText(email); done = true; } catch (_) {
          const area = document.createElement("textarea");
          area.value = email; area.setAttribute("readonly", ""); area.style.position = "fixed"; area.style.opacity = "0";
          document.body.appendChild(area); area.select();
          try { done = document.execCommand("copy"); } catch (__) { done = false; }
          area.remove();
        }
        if (!done) return;
        button.classList.add("copied");
        setLabel(1);
        setTimeout(() => { button.classList.remove("copied"); setLabel(0); }, 1800);
      });
    }
    function applyStoreEta() {
      const node = document.getElementById("storeEta");
      if (!node) return;
      if (!STORES_COMING_SOON) { node.hidden = true; return; }
      node.textContent = STORE_ETA_COPY[storeSoonLang] || STORE_ETA_COPY.en;
      node.hidden = false;
    }
    let storeSoonLang = "en";
    function applyStoresComingSoon(lang) {
      if (lang) storeSoonLang = lang;
      const label = STORE_SOON_LABEL[storeSoonLang] || STORE_SOON_LABEL.en;
      initCopyEmail();
      applyStoreEta();
      for (const id of ["donateCardLink", "donateCardFooterLink"]) {
        const node = document.getElementById(id);
        if (!node || CARD_DONATIONS_ENABLED) continue;
        node.style.display = "";
        node.removeAttribute("href");
        node.removeAttribute("target");
        node.classList.add("soon");
        node.setAttribute("aria-disabled", "true");
        node.setAttribute("data-soon", label);
      }
      for (const id of ["donateCryptoLink", "donateCryptoFooterLink"]) {
        const node = document.getElementById(id);
        if (!node || CRYPTO_DONATIONS_ENABLED) continue;
        node.disabled = true;
        node.classList.add("soon");
        node.setAttribute("aria-disabled", "true");
        node.setAttribute("data-soon", label);
      }
      if (!CRYPTO_DONATIONS_ENABLED) {
        for (const id of ["donateCryptoDonateModalLink", "donateCryptoSignupModalLink"]) {
          const node = document.getElementById(id);
          if (node) { node.removeAttribute("href"); node.style.display = "none"; }
        }
      }
      for (const id of STORE_BUTTON_IDS) {
        const node = document.getElementById(id);
        if (!node) continue;
        const badge = node.querySelector("[data-store-soon]");
        if (!STORES_COMING_SOON) {
          node.classList.remove("soon");
          if (badge) badge.hidden = true;
          continue;
        }
        node.style.display = "";
        node.classList.remove("disabled");
        node.classList.add("soon");
        node.removeAttribute("href");
        node.removeAttribute("target");
        node.setAttribute("role", "img");
        const name = node.querySelector(".store-name")?.textContent || "";
        node.setAttribute("aria-label", `${name} — ${label}`);
        if (badge) { badge.textContent = label; badge.hidden = false; }
      }
    }

    const APP_LANGS = ["en", "ru", "uk", "bg", "zh", "es", "fr", "ar", "pt", "de", "hi", "ko", "ja", "it", "tr", "id", "vi", "th", "pl", "nl", "sv", "no", "da", "cs", "ro", "hu", "fa", "ms"];
    const RTL_LANGS = new Set(["ar", "fa"]);

    const LANG_LABELS = {
      en: "English", ru: "Русский", uk: "Українська", bg: "Български", zh: "中文", es: "Español", fr: "Français", ar: "العربية",
      pt: "Português", de: "Deutsch", hi: "हिन्दी", ko: "한국어", ja: "日本語", it: "Italiano", tr: "Türkçe",
      id: "Bahasa Indonesia", vi: "Tiếng Việt", th: "ไทย", pl: "Polski", nl: "Nederlands", sv: "Svenska",
      no: "Norsk", da: "Dansk", cs: "Čeština", ro: "Română", hu: "Magyar", fa: "فارسی", ms: "Bahasa Melayu"
    };

    const PAGE_ROOT_NODE = typeof document === "undefined" ? null : document.documentElement;
    const PAGE_LANG = (PAGE_ROOT_NODE && PAGE_ROOT_NODE.getAttribute("data-page-lang")) || "";
    const SITE_ROOT = (PAGE_LANG && PAGE_ROOT_NODE.getAttribute("data-site-root")) || "./";

    const LANDING_ICON_LOCAL = SITE_ROOT + "icon-512.webp";
    const LANDING_ICON_ABS = new URL(SITE_ROOT + "site-icon-512.png?v=6", window.location.href).toString();
    const TAB_ICON = new URL(SITE_ROOT + "site-icon-192.png?v=7", window.location.href).toString();


    function normalizeLang(raw) {
      if (!raw || typeof raw !== "string") return "en";
      const normalized = raw.trim().toLowerCase();
      if (!normalized) return "en";
      if (APP_LANGS.includes(normalized)) return normalized;
      const base = normalized.split(/[-_]/)[0];
      return APP_LANGS.includes(base) ? base : "en";
    }

    function detectLang() {
      if (PAGE_LANG) return normalizeLang(PAGE_LANG);
      const fromQueryRaw = new URLSearchParams(window.location.search).get("lang");
      if (fromQueryRaw) {
        return normalizeLang(fromQueryRaw);
      }
      return normalizeLang(navigator.language || "en");
    }

    function setHref(id, href) {
      const node = document.getElementById(id);
      if (!node) return;
      const isPlaceholder = !href || href === "#" || (typeof href === "string" && href.includes("YOUR_"));
      if (isPlaceholder) {
        node.style.display = "none";
        return;
      }
      node.href = href;
      node.style.display = "";
      node.classList.remove("disabled");
    }

    function applyStoreLinks() {
      setHref("appStoreLink", STORE_LINKS.appStore);
      setHref("googlePlayLink", STORE_LINKS.googlePlay);
      setHref("appGalleryLink", STORE_LINKS.appGallery);
      setHref("xiaomiStoreLink", STORE_LINKS.xiaomiStore);
      setHref("galaxyStoreLink", STORE_LINKS.galaxyStore);
      setHref("donateCardLink", STORE_LINKS.donate);
      setHref("donateCardFooterLink", STORE_LINKS.donate);
      setHref("donateCryptoDonateModalLink", STORE_LINKS.donateCrypto);
      setHref("donateCryptoSignupModalLink", STORE_LINKS.donateCryptoSignup);
      applyLegalLinks();
      applyStoresComingSoon();
    }

    function applyLegalLinks() {
      const pages = { privacyPolicyLink: "./privacy-policy.html", termsOfUseLink: "./terms-of-use.html" };
      Object.entries(pages).forEach(([id, page]) => {
        if (PAGE_LANG) { setHref(id, page); return; }
        const address = new URL(page, window.location.href);
        address.searchParams.set("lang", normalizeLang(document.documentElement.lang));
        setHref(id, address.toString());
      });
    }

    function updateDonateModalCopy(lang) {
      const dict = COPY[normalizeLang(lang)] || COPY.en;
      const title = document.getElementById("donateModalTitle");
      const closeButton = document.getElementById("donateModalClose");
      if (title) title.textContent = dict.donateCryptoModalTitle || COPY.en.donateCryptoModalTitle;
      if (closeButton) closeButton.setAttribute("aria-label", dict.donateCryptoModalClose || COPY.en.donateCryptoModalClose || "Close");
    }

    function closeDonateModal() {
      const modal = document.getElementById("donateModal");
      if (!modal) return;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }

    function showDonateCryptoOptions(lang) {
      updateDonateModalCopy(lang);
      const modal = document.getElementById("donateModal");
      if (!modal) return;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }

    function isUsableDonateCardLink(value) {
      const raw = String(value || "").trim();
      if (!raw || raw === "#") return false;
      if (/^mailto:/i.test(raw)) return false;
      return /^https?:\/\//i.test(raw);
    }

    function openDonateCryptoOptions() {
      const lang = normalizeLang(detectLang());
      showDonateCryptoOptions(lang);
    }

    function setMetaContent(id, value) {
      const el = document.getElementById(id);
      if (!el || !value) return;
      el.setAttribute("content", value);
    }

    function applyLandingIconTargets() {
      const icons = { faviconPng: TAB_ICON, shortcutFavicon: TAB_ICON, appleTouchIcon: LANDING_ICON_ABS };

      Object.entries(icons).forEach(([id, href]) => {
        const node = document.getElementById(id);
        if (node) node.setAttribute("href", href);
      });

      const logoImage = document.getElementById("logoImage");
      if (logoImage) {
        logoImage.setAttribute("src", LANDING_ICON_LOCAL);
      }
    }


    function applyLang(lang) {
      const selectedLang = normalizeLang(lang);
      const dict = COPY[selectedLang] || COPY.en;
      applyStoresComingSoon(selectedLang);

      Object.assign(dict, window.AlertLinkGuardGallery?.getCopy(selectedLang) || {});

      const langSelect = document.getElementById("langSelect");
      if (langSelect) {
        langSelect.value = selectedLang;
        langSelect.setAttribute("aria-label", dict.langAria || dict.langLabel || "Language");
      }

      const langNameBadge = document.getElementById("langNameBadge");
      if (langNameBadge) {
        langNameBadge.textContent = LANG_LABELS[selectedLang] || dict.langLabel || selectedLang.toUpperCase();
      }

      const langPicker = document.querySelector(".lang-picker");
      if (langPicker) {
        langPicker.setAttribute("title", dict.langAria || dict.langLabel || "Language");
      }

      document.documentElement.lang = selectedLang;
      document.documentElement.dir = RTL_LANGS.has(selectedLang) ? "rtl" : "ltr";
      document.title = `${dict.title} - ${dict.pageTagline || COPY.en.pageTagline}`;
      setMetaContent("metaDescription", dict.subtitle);
      setMetaContent("metaOgDescription", dict.subtitle);
      setMetaContent("metaTwitterDescription", dict.subtitle);
      setMetaContent("metaKeywords", dict.keywords || COPY.en.keywords);
      updateStructuredData(selectedLang, dict);

      document.querySelectorAll("[data-i18n]").forEach((node) => {
        const key = node.getAttribute("data-i18n");
        const value = dict[key] || COPY.en[key];
        if (value) node.textContent = value;
      });

      document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
        const key = node.getAttribute("data-i18n-aria");
        const value = dict[key] || COPY.en[key];
        if (value) node.setAttribute("aria-label", value);
      });

      document.querySelectorAll("[data-i18n-alt]").forEach((node) => {
        const key = node.getAttribute("data-i18n-alt");
        const value = dict[key] || COPY.en[key];
        if (value) node.setAttribute("alt", value);
      });

      updateDonateModalCopy(selectedLang);

      const next = new URL(window.location.href);
      next.searchParams.set("lang", selectedLang);
      if (!PAGE_LANG) window.history.replaceState({}, "", next.toString());
      applyLegalLinks();
      window.__alertLinkGuardGallery?.refreshCopy();
    }

    function updateStructuredData(lang, dict) {
      const softwareSchema = document.getElementById("softwareSchema");
      const faqSchema = document.getElementById("faqSchema");
      const supportSchema = document.getElementById("supportSchema");
      const baseUrl = new URL("./", window.location.href).toString();
      const sameAs = STORES_COMING_SOON ? [] : [STORE_LINKS.appStore, STORE_LINKS.googlePlay, STORE_LINKS.appGallery].filter(Boolean);
      const softwareData = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "AlertLinkGuard",
        alternateName: NAME_VARIANTS_ALL,
        applicationCategory: "SecurityApplication",
        applicationSubCategory: dict.f2,
        operatingSystem: "iOS, Android",
        inLanguage: lang,
        description: dict.subtitle,
        url: baseUrl,
        image: LANDING_ICON_ABS,
        sameAs,
        downloadUrl: STORES_COMING_SOON ? [] : [STORE_LINKS.appStore, STORE_LINKS.googlePlay, STORE_LINKS.appGallery].filter(Boolean),
        keywords: dict.keywords || COPY.en.keywords,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          description: dict.pricingFreeDesc
        },
        featureList: [
          dict.f1,
          dict.f2,
          dict.f3,
          dict.f4,
          dict.f5 || COPY.en.f5,
          dict.f6 || COPY.en.f6,
          dict.adv1, dict.adv2, dict.adv3, dict.adv4, dict.adv5,
          dict.factLabel1,
          dict.factLabel2,
          dict.factLabel3,
          dict.factLabel4
        ].filter(Boolean),
        publisher: {
          "@type": "Organization",
          name: "AlertLinkGuard"
        }
      };
      const supportData = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "AlertLinkGuard",
        url: baseUrl,
        sameAs,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "alertlinkguard@gmail.com"
        },
        potentialAction: [
          {
            "@type": "DonateAction",
            name: dict.donateCard,
            target: STORE_LINKS.donate
          },
          {
            "@type": "DonateAction",
            name: dict.donateCryptoAria,
            target: STORE_LINKS.donateCrypto
          },
          {
            "@type": "RegisterAction",
            name: dict.donateCryptoSignup,
            target: STORE_LINKS.donateCryptoSignup
          }
        ].filter((item) => item.target)
      };
      const faqItems = [1, 2, 3, 4].map((index) => ({
        "@type": "Question",
        name: dict[`faqQ${index}`],
        acceptedAnswer: {
          "@type": "Answer",
          text: dict[`faqA${index}`]
        }
      }));
      const faqData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: lang,
        mainEntity: faqItems
      };
      if (softwareSchema) softwareSchema.textContent = JSON.stringify(softwareData, null, 2);
      if (faqSchema) faqSchema.textContent = JSON.stringify(faqData, null, 2);
      if (supportSchema) supportSchema.textContent = JSON.stringify(supportData, null, 2);
    }

    function buildLangSelector(selected) {
      const langSelect = document.getElementById("langSelect");
      if (!langSelect) return;

      langSelect.innerHTML = "";

      APP_LANGS.forEach((lang) => {
        const option = document.createElement("option");
        option.value = lang;
        option.textContent = LANG_LABELS[lang] || lang.toUpperCase();
        langSelect.appendChild(option);
      });

      langSelect.value = selected;
      langSelect.addEventListener("change", (event) => {
        if (PAGE_LANG) { window.location.assign(pageUrlForLang(event.target.value)); return; }
        applyLang(event.target.value);
      });
      if (PAGE_LANG) window.addEventListener("pageshow", () => { langSelect.value = selected; });
    }

    function pageUrlForLang(lang) {
      const selectedLang = normalizeLang(lang);
      const target = new URL(SITE_ROOT + (selectedLang === "en" ? "" : selectedLang + "/"), window.location.href);
      const params = new URLSearchParams(window.location.search);
      params.delete("lang");
      const query = params.toString();
      target.search = query ? "?" + query : "";
      target.hash = selectedLang === "en" ? "#en" : (window.location.hash === "#en" ? "" : window.location.hash);
      return target.toString();
    }

    function initGalleryCarousel() {
      window.AlertLinkGuardGallery?.init({
        translate: (key) => COPY[document.documentElement.lang]?.[key] || COPY.en[key]
      });
    }

    function initGalleryImageFallbacks() {
      document.querySelectorAll(".shot-image").forEach((image) => {
        const markMissing = () => {
          const card = image.closest(".shot-card");
          if (card) card.classList.add("shot-card--missing");
        };
        image.addEventListener("error", markMissing, { once: true });
        if (image.complete && image.naturalWidth === 0) markMissing();
      });
    }

    (async () => {
      const selected = detectLang();
      applyLandingIconTargets();
      buildLangSelector(selected);
      applyLang(selected);
      applyStoreLinks();
      initGalleryImageFallbacks();
      initGalleryCarousel();

      const donateModal = document.getElementById("donateModal");
      const donateModalClose = document.getElementById("donateModalClose");
      if (donateModal) {
        donateModal.addEventListener("click", (event) => {
          if (event.target === donateModal) closeDonateModal();
        });
      }
      if (donateModalClose) {
        donateModalClose.addEventListener("click", closeDonateModal);
      }
      document.getElementById("donateCryptoLink")?.addEventListener("click", openDonateCryptoOptions);
      document.getElementById("donateCryptoFooterLink")?.addEventListener("click", openDonateCryptoOptions);
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeDonateModal();
      });

      if (window.location.hash === "#support") {
        const scrollToSupport = () => {
          document.getElementById("support")?.scrollIntoView({ block: "center", behavior: "auto" });
        };
        document.getElementById("support")?.classList.add("support-donate-arrived");
        window.requestAnimationFrame(scrollToSupport);
        window.setTimeout(scrollToSupport, 250);
        window.setTimeout(scrollToSupport, 1200);
        window.addEventListener("load", scrollToSupport, { once: true });
      }
    })();
