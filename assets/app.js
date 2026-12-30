(() => {
  "use strict";
  const status = document.getElementById("live-status");
  const ru = document.documentElement.lang === "ru";

  document.querySelectorAll("[data-copy]").forEach((button) => {
    if (!navigator.clipboard || !window.isSecureContext) return;
    button.hidden = false;
    let timer;
    button.addEventListener("click", async () => {
      const source = document.getElementById(button.dataset.copy);
      if (!source) return;
      try {
        await navigator.clipboard.writeText(source.textContent || "");
        button.textContent = ru ? "Скопировано" : "Copied";
        if (status) status.textContent = button.textContent;
      } catch {
        button.textContent = ru ? "Ошибка" : "Failed";
        if (status) status.textContent = ru ? "Не удалось скопировать" : "Could not copy";
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.textContent = ru ? "Копировать" : "Copy";
      }, 2000);
    });
  });

  // Preserve the current section when switching languages.
  document.querySelectorAll('a[hreflang]').forEach((link) => {
    link.addEventListener("click", () => {
      if (window.location.hash) {
        const url = new URL(link.href);
        url.hash = window.location.hash;
        link.href = url.href;
      }
    });
  });
})();
