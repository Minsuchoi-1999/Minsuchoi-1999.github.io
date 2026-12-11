(() => {
  const page = document.querySelector("[data-language-page]");
  const controls = page.querySelector("[data-language-controls]");
  const buttons = [...controls.querySelectorAll("[data-language]")];
  const content = page.querySelectorAll("[data-language-content]");
  const links = page.querySelectorAll("[data-language-link]");

  function showLanguage(language) {
    document.documentElement.lang = language;
    for (const item of content) {
      item.hidden = item.dataset.languageContent !== language;
    }
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    }
    for (const link of links) {
      const url = new URL(link.href);
      if (language === "ko") url.searchParams.set("lang", language);
      else url.searchParams.delete("lang");
      link.href = url.href;
    }
  }

  function readLanguage() {
    const url = new URL(window.location.href);
    const language = url.searchParams.get("lang");
    const fragment = document.getElementById(url.hash.slice(1));
    return language === "ko" || (language !== "en" && fragment?.dataset.languageContent === "ko") ? "ko" : "en";
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", button.dataset.language);
      const fragmentLanguage = document.getElementById(url.hash.slice(1))?.dataset.languageContent;
      if (fragmentLanguage && fragmentLanguage !== button.dataset.language) url.hash = "";
      window.history.replaceState(window.history.state, "", url);
      showLanguage(button.dataset.language);
    });
  }

  showLanguage(readLanguage());
  controls.hidden = false;
})();
