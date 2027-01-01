(() => {
  "use strict";
  const form = document.getElementById("llm-calc");
  if (!form) return;
  const num = (id) => {
    const el = document.getElementById(id);
    const v = el ? parseFloat(el.value) : NaN;
    return Number.isFinite(v) && v > 0 ? v : 0;
  };
  const fmt = (x) => {
    if (!Number.isFinite(x)) return "—";
    if (x === 0) return "0";
    if (x < 0.01) return x.toFixed(5).replace(/0+$/, "").replace(/\.$/, "");
    if (x < 1) return x.toFixed(3).replace(/0+$/, "").replace(/\.$/, "");
    return x.toFixed(2);
  };
  const render = () => {
    const inTok = num("calcIn"), outTok = num("calcOut");
    const pin = num("calcInPrice"), pout = num("calcOutPrice");
    const calls = num("calcCalls"), tasks = num("calcTasks");
    const perCall = inTok / 1e6 * pin + outTok / 1e6 * pout;
    const perTask = perCall * calls;
    const perMonth = perTask * tasks;
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = fmt(v); };
    set("calcCall", perCall);
    set("calcTask", perTask);
    set("calcMonth", perMonth);
  };
  form.addEventListener("input", render);
  form.addEventListener("submit", (e) => e.preventDefault());
  render();
})();
