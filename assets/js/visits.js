(() => {
  "use strict";
  if (location.origin !== "https://zhen-tan-dmml.github.io") return;

  const endpoint = document.currentScript.dataset.endpoint;
  const browserKey = "zt-browser";
  const lastLoadKey = "zt-visit-last-load";
  const optOutKey = "zt-no-visits";
  const options = { credentials: "omit", referrerPolicy: "no-referrer" };
  const privacySignal = navigator.globalPrivacyControl || navigator.doNotTrack === "1";

  function browserId() {
    if (localStorage.getItem(optOutKey) || privacySignal) return null;
    let id = localStorage.getItem(browserKey);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(browserKey, id);
    }
    return id;
  }

  async function approximateArea() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);
    try {
      const result = await fetch("https://get.geojs.io/v1/ip/geo.json", {
        ...options, signal: controller.signal, cache: "no-store", redirect: "error"
      });
      if (!result.ok) return "";
      const {country_code, region, city} = await result.json();
      if (!/^[A-Z]{2}$/.test(country_code)) return "";
      const name = value => typeof value === "string" && !value.includes("|") ? value.trim().slice(0, 80) : "";
      return "|" + [country_code, name(region), name(city)].join("|");
    } catch {
      return "";
    } finally {
      clearTimeout(timer);
    }
  }

  async function recordPage() {
    const id = browserId();
    if (!id) return;
    let zone = "";
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch {}
    async function send(area) {
      if (localStorage.getItem(optOutKey) || localStorage.getItem(browserKey) !== id) return;
      const result = await fetch(endpoint + "/api/visit", {
        ...options, method: "POST", body: id + "|" + zone + area, keepalive: true
      });
      if (result.ok && localStorage.getItem(browserKey) === id) localStorage.setItem(lastLoadKey, String(Date.now()));
    }
    const elapsed = Date.now() - Number(localStorage.getItem(lastLoadKey));
    if (elapsed >= 0 && elapsed < 1800000) return send("");

    // A reader may follow the move notice before the city lookup finishes.
    // Send once with a country/time-zone fallback when leaving immediately.
    let leaving = false;
    function onLeave() {
      leaving = true;
      send("").catch(() => {});
    }
    window.addEventListener("pagehide", onLeave, {once:true});
    const area = await approximateArea();
    window.removeEventListener("pagehide", onLeave);
    if (!leaving) await send(area);
  }

  async function countVisit() {
    // Serialize first visits so simultaneous tabs share a single lookup.
    if (navigator.locks) await navigator.locks.request(browserKey, recordPage);
    else await recordPage();
  }

  function setupPrivacy() {
    const button = document.getElementById("visit-preference");
    if (!button) return;
    function update() {
      button.disabled = Boolean(privacySignal);
      button.textContent = privacySignal ? "Counting disabled by your browser" :
        localStorage.getItem(optOutKey) ? "Allow counting in this browser" : "Stop counting this browser";
      button.hidden = false;
    }
    button.addEventListener("click", () => {
      if (localStorage.getItem(optOutKey)) localStorage.removeItem(optOutKey);
      else {
        localStorage.setItem(optOutKey, "1");
        localStorage.removeItem(browserKey);
        localStorage.removeItem(lastLoadKey);
      }
      update();
    });
    update();
  }

  function start() {
    if (document.visibilityState !== "visible" || document.prerendering) return;
    document.removeEventListener("visibilitychange", start);
    document.removeEventListener("prerenderingchange", start);
    // Analytics failures must never interfere with the academic site.
    countVisit().catch(() => {});
  }

  try { setupPrivacy(); } catch { /* No storage means no tracking. */ }
  document.addEventListener("visibilitychange", start);
  document.addEventListener("prerenderingchange", start);
  start();
})();
