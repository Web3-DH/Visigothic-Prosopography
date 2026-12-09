/* Language switch shared by index.html and contribute.html.
   Choice order: ?lang= in the address, then the reader's saved choice, then English. */
(function () {
  const SUPPORTED = ["en", "es"];
  const KEY = "prosop-lang";
  const store = {
    get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} },
  };
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let lang = SUPPORTED.includes(fromUrl) ? fromUrl
           : SUPPORTED.includes(store.get()) ? store.get()
           : "en";
  const listeners = [];
  let STR = {};

  function t(key, vars) {
    const s = STR[key];
    let out = s ? (s[lang] ?? s.en) : key;
    if (vars) for (const [k, v] of Object.entries(vars)) out = out.split(`{${k}}`).join(v);
    return out;
  }

  // a link to another page of the site that carries the current language
  function link(base, params) {
    const q = new URLSearchParams(params || {});
    if (lang !== "en") q.set("lang", lang);
    const s = q.toString();
    return base + (s ? "?" + s : "");
  }

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    if (STR["doc.title"]) document.title = t("doc.title");
    document.querySelectorAll(".langswitch button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    // keep the choice when moving between the two pages, even where storage is unavailable
    document.querySelectorAll("a[data-base]").forEach(a => { a.href = link(a.dataset.base); });
  }

  function setLang(v) {
    if (!SUPPORTED.includes(v) || v === lang) return;
    lang = v; store.set(v);
    const u = new URL(location.href);
    if (v === "en") u.searchParams.delete("lang"); else u.searchParams.set("lang", v);
    history.replaceState(null, "", u);
    apply();
    listeners.forEach(f => f(lang));
  }

  document.addEventListener("click", ev => {
    const b = ev.target.closest(".langswitch button");
    if (b) setLang(b.dataset.lang);
  });

  window.I18N = {
    get lang() { return lang; },
    t, setLang, link,
    init(strings) { STR = strings; apply(); },
    onChange(f) { listeners.push(f); },
  };
})();
