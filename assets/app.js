"use strict";
(function () {
  var DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  var I18N = DATA.I18N;
  var CASE_ORDER = DATA.CASE_ORDER;
  var CASE_DATA = DATA.CASE_DATA;
  var MANI = DATA.MANI;
  var ROT = DATA.ROT;
  var MARQUEE = DATA.MARQUEE;
  var SKILLS = DATA.SKILLS;
  var BIDI_PRESETS = DATA.BIDI_PRESETS;
  var applyStaticDomLang = DATA.applyStaticDomLang;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointerMQ = window.matchMedia("(hover: hover) and (pointer: fine)");
  var finePointer = finePointerMQ.matches;
  var hasGsap = typeof window.gsap !== "undefined";
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (hasGsap && window.Flip) gsap.registerPlugin(Flip);

  var lang = window.__initialLang || (document.documentElement.lang === "ar" ? "ar" : "en");
  function t(k) { return (I18N[lang] && I18N[lang][k] !== undefined) ? I18N[lang][k] : (I18N.en[k] || k); }

  /* ================= clipboard helper ================= */
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone, function () {
        if (fallbackCopy(text)) onDone();
      });
    } else if (fallbackCopy(text)) {
      onDone();
    }
  }

  /* ================= marquees (viewport-gated via IntersectionObserver) ================= */
  function buildTrack(track, items, itemClass, setClass) {
    while (track.firstChild) track.removeChild(track.firstChild);
    for (var copy = 0; copy < 2; copy++) {
      var setEl = document.createElement("div");
      setEl.className = setClass;
      if (copy === 1) setEl.setAttribute("aria-hidden", "true");
      items.forEach(function (it, i) {
        var sp = document.createElement("span");
        var isAr = /[\u0600-\u06FF]/.test(it);
        sp.className = itemClass + (isAr ? " ar" : "") +
          (itemClass === "skill-item" && i % 2 ? " solid" : "");
        sp.textContent = it;
        setEl.appendChild(sp);
      });
      track.appendChild(setEl);
    }
  }
  function renderMarquees() {
    buildTrack($("#heroMq"), MARQUEE[lang], "mq-item", "mq-set");
    buildTrack($("#skillRow1"), SKILLS[lang][0], "skill-item", "skill-set");
    buildTrack($("#skillRow2"), SKILLS[lang][1], "skill-item", "skill-set");
    marqueeLoops.forEach(function (l) { l.reset(); });
  }
  var scrollVel = 0;
  var marqueeLoops = [];
  function marqueeLoop(track, baseSpeed, dirSign) {
    var x = 0, half = 0, paused = false, inView = true;
    var host = track.parentElement;
    function reset() {
      half = track.scrollWidth / 2;
      x = dirSign < 0 ? 0 : -half;
      track.style.transform = "translate3d(" + x + "px,0,0)";
    }
    host.addEventListener("pointerenter", function () { paused = true; });
    host.addEventListener("pointerleave", function () { paused = false; });
    host.addEventListener("touchstart", function () { paused = true; }, { passive: true });
    host.addEventListener("touchend", function () { paused = false; }, { passive: true });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
      }, { rootMargin: "120px 0px" });
      io.observe(host);
    }
    return {
      reset: reset,
      update: function (dt) {
        if (!inView) return;
        if (!half) reset();
        if (!half) return;
        if (!paused) x += dirSign * (baseSpeed + Math.min(Math.abs(scrollVel) * 0.6, 14)) * dt;
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        track.style.transform = "translate3d(" + x + "px,0,0)";
      }
    };
  }

  /* ================= manifesto ================= */
  var maniTween = null, scrollReady = false;
  function renderMani() {
    var el = $("#maniText");
    while (el.firstChild) el.removeChild(el.firstChild);
    MANI[lang].forEach(function (w, i) {
      if (i > 0) el.appendChild(document.createTextNode(" "));
      var sp = document.createElement("span");
      sp.className = "w" + (w[1] ? " hl" : "");
      sp.textContent = w[0];
      el.appendChild(sp);
    });
  }
  function setupManifesto() {
    var words = $$("#maniText .w");
    if (maniTween) {
      if (maniTween.scrollTrigger) maniTween.scrollTrigger.kill();
      maniTween.kill();
      maniTween = null;
    }
    if (!hasGsap || !window.ScrollTrigger || reduced) {
      words.forEach(function (w) { w.style.opacity = 1; });
      return;
    }
    gsap.set(words, { opacity: 0.16 });
    maniTween = gsap.to(words, {
      opacity: 1, duration: 0.6, stagger: 0.45, ease: "none",
      scrollTrigger: {
        trigger: ".manifesto", start: "top top+=76", end: "bottom bottom-=8%",
        scrub: 0.6, invalidateOnRefresh: true
      }
    });
  }

  /* ================= bidi lab (grouped LTR runs + Unicode isolate copy) ================= */
  var ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  var BIDI_CTRL_RE = /[\u2066\u2067\u2068\u2069\u200E\u200F]/g;

  function cleanBiDiControls(text) {
    return String(text || "").replace(BIDI_CTRL_RE, "");
  }
  function isArabicHeavy(text) {
    var chars = Array.from(text.replace(/\s+/g, ""));
    if (!chars.length) return false;
    var arCount = 0;
    for (var i = 0; i < chars.length; i++) {
      if (ARABIC_RE.test(chars[i])) arCount++;
    }
    return (arCount / chars.length) > 0.30;
  }
  function isLtrToken(tok) {
    return /[A-Za-z0-9]/.test(tok) && !ARABIC_RE.test(tok);
  }
  function tokenizeBidiRuns(sentence) {
    var cleaned = cleanBiDiControls(sentence).trim();
    if (!cleaned) return [];
    var parts = cleaned.split(/\s+/).filter(Boolean).slice(0, 24);
    var runs = [];
    for (var i = 0; i < parts.length; i++) {
      var tok = parts[i];
      var foreign = isLtrToken(tok);
      var prev = runs.length ? runs[runs.length - 1] : null;
      if (foreign && prev && prev.foreign) {
        prev.text += " " + tok;
      } else {
        runs.push({ text: tok, foreign: foreign });
      }
    }
    return runs;
  }
  function formatBidiUnicode(runs) {
    var raw = runs.map(function (r) { return r.text; }).join(" ");
    if (!isArabicHeavy(raw)) return raw;
    var LRI = "\u2066", RLI = "\u2067", PDI = "\u2069";
    var inner = runs.map(function (r) {
      return r.foreign ? (LRI + r.text + PDI) : r.text;
    }).join(" ");
    return RLI + inner + PDI;
  }

  var bidiRuns = tokenizeBidiRuns(BIDI_PRESETS.message);
  var bidiFixed = false, bidiBusy = false, bidiCopyTimer = null;

  function renderBidiRuns(runs) {
    bidiRuns = runs;
    var box = $("#bidiSentence");
    while (box.firstChild) box.removeChild(box.firstChild);
    runs.forEach(function (run) {
      var span = document.createElement("span");
      span.className = "bw" + (run.foreign ? " foreign" : "");
      if (run.foreign) {
        span.setAttribute("dir", "ltr");
        span.setAttribute("lang", "en");
      }
      span.textContent = run.text;
      box.appendChild(span);
    });
    box.setAttribute("aria-label", runs.map(function (r) { return r.text; }).join(" "));
  }
  function renderBidiState() {
    $("#bidiBtnTxt").textContent = bidiFixed ? t("breakIt") : t("fixIt");
    var st = $("#bidiState");
    while (st.firstChild) st.removeChild(st.firstChild);
    st.appendChild(document.createTextNode(t(bidiFixed ? "stateFixedLead" : "stateBrokenLead")));
    var bold = document.createElement("b");
    bold.textContent = t(bidiFixed ? "stateFixedWord" : "stateBrokenWord");
    st.appendChild(bold);
    st.appendChild(document.createTextNode(t(bidiFixed ? "stateFixedTail" : "stateBrokenTail")));
    $("#bidiTag2").textContent = t("bidiDemoTag");
    var input = $("#bidiCustomInput");
    if (input) input.placeholder = t("bidiPlaceholder");
    var copyTxt = $("#bidiCopyTxt");
    if (copyTxt && !$("#bidiCopyBtn").classList.contains("copied")) {
      copyTxt.textContent = t("bidiCopy");
    }
  }
  function setBidi(fixed, animate) {
    var box = $("#bidiSentence");
    if (fixed === bidiFixed && animate) return;
    if (animate && hasGsap && window.Flip && !reduced && !bidiBusy) {
      bidiBusy = true;
      var state = Flip.getState("#bidiSentence .bw");
      bidiFixed = fixed;
      box.classList.toggle("fixed", fixed);
      renderBidiState();
      Flip.from(state, {
        duration: 1.0, ease: "power4.inOut", stagger: 0.03,
        onComplete: function () {
          bidiBusy = false;
          gsap.set("#bidiSentence .bw", { clearProps: "transform" });
        }
      });
      setTimeout(function () { bidiBusy = false; }, 1450);
    } else {
      bidiFixed = fixed;
      if (hasGsap) gsap.killTweensOf("#bidiSentence .bw");
      box.classList.toggle("fixed", fixed);
      $$("#bidiSentence .bw").forEach(function (el) { el.style.transform = ""; });
      renderBidiState();
    }
  }
  renderBidiRuns(bidiRuns);
  $("#bidiBtn").addEventListener("click", function () { setBidi(!bidiFixed, true); });
  $("#bidiCopyBtn").addEventListener("click", function () {
    var out = formatBidiUnicode(bidiRuns);
    var btn = $("#bidiCopyBtn"), txt = $("#bidiCopyTxt"), live = $("#bidiCopyStatus");
    copyText(out, function () {
      if (!bidiFixed) setBidi(true, true);
      clearTimeout(bidiCopyTimer);
      btn.classList.add("copied");
      txt.textContent = t("bidiCopied");
      live.textContent = t("bidiCopyAnnounce");
      bidiCopyTimer = setTimeout(function () {
        btn.classList.remove("copied");
        txt.textContent = t("bidiCopy");
        live.textContent = "";
      }, 2200);
    });
  });
  $$(".bidi-preset").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-preset");
      if (!BIDI_PRESETS[key]) return;
      $$(".bidi-preset").forEach(function (b) { b.classList.toggle("active", b === btn); });
      renderBidiRuns(tokenizeBidiRuns(BIDI_PRESETS[key]));
      setBidi(false, false);
      setTimeout(function () { setBidi(true, true); }, 260);
    });
  });
  $("#bidiCustomForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var raw = ($("#bidiCustomInput").value || "").trim();
    if (!raw) return;
    var runs = tokenizeBidiRuns(raw);
    if (!runs.length) return;
    $$(".bidi-preset").forEach(function (b) { b.classList.remove("active"); });
    renderBidiRuns(runs);
    setBidi(false, false);
    setTimeout(function () { setBidi(true, true); }, 240);
  });

  /* ================= rotator (zero-gap cross-slide) ================= */
  var rotIdx = 0, rotTimer = null, rotFront = "A";
  function rotStep() {
    var outEl = rotFront === "A" ? $("#rotA") : $("#rotB");
    var inEl = rotFront === "A" ? $("#rotB") : $("#rotA");
    rotIdx = (rotIdx + 1) % ROT[lang].length;
    inEl.textContent = ROT[lang][rotIdx];
    rotFront = rotFront === "A" ? "B" : "A";
    if (hasGsap && !reduced) {
      gsap.killTweensOf([outEl, inEl]);
      gsap.to(outEl, { yPercent: -110, opacity: 0, duration: 0.45, ease: "power3.in" });
      gsap.fromTo(inEl, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.52, ease: "power3.out", delay: 0.08 });
    } else {
      outEl.style.opacity = 0;
      inEl.style.opacity = 1;
      inEl.style.transform = "";
    }
  }
  function startRotator() {
    if (rotTimer) clearInterval(rotTimer);
    rotIdx = rotIdx % ROT[lang].length;
    var a = $("#rotA"), b = $("#rotB");
    a.textContent = ROT[lang][rotIdx];
    b.textContent = "";
    rotFront = "A";
    if (hasGsap) {
      gsap.killTweensOf([a, b]);
      gsap.set(a, { yPercent: 0, opacity: 1 });
      gsap.set(b, { yPercent: 110, opacity: 0 });
    } else {
      a.style.opacity = 1;
      b.style.opacity = 0;
    }
    if (!reduced) rotTimer = setInterval(rotStep, 2600);
  }

  /* ================= section index + active nav sync ================= */
  var currentSec = null;
  var navMap = { "02": "work", "03": "direction", "05": "journey", "06": "services", "07": "contact" };
  function updateSecIdx(sec) {
    if (!sec) return;
    currentSec = sec;
    var num = sec.getAttribute("data-sec");
    $("#secIdx").textContent = num + " — " + sec.getAttribute(lang === "ar" ? "data-sec-ar" : "data-sec-en");
    var activeKey = navMap[num] || "";
    $$("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === activeKey) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }

  /* ================= mobile menu drawer ================= */
  var menuBtn = $("#navMenuBtn"), mobileNav = $("#mobileNav");
  function setMobileMenu(open) {
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    mobileNav.hidden = !open;
  }
  menuBtn.addEventListener("click", function () {
    setMobileMenu(mobileNav.hidden);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !mobileNav.hidden) {
      setMobileMenu(false);
      menuBtn.focus();
    }
  });
  document.addEventListener("click", function (e) {
    if (!mobileNav.hidden && !mobileNav.contains(e.target) && !menuBtn.contains(e.target)) {
      setMobileMenu(false);
    }
  });

  /* ================= smooth anchor scrolling ================= */
  function scrollToTarget(selector) {
    setMobileMenu(false);
    var el = $(selector);
    if (!el) return;
    if (selector === "#top") { scrollTop(); return; }
    if (lenis) { lenis.start(); lenis.scrollTo(el, { offset: -76, duration: 1.0, force: true }); }
    else {
      var top = el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - 76;
      window.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" });
    }
  }
  $$('a[href^="#"]').forEach(function (a) {
    var href = a.getAttribute("href");
    if (!href || href === "#" || href === "#heroTitle") return;
    a.addEventListener("click", function (e) {
      e.preventDefault();
      scrollToTarget(href);
    });
  });

  /* ================= copy email + print portfolio buttons ================= */
  var copyTimer = null;
  $("#copyEmailBtn").addEventListener("click", function () {
    var email = "alhetar.sakhr@gmail.com";
    var btn = $("#copyEmailBtn"), txt = $("#copyEmailTxt"), live = $("#copyStatus");
    copyText(email, function () {
      clearTimeout(copyTimer);
      btn.classList.add("copied");
      txt.textContent = t("copiedEmail");
      live.textContent = t("copyAnnounce");
      copyTimer = setTimeout(function () {
        btn.classList.remove("copied");
        txt.textContent = t("copyEmail");
        live.textContent = "";
      }, 2200);
    });
  });
  var printBtn = $("#printPortfolioBtn");
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }

  /* ================= case study native <dialog> ================= */
  var caseDialog = $("#caseDialog");
  var activeCaseKey = "musaidi";
  var caseCopyTimer = null;

  function syncCaseUrl(key) {
    if (!/^https?:$/.test(location.protocol)) return;
    try {
      var url = new URL(location.href);
      if (key) url.searchParams.set("case", key);
      else url.searchParams.delete("case");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) {}
  }
  function updateCaseArrows() {
    var prevArr = $("#casePrevArr");
    var nextArr = $("#caseNextArr");
    if (prevArr) prevArr.textContent = lang === "ar" ? "→" : "←";
    if (nextArr) nextArr.textContent = lang === "ar" ? "←" : "→";
  }
  function renderCaseStudy(key) {
    var item = CASE_DATA[key];
    if (!item) return;
    activeCaseKey = key;
    var d = item[lang];
    $("#caseKicker").textContent = item.idx + " — " + d.status;
    var titleEl = $("#caseTitle");
    titleEl.textContent = d.title;
    titleEl.classList.toggle("latin-name", !!item.latinName);
    titleEl.setAttribute("lang", item.latinName ? "en" : lang);
    $("#caseSub").textContent = d.sub;

    var statsBox = $("#caseStats");
    if (statsBox) {
      while (statsBox.firstChild) statsBox.removeChild(statsBox.firstChild);
      (d.highlights || []).forEach(function (h) {
        var card = document.createElement("div");
        card.className = "cd-stat";
        var b = document.createElement("b");
        b.textContent = h.value;
        var sp = document.createElement("span");
        sp.textContent = h.label;
        card.appendChild(b);
        card.appendChild(sp);
        statsBox.appendChild(card);
      });
    }

    var mediaBox = $("#caseMedia");
    if (mediaBox) {
      while (mediaBox.firstChild) mediaBox.removeChild(mediaBox.firstChild);
      var media = d.media || [];
      if (media.length) {
        var grid = document.createElement("div");
        grid.className = "cd-media-grid" + (item.mediaLayout === "phones" ? " cd-media-phones" : "");
        media.forEach(function (m) {
          var fig = document.createElement("figure");
          fig.className = "cd-figure";
          var img = document.createElement("img");
          img.className = "cd-img";
          img.src = m.src;
          img.alt = m.alt;
          img.width = m.w;
          img.height = m.h;
          img.loading = "lazy";
          img.decoding = "async";
          fig.appendChild(img);
          if (m.caption) {
            var cap = document.createElement("figcaption");
            cap.textContent = m.caption;
            fig.appendChild(cap);
          }
          grid.appendChild(fig);
        });
        mediaBox.appendChild(grid);
        mediaBox.hidden = false;
      } else {
        mediaBox.hidden = true;
      }
    }

    $("#caseProblem").textContent = d.problem;
    var ul = $("#caseArch");
    while (ul.firstChild) ul.removeChild(ul.firstChild);
    d.arch.forEach(function (pt) {
      var li = document.createElement("li");
      li.textContent = pt;
      ul.appendChild(li);
    });
    var stackBox = $("#caseStack");
    while (stackBox.firstChild) stackBox.removeChild(stackBox.firstChild);
    d.stack.forEach(function (s) {
      var chip = document.createElement("span");
      chip.className = "cd-chip";
      chip.textContent = s;
      stackBox.appendChild(chip);
    });
    var linksBox = $("#caseLinks");
    while (linksBox.firstChild) linksBox.removeChild(linksBox.firstChild);
    if (d.links.length) {
      var arrGlyph = lang === "ar" ? "↖" : "↗";
      d.links.forEach(function (lk) {
        var a = document.createElement("a");
        a.className = "p-link";
        a.href = lk.href;
        a.target = "_blank";
        a.rel = "noopener";
        a.setAttribute("data-hover", "");
        a.appendChild(document.createTextNode(lk.label + " "));
        var arr = document.createElement("span");
        arr.className = "arr";
        arr.setAttribute("aria-hidden", "true");
        arr.textContent = arrGlyph;
        a.appendChild(arr);
        linksBox.appendChild(a);
      });
    } else {
      var note = document.createElement("span");
      note.className = "cd-note";
      note.textContent = t("cdPrivateNote");
      linksBox.appendChild(note);
    }
    $("#caseCloseBtn").setAttribute("aria-label", t("cdCloseAria"));
    var copyBtn = $("#caseCopyLinkBtn");
    var copyTxt = $("#caseCopyLinkTxt");
    if (copyBtn && copyTxt && !copyBtn.classList.contains("copied")) {
      copyTxt.textContent = t("cdCopyLink");
    }
    updateCaseArrows();
  }
  function openCaseStudy(key, syncUrl) {
    if (!CASE_DATA[key]) return;
    renderCaseStudy(key);
    if (syncUrl !== false) syncCaseUrl(key);
    if (typeof hideCursor === "function") hideCursor();
    if (lenis) lenis.stop();
    if (!caseDialog.open) caseDialog.showModal();
    $(".cd-body", caseDialog).scrollTop = 0;
  }
  function stepCaseStudy(delta) {
    var idx = CASE_ORDER.indexOf(activeCaseKey);
    var next = (idx + delta + CASE_ORDER.length) % CASE_ORDER.length;
    renderCaseStudy(CASE_ORDER[next]);
    syncCaseUrl(CASE_ORDER[next]);
    $(".cd-body", caseDialog).scrollTop = 0;
  }
  $$("[data-case]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openCaseStudy(btn.getAttribute("data-case"), true);
    });
  });
  $("#casePrevBtn").addEventListener("click", function () { stepCaseStudy(-1); });
  $("#caseNextBtn").addEventListener("click", function () { stepCaseStudy(1); });
  $("#caseCopyLinkBtn").addEventListener("click", function () {
    var shareUrl = location.origin + location.pathname + "?case=" + encodeURIComponent(activeCaseKey);
    var btn = $("#caseCopyLinkBtn"), txt = $("#caseCopyLinkTxt"), live = $("#caseCopyStatus");
    copyText(shareUrl, function () {
      clearTimeout(caseCopyTimer);
      btn.classList.add("copied");
      txt.textContent = t("cdCopiedLink");
      if (live) live.textContent = t("cdCopyLinkAnnounce");
      caseCopyTimer = setTimeout(function () {
        btn.classList.remove("copied");
        txt.textContent = t("cdCopyLink");
        if (live) live.textContent = "";
      }, 2200);
    });
  });
  caseDialog.addEventListener("keydown", function (e) {
    if (!caseDialog.open) return;
    var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable)) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepCaseStudy(lang === "ar" ? -1 : 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepCaseStudy(lang === "ar" ? 1 : -1);
    }
  });
  caseDialog.addEventListener("close", function () {
    caseDialog.returnValue = "";
    syncCaseUrl("");
    if (lenis) lenis.start();
  });
  /* Safari light-dismiss fallback for <dialog closedby="any"> */
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    var outside = function (e, d) {
      var r = d.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    var pressedOutside = false;
    caseDialog.addEventListener("pointerdown", function (e) { pressedOutside = outside(e, caseDialog); });
    caseDialog.addEventListener("pointerup", function (e) {
      if (pressedOutside && outside(e, caseDialog)) caseDialog.close();
    });
  }

  /* ================= language ================= */
  function syncLangUrl(next) {
    try { localStorage.setItem("sakhr_lang", next); } catch (e) {}
    try {
      if (/^https?:$/.test(location.protocol)) {
        var url = new URL(location.href);
        url.searchParams.delete("lang");
        var cleanHash = (url.hash === "#ar" || url.hash === "#en") ? "" : url.hash;
        var targetPath = next === "ar" ? "/ar/" : "/";
        history.replaceState(null, "", targetPath + url.search + cleanHash);
      } else {
        history.replaceState(null, "", location.pathname + location.search + (next === "ar" ? "#ar" : ""));
      }
    } catch (e) {}
  }
  function applyLang(next, keepScroll) {
    var y = window.scrollY || window.pageYOffset || 0;
    lang = next;
    applyStaticDomLang(lang);
    renderMarquees();
    renderMani();
    setBidi(bidiFixed, false);
    startRotator();
    updateSecIdx(currentSec || $("[data-sec]"));
    updateCaseArrows();
    if (caseDialog.open) renderCaseStudy(activeCaseKey);
    syncLangUrl(lang);
    if (scrollReady) {
      setupManifesto();
      if (hasGsap && window.ScrollTrigger) ScrollTrigger.refresh();
      if (keepScroll) {
        if (lenis) lenis.scrollTo(y, { immediate: true });
        window.scrollTo(0, y);
      }
    }
  }
  var flipping = false;
  function flipTo(next) {
    if (next === lang || flipping) return;
    if (typeof hideCursor === "function") hideCursor();
    setMobileMenu(false);
    if (!hasGsap || reduced) { applyLang(next, true); return; }
    flipping = true;
    var wipe = $("#wipe"), word = $("#wipeWord");
    word.textContent = next === "ar" ? "العربية" : "English";
    word.classList.toggle("latin", next === "en");
    var fromLeft = next === "ar";
    var applied = false;
    function doApply() { if (!applied) { applied = true; applyLang(next, true); } }
    setTimeout(doApply, 520);
    setTimeout(function () { flipping = false; wipe.style.transform = "scaleX(0)"; }, 1900);
    gsap.timeline({ onComplete: function () { flipping = false; } })
      .set(wipe, { transformOrigin: fromLeft ? "right center" : "left center" })
      .to(wipe, { scaleX: 1, duration: 0.45, ease: "power4.inOut" })
      .to(word, { opacity: 1, duration: 0.16 }, "-=.12")
      .add(doApply)
      .to(word, { opacity: 0, duration: 0.16, delay: 0.22 })
      .set(wipe, { transformOrigin: fromLeft ? "left center" : "right center" })
      .to(wipe, { scaleX: 0, duration: 0.48, ease: "power4.inOut" });
  }
  $("#langEn").addEventListener("click", function () { flipTo("en"); });
  $("#langAr").addEventListener("click", function () { flipTo("ar"); });

  /* ================= smooth scroll ================= */
  var lenis = null;
  if (!reduced && finePointer && typeof window.Lenis !== "undefined" && hasGsap && window.ScrollTrigger) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  function scrollTop() {
    setMobileMenu(false);
    if (lenis) { lenis.start(); lenis.scrollTo(0, { duration: 1.1, force: true }); }
    else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }

  /* ================= choreography (transform/opacity only) ================= */
  function heroIntro() {
    if (!hasGsap || reduced) return;
    var tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo("#heroLine1", { yPercent: 115 }, { yPercent: 0, duration: 0.85 })
      .fromTo("#heroLine2", { yPercent: 115 }, { yPercent: 0, duration: 0.85 }, "-=.68")
      .fromTo(".hero-meta > *", { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.52 }, "-=.58")
      .fromTo(".hero-side-col > *", { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: 0.58 }, "-=.46")
      .fromTo("header .bar > *", { y: -18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.52 }, "-=.56")
      .fromTo(".marquee", { opacity: 0 }, { opacity: 1, duration: 0.55 }, "-=.4");
  }
  function reveal(targets, fromVars, trigger, start) {
    var vars = {
      scrollTrigger: { trigger: trigger, start: start || "top 94%", once: true, fastScrollEnd: true }
    };
    for (var k in fromVars) vars[k] = fromVars[k];
    gsap.from(targets, vars);
  }
  function setupScroll() {
    if (!hasGsap || !window.ScrollTrigger) { scrollReady = true; return; }

    ScrollTrigger.create({
      onUpdate: function (self) { scrollVel = self.getVelocity() / 60; }
    });
    $$("[data-sec]").forEach(function (sec) {
      ScrollTrigger.create({
        trigger: sec, start: "top 55%", end: "bottom 55%",
        onToggle: function (self) { if (self.isActive) updateSecIdx(sec); }
      });
    });

    setupManifesto();
    if (reduced) { scrollReady = true; return; }

    gsap.to(".hero h1", {
      yPercent: 12, opacity: 0.25, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });

    reveal(".work-head h2", { yPercent: 45, opacity: 0, duration: 0.85, ease: "power4.out" }, ".work-head", "top 92%");

    var panels = $$(".panel");
    var mm = gsap.matchMedia();
    panels.forEach(function (panel, i) {
      var tl = gsap.timeline({
        scrollTrigger: { trigger: panel, start: "top 92%", once: true, fastScrollEnd: true }
      });
      tl.from(panel.querySelector(".p-index"), { y: 36, opacity: 0, duration: 0.55, ease: "power4.out" })
        .from(panel.querySelector(".p-name"), { yPercent: 26, opacity: 0, duration: 0.65, ease: "power4.out" }, "-=.45")
        .from(panel.querySelector(".p-sub"), { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" }, "-=.48")
        .from(panel.querySelector(".p-desc"), { y: 24, opacity: 0, duration: 0.55, ease: "power3.out" }, "-=.42")
        .from(panel.querySelector(".p-foot"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" }, "-=.4")
        .from(panel.querySelector(".p-mock"), { y: 28, opacity: 0, duration: 0.65, ease: "power3.out" }, "-=.55");

      var drawEls = $$(".draw", panel);
      drawEls.forEach(function (el) {
        try {
          var len = el.getTotalLength();
          el.style.strokeDasharray = len;
          el.style.strokeDashoffset = len;
        } catch (e) {}
      });
      ScrollTrigger.create({
        trigger: panel, start: "top 90%", once: true, fastScrollEnd: true,
        onEnter: function () {
          drawEls.forEach(function (el) {
            gsap.to(el, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" });
          });
        }
      });
      gsap.from($$(".fade-el", panel),
        {
          opacity: 0, y: 10, stagger: 0.05, duration: 0.45, ease: "power2.out",
          scrollTrigger: { trigger: panel, start: "top 90%", once: true, fastScrollEnd: true }
        });
      if (i > 0) {
        var prevPanel = panels[i - 1], prevScrim = prevPanel.querySelector(".p-scrim");
        mm.add("(min-height: 621px)", function () {
          var stackTl = gsap.timeline({
            scrollTrigger: { trigger: panel, start: "top bottom", end: "top top+=76", scrub: true, invalidateOnRefresh: true }
          });
          stackTl.to(prevPanel, { scale: 0.96, transformOrigin: "center top", ease: "none" }, 0);
          if (prevScrim) stackTl.to(prevScrim, { opacity: 0.42, ease: "none" }, 0);
        });
      }
    });

    ScrollTrigger.create({
      trigger: ".bidi-stage", start: "top 68%", once: true,
      onEnter: function () { setTimeout(function () { if (!bidiFixed) setBidi(true, true); }, 450); }
    });
    reveal(".bidi h2", { yPercent: 40, opacity: 0, duration: 0.85, ease: "power4.out" }, ".bidi", "top 92%");

    gsap.to("#jLineFill", {
      scaleY: 1, ease: "none",
      scrollTrigger: { trigger: ".j-track", start: "top 72%", end: "bottom 55%", scrub: 0.5 }
    });
    $$(".j-stop").forEach(function (stop) {
      reveal(stop, { y: 34, opacity: 0, duration: 0.75, ease: "power3.out" }, stop, "top 94%");
    });
    reveal(".journey h2", { yPercent: 40, opacity: 0, duration: 0.85, ease: "power4.out" }, ".journey", "top 92%");

    reveal(".services h2", { yPercent: 40, opacity: 0, duration: 0.85, ease: "power4.out" }, ".services", "top 92%");
    reveal(".srv-card", { y: 28, opacity: 0, stagger: 0.08, duration: 0.7, ease: "power3.out" }, ".srv-grid", "top 92%");

    reveal(".contact .big-line.outline", { xPercent: -6, opacity: 0, duration: 0.9, ease: "power4.out" }, ".contact", "top 92%");
    reveal(".contact .big-line.signal", { xPercent: 6, opacity: 0, duration: 0.9, ease: "power4.out" }, ".contact", "top 90%");
    reveal(".contact-links .magnet", { y: 32, opacity: 0, stagger: 0.08, duration: 0.7, ease: "power3.out" }, ".contact-links", "top 95%");

    scrollReady = true;
  }

  /* ================= cursor + magnetic (contact only; nav never moves) ================= */
  var hideCursor = function () {};
  if (hasGsap && !reduced) {
    var cursor = $("#cursor");
    var cx = gsap.quickTo(cursor, "x", { duration: 0.08, ease: "power2.out" });
    var cy = gsap.quickTo(cursor, "y", { duration: 0.08, ease: "power2.out" });
    var cursorShown = false;
    hideCursor = function () {
      cursorShown = false;
      cursor.style.opacity = "0";
      cursor.classList.remove("big");
    };
    window.addEventListener("pointermove", function (e) {
      if (!finePointerMQ.matches || (e.pointerType && e.pointerType !== "mouse") || caseDialog.open) {
        hideCursor();
        return;
      }
      if (!cursorShown) {
        cursorShown = true;
        gsap.set(cursor, { x: e.clientX, y: e.clientY });
        cursor.style.opacity = "1";
      }
      cx(e.clientX);
      cy(e.clientY);
    });
    document.addEventListener("pointerleave", hideCursor);
    document.addEventListener("pointercancel", hideCursor);
    document.addEventListener("visibilitychange", function () { if (document.hidden) hideCursor(); });
    window.addEventListener("blur", hideCursor);
    window.addEventListener("touchstart", hideCursor, { passive: true });
    window.addEventListener("resize", hideCursor);
    document.addEventListener("pointerover", function (e) {
      if (!finePointerMQ.matches || (e.pointerType && e.pointerType !== "mouse") || caseDialog.open) return;
      if (e.target && e.target.closest("[data-hover], a, button")) cursor.classList.add("big");
    });
    document.addEventListener("pointerout", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      var rel = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest("[data-hover], a, button") : null;
      if (!rel) cursor.classList.remove("big");
    });
    if (finePointer) {
      $$(".magnet").forEach(function (el) {
        el.addEventListener("pointermove", function (e) {
          if (!finePointerMQ.matches || (e.pointerType && e.pointerType !== "mouse")) return;
          var r = el.getBoundingClientRect();
          gsap.to(el, {
            x: (e.clientX - r.left - r.width / 2) * 0.25,
            y: (e.clientY - r.top - r.height / 2) * 0.25,
            duration: 0.4, ease: "power3.out"
          });
        });
        el.addEventListener("pointerleave", function () {
          gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,.45)" });
        });
      });
      var hx = gsap.quickTo("#heroLine2", "x", { duration: 0.9, ease: "power3" });
      $(".hero").addEventListener("pointermove", function (e) {
        if (!finePointerMQ.matches || (e.pointerType && e.pointerType !== "mouse")) return;
        hx((e.clientX / window.innerWidth - 0.5) * -22);
      });
    }
  }

  /* ================= boot ================= */
  applyStaticDomLang(lang);
  renderMani();
  renderBidiState();
  updateCaseArrows();
  renderMarquees();
  startRotator();
  updateSecIdx($("[data-sec]"));

  var booted = false;
  function boot() {
    if (booted) return;
    booted = true;
    setupScroll();
    if (hasGsap && !reduced) {
      marqueeLoops = [
        marqueeLoop($("#heroMq"), 1.1, -1),
        marqueeLoop($("#skillRow1"), 1.5, -1),
        marqueeLoop($("#skillRow2"), 1.5, 1)
      ];
      marqueeLoops.forEach(function (l) { l.reset(); });
      gsap.ticker.add(function (time, deltaMs) {
        var dt = Math.min(deltaMs / 16.7, 3);
        marqueeLoops.forEach(function (l) { l.update(dt); });
        scrollVel *= 0.92;
      });
    } else {
      $$("#maniText .w").forEach(function (w) { w.style.opacity = 1; });
    }
    if (hasGsap && window.ScrollTrigger) ScrollTrigger.refresh();
    /* Open deep-linked Case Study (?case=<key>) if present */
    if (window.__initialCase && CASE_DATA[window.__initialCase]) {
      openCaseStudy(window.__initialCase, false);
    }
  }

  var loader = $("#loader");
  var skipLoader = document.documentElement.classList.contains("loader-skip");
  if (reduced || !hasGsap || skipLoader) {
    loader.style.display = "none";
    boot();
    if (skipLoader && hasGsap && !reduced && !caseDialog.open) heroIntro();
  } else {
    if (lenis) lenis.stop();
    boot();
    var count = { v: 0 };
    var lifted = false;
    function lift() {
      if (lifted) return;
      lifted = true;
      try { sessionStorage.setItem("sakhr_seen", "1"); } catch (e) {}
      gsap.timeline()
        .to("#loader .l-name", { yPercent: -30, opacity: 0, duration: 0.22, ease: "power3.in" })
        .to(loader, {
          yPercent: -100, duration: 0.42, ease: "power4.inOut",
          onComplete: function () {
            loader.style.display = "none";
            if (lenis && !caseDialog.open) lenis.start();
          }
        }, "-=.06")
        .add(heroIntro, "-=.28");
    }
    gsap.to(count, {
      v: 100, duration: 0.38, ease: "power2.inOut",
      onUpdate: function () {
        $("#loadCount").textContent = Math.round(count.v);
        $("#loadBar").style.transform = "scaleX(" + (count.v / 100) + ")";
      }
    });
    var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    var minHold = new Promise(function (r) { setTimeout(r, 340); });
    var fontsCapped = Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 800); })]);
    Promise.all([minHold, fontsCapped]).then(function () { lift(); });
    fontsReady.then(function () {
      marqueeLoops.forEach(function (l) { l.reset(); });
      if (hasGsap && window.ScrollTrigger) ScrollTrigger.refresh();
    });
    setTimeout(function () {
      if (loader.style.display !== "none" && !lifted) {
        lifted = true;
        loader.style.display = "none";
        gsap.set("#heroLine1,#heroLine2,.hero-meta > *,.hero-side-col > *,header .bar > *,.marquee",
          { clearProps: "transform,opacity" });
        if (lenis && !caseDialog.open) lenis.start();
      }
    }, 1800);
  }

  /* Resize / rotation: refresh triggers and marquee widths once, debounced. */
  var resizeTimer = null;
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) setMobileMenu(false);
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      marqueeLoops.forEach(function (l) { l.reset(); });
      if (hasGsap && window.ScrollTrigger) ScrollTrigger.refresh();
    }, 180);
  });
  window.addEventListener("load", function () {
    marqueeLoops.forEach(function (l) { l.reset(); });
    if (hasGsap && window.ScrollTrigger) ScrollTrigger.refresh();
  });
})();
