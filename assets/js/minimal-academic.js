(function () {
  var themeKey = "minimal-academic-theme";
  var languageKey = "minimal-academic-language";
  var root = document.documentElement;
  var storedTheme = window.localStorage.getItem(themeKey);
  var storedLanguage = window.localStorage.getItem(languageKey);

  if (storedTheme === "dark") {
    root.setAttribute("data-theme", "dark");
  }

  function setLanguage(language) {
    var next = language === "zh" ? "zh" : "en";
    var label = document.querySelector("[data-lang-label]");

    root.setAttribute("data-lang", next);
    root.setAttribute("lang", next === "zh" ? "zh-CN" : "en");
    window.localStorage.setItem(languageKey, next);

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      element.hidden = element.getAttribute("data-i18n") !== next;
    });

    if (label) {
      label.textContent = next === "zh" ? "EN" : "中";
    }
  }

  setLanguage(storedLanguage === "zh" ? "zh" : "en");

  var languageButton = document.querySelector(".lang-toggle");
  if (languageButton) {
    languageButton.addEventListener("click", function () {
      var next = root.getAttribute("data-lang") === "zh" ? "en" : "zh";
      setLanguage(next);
    });
  }

  var themeButton = document.querySelector(".theme-toggle");
  if (!themeButton) return;

  themeButton.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    if (next === "dark") {
      root.setAttribute("data-theme", "dark");
      window.localStorage.setItem(themeKey, "dark");
    } else {
      root.removeAttribute("data-theme");
      window.localStorage.setItem(themeKey, "light");
    }
  });
})();
