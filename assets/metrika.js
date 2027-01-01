(() => {
  "use strict";
  const ID = 116748045;
  window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = 1 * new Date();
  if (!document.querySelector('script[src*="mc.yandex.ru/metrika/tag.js"]')) {
    const s = document.createElement("script");
    s.async = 1;
    s.src = "https://mc.yandex.ru/metrika/tag.js?id=" + ID;
    const first = document.getElementsByTagName("script")[0];
    if (first && first.parentNode) first.parentNode.insertBefore(s, first);
    else document.head.appendChild(s);
  }
  window.ym(ID, "init", {
    ssr: true,
    webvisor: true,
    clickmap: true,
    ecommerce: "dataLayer",
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true
  });
  // Goal: click on a link to the main site install page.
  document.addEventListener("click", (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href*="aiagentterminal.space"]') : null;
    if (a && window.ym) window.ym(ID, "reachGoal", "install_click");
  }, true);
})();
