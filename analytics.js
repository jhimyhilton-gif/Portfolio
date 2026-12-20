/* Consent-gated analytics for jhimyhilton.com. No contact form values are sent. */
(function () {
  "use strict";
  var id = "G-WWMQX7G1C1";
  var key = "jhc_analytics_consent_v1";
  var es = document.documentElement.lang === "es";
  var choice = null, loaded = false;
  try { choice = localStorage.getItem(key); } catch (_) {}
  var copy = es ? { title:"Privacidad y estadísticas", info:"Con tu permiso, Google Analytics mide visitas y acciones del portafolio. Puedes rechazarlo y seguir navegando.", yes:"Aceptar estadísticas", no:"Rechazar", settings:"Preferencias de privacidad", policy:"Política de privacidad", saved:"Preferencia guardada." } : { title:"Privacy and analytics", info:"With your permission, Google Analytics measures portfolio visits and actions. You can decline and continue browsing.", yes:"Accept analytics", no:"Decline", settings:"Privacy preferences", policy:"Privacy policy", saved:"Preference saved." };
  function cleanLocation() { return location.origin + location.pathname; }
  function cleanReferrer() {
    if (!document.referrer) return "";
    try { var url = new URL(document.referrer); return url.origin === location.origin ? url.origin + url.pathname : url.origin + "/"; } catch (_) { return ""; }
  }
  function remember(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
  }
  function removeCookies() {
    document.cookie.split(";").forEach(function (pair) {
      var name = pair.split("=")[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) return;
      document.cookie = name + "=; Max-Age=0; path=/; SameSite=Lax; Secure";
      document.cookie = name + "=; Max-Age=0; path=/; domain=" + location.hostname + "; SameSite=Lax; Secure";
      document.cookie = name + "=; Max-Age=0; path=/; domain=jhimyhilton.com; SameSite=Lax; Secure";
    });
  }
  function enable() {
    if (loaded || choice !== "granted" || location.hostname !== "jhimyhilton.com") return;
    loaded = true;
    window["ga-disable-" + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {analytics_storage:"denied", ad_storage:"denied", ad_user_data:"denied", ad_personalization:"denied"});
    window.gtag("consent", "update", {analytics_storage:"granted", ad_storage:"denied", ad_user_data:"denied", ad_personalization:"denied"});
    window.gtag("js", new Date());
    window.gtag("config", id, {
      allow_google_signals:false, allow_ad_personalization_signals:false,
      page_location:cleanLocation(), page_referrer:cleanReferrer(), cookie_expires:15552000
    });
    var tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(tag);
  }
  function emit(name, params) {
    if (choice !== "granted" || !loaded || typeof window.gtag !== "function") return;
    window.gtag("event", name, Object.assign({page_location:cleanLocation(), language:es?"es":"en"}, params || {}));
  }
  // Fixed event names and categories only; never send target text, query strings, or form content.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var url;
    try { url = new URL(a.href, location.href); } catch (_) { return; }
    if (url.origin === location.origin && /\/Jhimy_Hilton_Resume\.pdf$/i.test(url.pathname)) emit("resume_download");
    else if (url.hostname === "www.linkedin.com" || url.hostname === "linkedin.com") emit("linkedin_click");
    else if (url.hostname === "github.com") emit("github_click");
    else if (a.closest(".lang-toggle")) emit("language_change", {target_language:es?"en":"es"});
    else if (url.origin === location.origin && /(?:sql-job-market-analysis|analisis-mercado-laboral-sql)\/?$/.test(url.pathname)) emit("project_click", {project_id:"sql_job_market_analysis"});
    else if (a.id === "freelanceQuote") emit("quote_click");
  });
  document.addEventListener("portfolio:contact-success", function () { emit("generate_lead", {method:"contact_form"}); });
  var settings = document.querySelector("[data-analytics-settings]");
  var banner = document.createElement("section");
  banner.className = "privacy-banner";
  banner.hidden = true;
  banner.setAttribute("aria-labelledby","privacy-banner-title");
  var heading = document.createElement("h2"); heading.id = "privacy-banner-title"; heading.textContent = copy.title;
  var p = document.createElement("p"); p.textContent = copy.info;
  var link = document.createElement("a"); link.href = es ? "/es/privacidad/" : "/privacy/"; link.textContent = copy.policy;
  var buttons = document.createElement("div"); buttons.className = "privacy-actions";
  var yes = document.createElement("button"); yes.type = "button"; yes.className = "btn btn-primary"; yes.textContent = copy.yes;
  var no = document.createElement("button"); no.type = "button"; no.className = "btn btn-ghost"; no.textContent = copy.no;
  var status = document.createElement("p"); status.setAttribute("role","status"); status.className = "privacy-status";
  buttons.append(no, yes); banner.append(heading,p,link,buttons,status); document.body.appendChild(banner);
  function show() { banner.hidden = false; yes.focus(); }
  function close() { banner.hidden = true; if (settings) settings.focus({preventScroll:true}); }
  yes.addEventListener("click", function () { remember("granted"); enable(); close(); });
  no.addEventListener("click", function () {
    remember("denied");
    window["ga-disable-" + id] = true;
    removeCookies();
    if (loaded) { location.reload(); return; }
    close();
  });
  if (settings) settings.addEventListener("click", show);
  if (choice === "granted") enable();
  else if (choice !== "denied") banner.hidden = false;
})();
