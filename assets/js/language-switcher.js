(() => {
  const languages = {
    en: {
      label: "English",
      direction: "ltr",
      company: "Zarghuna Group",
      about: "About",
      subtitle: "Ideas Into Reality",
      motto: "Ideas Into Reality",
      search: "Search",
      caption: "Logo",
    },
    ps: {
      label: "پښتو",
      direction: "rtl",
      company: "زرغونه ګروپ",
      about: "زموږ په اړه",
      subtitle: "نظرونه په حقیقت اړول",
      motto: "نظرونه په حقیقت اړول",
      search: "لټون",
      caption: "نښان",
    },
    no: {
      label: "Norsk",
      direction: "ltr",
      company: "Zarghuna Group",
      about: "Om oss",
      subtitle: "Ideer blir til virkelighet",
      motto: "Ideer blir til virkelighet",
      search: "Søk",
      caption: "Logo",
    },
    fa: {
      label: "فارسی",
      direction: "rtl",
      company: "گروه زرغونه",
      about: "درباره ما",
      subtitle: "تبدیل ایده‌ها به واقعیت",
      motto: "تبدیل ایده‌ها به واقعیت",
      search: "جستجو",
      caption: "نشان",
    },
    zh: {
      label: "中文",
      direction: "ltr",
      company: "扎尔古纳集团",
      about: "关于我们",
      subtitle: "让创意成为现实",
      motto: "让创意成为现实",
      search: "搜索",
      caption: "标志",
    },
  };

  function applyLanguage(code) {
    const lang = languages[code] ? code : "en";
    const content = languages[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = content.direction;
    document.documentElement.setAttribute("data-site-language", lang);

    const desktopWordmark = document.getElementById("zarghuna-desktop-wordmark");
    if (desktopWordmark) {
      const regional = lang === "ps" || lang === "fa";
      desktopWordmark.src = regional
        ? desktopWordmark.dataset.regionalSrc
        : desktopWordmark.dataset.defaultSrc;
      desktopWordmark.alt = regional ? "Zarghuna زرغونه" : "Zarghuna Group";
      desktopWordmark.height = regional ? 59 : 43;
    }

    const mobileIcon = document.getElementById("zarghuna-mobile-icon");
    if (mobileIcon) {
      const regional = lang === "ps" || lang === "fa";
      mobileIcon.src = regional ? mobileIcon.dataset.regionalSrc : mobileIcon.dataset.defaultSrc;
      mobileIcon.alt = regional ? "زرغونه" : "Zarghuna Group";
    }

    const label = document.getElementById("current-language-label");
    if (label) label.textContent = content.label;

    const searchLabel = document.getElementById("search-label");
    if (searchLabel) searchLabel.textContent = content.search;

    const aboutLink = document.querySelector(
      '#navbarNav .navbar-nav > .nav-item a[href="/"], #navbarNav .navbar-nav > .nav-item a[href$="/"]',
    );
    if (aboutLink && aboutLink.textContent.trim().toLowerCase() === "about") {
      aboutLink.childNodes[0].textContent = content.about + " ";
    }

    document.querySelectorAll("[data-localized-company]").forEach((brand) => {
      brand.textContent = content.company;
    });

    const motto = document.getElementById("zarghuna-group-motto");
    if (motto) motto.textContent = content.motto;

    document.querySelectorAll("[data-localized-caption]").forEach((caption) => {
      caption.textContent = content.caption;
    });

    document.querySelectorAll("[data-language]").forEach((item) => {
      const isActive = item.getAttribute("data-language") === lang;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    try {
      localStorage.setItem("zarghuna-language", lang);
    } catch (error) {
      // Language selection still works when storage is unavailable.
    }
  }

  function initializeLanguageSwitcher() {
    const isPashtoPath = /^\/ps(?:\/|$)/.test(window.location.pathname);
    const isPersianPath = /^\/fa(?:\/|$)/.test(window.location.pathname);
    const isNorwegianPath =
      window.location.pathname === "/no" || window.location.pathname.startsWith("/no/");
    const isChinesePath =
      window.location.pathname === "/zh" || window.location.pathname.startsWith("/zh/");
    const isRegionalPath = isPashtoPath || isPersianPath || isNorwegianPath || isChinesePath;
    let selected = "en";

    try {
      const params = new URLSearchParams(window.location.search);
      selected = isPashtoPath
        ? "ps"
        : isPersianPath
          ? "fa"
          : isNorwegianPath
            ? "no"
            : isChinesePath
              ? "zh"
              : params.get("lang") || localStorage.getItem("zarghuna-language") || "en";

      // Keep each dedicated RTL translation under its own language prefix.
      if (
        !isRegionalPath &&
        (selected === "ps" || selected === "fa" || selected === "no" || selected === "zh")
      ) {
        try {
          localStorage.setItem("zarghuna-language", selected);
        } catch (error) {
          // Redirect to the selected language section even when storage is unavailable.
        }
        window.location.replace(
          selected === "ps" ? "/ps" : selected === "fa" ? "/fa" : selected === "no" ? "/no" : "/zh",
        );
        return;
      }
    } catch (error) {
      // Fall back to English when browser storage is unavailable.
    }

    applyLanguage(selected);

    document.querySelectorAll("[data-language]").forEach((item) => {
      item.addEventListener("click", () => {
        const nextLanguage = item.getAttribute("data-language");

        // Save the choice before navigating so the destination page
        // does not redirect back to the previously selected language.
        try {
          localStorage.setItem("zarghuna-language", nextLanguage);
        } catch (error) {
          // Navigation still works when browser storage is unavailable.
        }

        if (nextLanguage === "ps" && !isPashtoPath) {
          window.location.assign("/ps");
          return;
        }
        if (nextLanguage === "fa" && !isPersianPath) {
          window.location.assign("/fa");
          return;
        }
        if (nextLanguage === "no" && !isNorwegianPath) {
          window.location.assign("/no");
          return;
        }
        if (nextLanguage === "zh" && !isChinesePath) {
          window.location.assign("/zh");
          return;
        }
        if (nextLanguage === "en" && isRegionalPath) {
          window.location.assign("/");
          return;
        }
        applyLanguage(nextLanguage);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeLanguageSwitcher);
  } else {
    initializeLanguageSwitcher();
  }
})();
