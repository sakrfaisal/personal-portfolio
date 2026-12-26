/* Synchronous head boot script: decide language before first paint without flashing. */
(function () {
  var r = document.documentElement;
  r.classList.add("js");
  var pageLang = r.getAttribute("data-page-lang") || "en";
  var hash = location.hash || "";
  var search = location.search || "";
  var params = null;
  try { params = new URLSearchParams(search); } catch (e) {}
  var qLang = params ? (params.get("lang") || "") : "";
  var qCase = params ? (params.get("case") || "") : "";
  var saved = "";
  try { saved = localStorage.getItem("sakhr_lang") || ""; } catch (e) {}

  var forceAr = /(^|[#&])ar($|&)/.test(hash) || qLang === "ar";
  var forceEn = /(^|[#&])en($|&)/.test(hash) || qLang === "en";
  var target = pageLang;

  if (forceAr) {
    target = "ar";
  } else if (forceEn) {
    target = "en";
  } else if (pageLang !== "ar" && saved === "ar") {
    target = "ar";
  }

  window.__initialLang = target;
  window.__initialCase = qCase;

  if (target !== pageLang) {
    r.lang = target;
    r.dir = target === "ar" ? "rtl" : "ltr";
    r.classList.add("lang-pending");
    document.title = target === "ar"
      ? "صخر الهتار — معرض أعمال"
      : "Sakhr Alhetar — Portfolio";
  }

  try {
    if (sessionStorage.getItem("sakhr_seen") === "1" || qCase) {
      r.classList.add("loader-skip");
    }
  } catch (e) {}
})();
