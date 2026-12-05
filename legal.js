// Anti-clickjacking: GitHub Pages cannot send frame-ancestors, so refuse to be shown inside another site's frame.
if (window.top !== window.self) { try { window.top.location.replace(window.location.href); } catch (e) { document.documentElement.style.display = "none"; } }
// Legal pages: show the visitor's language (PT / EN / FR; other languages see English). Seller data from config.js.
(function () {
  const have = ["pt", "en", "fr"];
  let lang = new URLSearchParams(location.search).get("lang");
  try { lang = lang || localStorage.getItem("sentinela_lang"); } catch (e) {}
  if (!lang) lang = (navigator.language || "en").slice(0, 2).toLowerCase();
  if (!have.includes(lang)) lang = "en";
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-lang]").forEach(s => { s.hidden = s.dataset.lang !== lang; });
  const S = window.SITE || {};
  document.querySelectorAll(".mailto").forEach(a => {
    if (S.support_email) { a.textContent = S.support_email; a.href = "mailto:" + S.support_email; }
  });
  document.querySelectorAll("[data-seller]").forEach(el => {
    const v = (S.seller || {})[el.dataset.seller];
    if (v) { el.textContent = v; el.classList.remove("fill"); return; }
    if (el.dataset.seller === "company_number" || el.dataset.seller === "vat") {  // optional: not registered yet -> hide
      if (el.parentElement.tagName === "LI") { el.parentElement.hidden = true; return; }
      const prev = el.previousSibling;
      if (prev && prev.nodeType === 3) prev.textContent = prev.textContent.replace(/,\s*n[.ºo°]*\s*$/i, "");
      el.remove();
    }
  });
})();
