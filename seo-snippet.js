// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.divinelighttransformativehealing.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.divinelighttransformativehealing.com/","title_tag":"Transformative Healing & Energy Healing | Anna Clayton Healing","meta_description":"Experience Transformative Healing, Energy Healing and intuitive guidance for rapid personal growth, spiritual awakening and holistic health with Quantum Healer Anna Clayton."},{"page_url":"http://www.divinelighttransformativehealing.com/","title_tag":"Transformative Healing & Energy Healing | Anna Clayton Healing","meta_description":"Experience Transformative Healing, Energy Healing and intuitive guidance for rapid personal growth, spiritual awakening and holistic health with Quantum Healer Anna Clayton."},{"page_url":"https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-services","title_tag":"Remote Healing Sessions & Group Healing | Anna Clayton Healing","meta_description":"Book remote Transformative Healing sessions, Group Healing and animal energy healing for accelerated personal growth, spiritual awakening and profound emotional release."},{"page_url":"https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-about-anna","title_tag":"Quantum Healer & Energy Healing Expert | Anna Clayton Healing","meta_description":"Meet Quantum Healer Anna Clayton, an intuitive channel offering advanced energy healing, Reiki, mediumship and ascension-focused support for deep spiritual awakening."},{"page_url":"https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-praise","title_tag":"Transformative Healing Testimonials | Anna Clayton Healing","meta_description":"Read client praise for Transformative Healing with Anna Clayton, sharing stories of rapid personal growth, spiritual awakening and lasting emotional and energetic shifts."},{"page_url":"https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-media","title_tag":"Energy Healing Media & Publications | Anna Clayton Healing","meta_description":"Explore media features, podcast interviews and publications highlighting Quantum Healer Anna Clayton’s Transformative Healing, intuition and spiritual awakening work."},{"page_url":"https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-connect","title_tag":"Book Remote Healing Sessions & Group Healing | Anna Clayton","meta_description":"Schedule Remote Healing Sessions, Group Healing and animal energy healing with Quantum Healer Anna Clayton for holistic health, personal growth and spiritual awakening."},{"page_url":"https://www.divinelighttransformativehealing.com/policies","title_tag":"Policies for Transformative Healing Sessions | Anna Clayton","meta_description":"Review policies and disclaimers for Transformative Healing, Remote Healing Sessions and Group Healing with Quantum Healer and intuitive energy healer Anna Clayton."}],"keywords":["Transformative Healing","Quantum Healer","Energy Healing","Spiritual Awakening","Intuitive Guidance","Anna Clayton Healing","Holistic Health","Remote Healing Sessions","Group Healing","Personal Growth","Mediumship","Reiki","Psychic Reading","Ascension"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.divinelighttransformativehealing.com/#organization",
  "name": "Divine Light Transformative Healing LLC",
  "url": "https://www.divinelighttransformativehealing.com/",
  "description": "Divine Light Transformative Healing LLC offers distance energy healing and quantum healing sessions, group healings, animal remote healings, and mentoring, led by Lemurian Starseed, Quantum Healer, Divine Light Channel, and Ascension Guide Anna Clayton. Transformative Healing helps release karmic imprints, old stories, and inner blocks to awaken clarity, reclaim inner power, and align with the divine frequency of your soul.",
  "logo": "https://static.wixstatic.com/media/742d23_2fcff2737b014968bf602c30ebd0997c%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/742d23_2fcff2737b014968bf602c30ebd0997c%7Emv2.jpg",
  "image": [
    "https://static.wixstatic.com/media/742d23_71717c99fd49482d85899cfca807950d~mv2.jpg/v1/fill/w_228,h_234,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Best%20Logo.jpg",
    "https://static.wixstatic.com/media/742d23_41e45cc524a742d9bb0d59eb09d66939~mv2_d_1854_2789_s_2.jpg/v1/fill/w_262,h_313,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/742d23_41e45cc524a742d9bb0d59eb09d66939~mv2_d_1854_2789_s_2.jpg",
    "https://static.wixstatic.com/media/6d01f2f42aac4f98bdea4b98449d5e5e.jpg/v1/fill/w_497,h_453,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/6d01f2f42aac4f98bdea4b98449d5e5e.jpg"
  ],
  "founder": {
    "@type": "Person",
    "name": "Anna Clayton",
    "description": "Anna Clayton is a Lemurian Starseed, Quantum Healer, Divine Light Channel, and Ascension Guide with a Master's Degree in Transpersonal Psychology. She offers Transformative Healing sessions, group healings, animal remote healings, and mentoring to help clients release karmic imprints, clear inner blocks, and awaken to their true divine nature.",
    "jobTitle": "Lemurian Starseed, Quantum Healer, Divine Light Channel, Ascension Guide",
    "url": "https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-about-anna"
  },
  "sameAs": [
    "https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-services",
    "https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-about-anna",
    "https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-praise",
    "https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-media",
    "https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-connect"
  ],
  "areaServed": {
    "@type": "Place",
    "name": "Remote/Online"
  },
  "serviceArea": {
    "@type": "Place",
    "name": "Remote/Online"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Transformative Healing Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "90-Minute Individual Transformative Healing Session",
        "price": "275",
        "priceCurrency": "USD",
        "description": "Full-length 90-minute remote Transformative Healing session over Google Meet. The Divine works on you for as long as needed within the session to heal and release issues and blocks, with time to talk before and process after the healing.",
        "availability": "https://schema.org/InStock",
        "url": "https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-services"
      },
      {
        "@type": "Offer",
        "name": "60-Minute Individual Transformative Healing Mini-Session",
        "price": "185",
        "priceCurrency": "USD",
        "description": "60-minute remote Transformative Healing mini-session over Google Meet. A budget-friendly option for those who cannot do a full 90-minute session.",
        "availability": "https://schema.org/InStock",
        "url": "https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-services"
      },
      {
        "@type": "Offer",
        "name": "Package of Three 90-Minute Transformative Healing Sessions",
        "price": "675",
        "priceCurrency": "USD",
        "description": "Discounted package of three full-length 90-minute Transformative Healing sessions ($825 value). After purchase, scheduling is coordinated via email.",
        "availability": "https://schema.org/InStock",
        "url": "https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-services"
      },
      {
        "@type": "Offer",
        "name": "Remote Group Transformative Healing",
        "price": "33",
        "priceCurrency": "USD",
        "description": "Online Group Transformative Healing session including a recording. Group field allows deeper work on shared issues while each participant also receives individual healing.",
        "availability": "https://schema.org/InStock",
        "url": "https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-services"
      },
      {
        "@type": "Offer",
        "name": "Remote Animal Healing Session",
        "price": "175",
        "priceCurrency": "USD",
        "description": "Remote mini-session for animals, generally 45-60 minutes. Animal appears on camera at least for an introduction; owner must be present for the full healing.",
        "availability": "https://schema.org/InStock",
        "url": "https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-services"
      },
      {
        "@type": "Offer",
        "name": "Energy Healing Ability Workshop (Coming in 2026)",
        "price": "333",
        "priceCurrency": "USD",
        "description": "Workshop (coming in 2026) including a Group Transformative Healing, a Divine-given personal healing ability, and guided practice using the new healing gift for self-healing.",
        "availability": "https://schema.org/PreOrder",
        "url": "https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-services"
      }
    ]
  },
  "serviceType": [
    "Transformative Healing",
    "Quantum Healing",
    "Energy Healing",
    "Remote Group Healing",
    "Animal Remote Healing",
    "Spiritual Mentoring",
    "Ascension Guidance"
  ],
  "offers": {
    "@type": "Offer",
    "url": "https://www.divinelighttransformativehealing.com/divine-light-transformative-healing-connect",
    "priceCurrency": "USD",
    "priceSpecification": [
      {
        "@type": "UnitPriceSpecification",
        "name": "90-Minute Individual Transformative Healing Session",
        "price": 275,
        "priceCurrency": "USD"
      },
      {
        "@type": "UnitPriceSpecification",
        "name": "60-Minute Individual Transformative Healing Mini-Session",
        "price": 185,
        "priceCurrency": "USD"
      },
      {
        "@type": "UnitPriceSpecification",
        "name": "Package of Three 90-Minute Transformative Healing Sessions",
        "price": 675,
        "priceCurrency": "USD"
      },
      {
        "@type": "UnitPriceSpecification",
        "name": "Remote Group Healing",
        "price": 33,
        "priceCurrency": "USD"
      },
      {
        "@type": "UnitPriceSpecification",
        "name": "Animal Remote Healing Session",
        "price": 175,
        "priceCurrency": "USD"
      }
    ],
    "availability": "https://schema.org/InStock"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
