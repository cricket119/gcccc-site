/* =========================================================
   GCCCC · Interaction & rendering
   ========================================================= */
(function () {
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SVGNS = "http://www.w3.org/2000/svg";

  /* ---------------- i18n ---------------- */
  var I18N = window.GCCCC_I18N || { zh: {}, en: {} };
  var lang = localStorage.getItem("gcccc-lang") || (navigator.language && navigator.language.toLowerCase().indexOf("zh") === 0 ? "zh" : "zh");

  function t(key) {
    var d = I18N[lang] || {};
    return (key in d) ? d[key] : ((I18N.zh && I18N.zh[key]) || key);
  }

  function applyI18n() {
    document.documentElement.lang = (lang === "zh" ? "zh-CN" : "en");
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    // document title + meta description
    var titleKey = document.body.getAttribute("data-title-key") || "meta.title";
    document.title = t(titleKey);
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.desc"));
    // toggle buttons
    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-lang") === lang);
    });
    // re-render language-driven dynamic content
    renderDynamic();
  }

  function setLang(l) {
    lang = l;
    localStorage.setItem("gcccc-lang", l);
    applyI18n();
  }

  /* ---------------- inline icons ---------------- */
  var ICONS = {
    recover: '<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    counsel: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    gavel: '<path d="m14 13-7.5 7.5a2.1 2.1 0 0 1-3-3L11 10M14 13l3 3M14 13l3-3M8 7l3 3M8 7 5 4M8 7l3-3M17 16l3 3"/>',
    seal: '<circle cx="12" cy="9" r="6"/><path d="M9 14.5 8 22l4-2 4 2-1-7.5"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M20 14v.01M14 20v.01M20 20v.01M17 17v.01"/>',
    shield: '<path d="M12 2 4 5v6c0 5 3.5 8.5 8 11 4.5-2.5 8-6 8-11V5l-8-3Z"/>'
  };
  function svg(name, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  /* ---------------- map projection ---------------- */
  var MAP_W = 1000, MAP_H = 500;
  function project(lat, lng) {
    return { x: (lng + 180) / 360 * MAP_W, y: (90 - lat) / 180 * MAP_H };
  }

  /* ---------------- dynamic rendering (language aware) ---------------- */
  function L(o) { return lang === "zh" ? o.zh : o.en; }
  function LD(o, base) { return lang === "zh" ? o[base + "Desc"] && o.zhDesc : o.enDesc; }

  function renderDynamic() {
    renderServices();
    renderSteps("proc-steps", window.GCCCC_STEPS);
    renderRegions();
    renderNodeList();
    renderMapLabels();
  }

  function renderServices() {
    var host = document.getElementById("services-grid");
    if (!host) return;
    host.innerHTML = "";
    (window.GCCCC_SERVICES || []).forEach(function (s) {
      var el = document.createElement("article");
      el.className = "card";
      el.setAttribute("data-reveal", "");
      el.innerHTML =
        '<div class="ic">' + svg(s.icon) + '</div>' +
        '<h3>' + (lang === "zh" ? s.zh : s.en) +
        '<span class="en">' + (lang === "zh" ? s.en : s.zh) + '</span></h3>' +
        '<p>' + (lang === "zh" ? s.zhDesc : s.enDesc) + '</p>';
      host.appendChild(el);
    });
    observeReveal(host);
  }

  function renderSteps(id, steps) {
    var host = document.getElementById(id);
    if (!host) return;
    host.innerHTML = '<span class="line"></span>';
    (steps || []).forEach(function (s) {
      var el = document.createElement("div");
      el.className = "step";
      el.innerHTML = '<h4>' + (lang === "zh" ? s.zh : s.en) + '</h4>' +
        '<p>' + (lang === "zh" ? s.zhDesc : s.enDesc) + '</p>';
      host.appendChild(el);
    });
  }

  function renderRegions() {
    var host = document.getElementById("regions-grid");
    if (!host) return;
    host.innerHTML = "";
    (window.GCCCC_REGIONS || []).forEach(function (r) {
      var el = document.createElement("article");
      el.className = "card";
      el.setAttribute("data-reveal", "");
      el.innerHTML = '<h3>' + (lang === "zh" ? r.zh : r.en) +
        '<span class="en">' + (lang === "zh" ? r.en : r.zh) + '</span></h3>' +
        '<p>' + (lang === "zh" ? r.zhList : r.enList) + '</p>';
      host.appendChild(el);
    });
    observeReveal(host);
  }

  function renderNodeList() {
    var host = document.getElementById("node-list-grid");
    if (!host) return;
    host.innerHTML = "";
    (window.GCCCC_NODES || []).forEach(function (n) {
      var el = document.createElement("div");
      el.className = "node-item";
      el.innerHTML = '<span class="d' + (n.hub ? " hub" : "") + '"></span>' + (lang === "zh" ? n.zh : n.en);
      host.appendChild(el);
    });
  }

  function renderMapLabels() {
    document.querySelectorAll(".world .lbl").forEach(function (el) {
      var i = +el.getAttribute("data-i");
      var n = window.GCCCC_NODES[i];
      if (n) el.textContent = lang === "zh" ? n.zh : n.en;
    });
  }

  /* ---------------- world map (SVG nodes + links) ---------------- */
  function buildWorldMap() {
    var svgEl = document.getElementById("world-svg");
    if (!svgEl) return;
    var nodes = window.GCCCC_NODES || [];
    var hub = project(nodes[0].lat, nodes[0].lng); // China
    var frag = "";

    // graticule
    for (var la = -60; la <= 80; la += 20) {
      var y = project(la, 0).y;
      frag += '<line class="grat" x1="0" y1="' + y.toFixed(1) + '" x2="' + MAP_W + '" y2="' + y.toFixed(1) + '"/>';
    }
    for (var lo = -160; lo <= 160; lo += 20) {
      var x = project(0, lo).x;
      frag += '<line class="grat" x1="' + x.toFixed(1) + '" y1="0" x2="' + x.toFixed(1) + '" y2="' + MAP_H + '"/>';
    }

    // links from hub to each node
    nodes.forEach(function (n, i) {
      if (i === 0) return;
      var p = project(n.lat, n.lng);
      var mx = (hub.x + p.x) / 2;
      var my = (hub.y + p.y) / 2 - Math.abs(p.x - hub.x) * 0.16 - 20;
      frag += '<path class="link" data-i="' + i + '" d="M' + hub.x.toFixed(1) + ' ' + hub.y.toFixed(1) +
        ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + '"/>';
    });

    // nodes
    nodes.forEach(function (n, i) {
      var p = project(n.lat, n.lng);
      var r = n.hub ? 5 : 3.2;
      if (n.hub) {
        frag += '<circle class="halo" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="10">' +
          (reduceMotion ? "" : '<animate attributeName="r" values="6;16;6" dur="3s" repeatCount="indefinite"/>' +
            '<animate attributeName="opacity" values="0.5;0;0.5" dur="3s" repeatCount="indefinite"/>') + '</circle>';
      }
      frag += '<circle class="dot' + (n.hub ? " hub" : "") + '" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + r + '"/>';
      var anchor = p.x > MAP_W - 120 ? "end" : "start";
      var dx = anchor === "end" ? -8 : 8;
      frag += '<text class="lbl" data-i="' + i + '" x="' + (p.x + dx).toFixed(1) + '" y="' + (p.y + 3).toFixed(1) +
        '" text-anchor="' + anchor + '"></text>';
    });

    svgEl.insertAdjacentHTML("beforeend", frag);
    renderMapLabels();

    // hover reveals label; animate links into view
    svgEl.querySelectorAll(".dot").forEach(function (dot, idx) {
      var lbl = svgEl.querySelector('.lbl[data-i="' + idx + '"]');
      function show() { if (lbl) lbl.style.opacity = "1"; }
      function hide() { if (lbl && !window.GCCCC_NODES[idx].hub) lbl.style.opacity = "0"; }
      dot.addEventListener("mouseenter", show);
      dot.addEventListener("mouseleave", hide);
    });
    // hubs always labelled
    svgEl.querySelectorAll(".lbl").forEach(function (lbl) {
      if (window.GCCCC_NODES[+lbl.getAttribute("data-i")].hub) lbl.style.opacity = "1";
    });

    // reveal links when the map scrolls into view
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        svgEl.querySelectorAll(".link").forEach(function (lk, i) {
          var len = lk.getTotalLength ? lk.getTotalLength() : 300;
          if (reduceMotion) { lk.style.opacity = "0.7"; return; }
          lk.style.strokeDasharray = len;
          lk.style.strokeDashoffset = len;
          lk.style.opacity = "0.7";
          lk.animate(
            [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
            { duration: 1100, delay: 120 * i, easing: "ease-out", fill: "forwards" }
          );
        });
        io.disconnect();
      });
    }, { threshold: 0.25 });
    io.observe(svgEl);
  }

  /* ---------------- hero orbital globe ---------------- */
  function buildGlobe() {
    var g = document.getElementById("globe-svg");
    if (!g) return;
    var cx = 260, cy = 260;
    var frag = "";
    // concentric rings
    [90, 150, 210, 250].forEach(function (r) {
      frag += '<circle class="ring" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>';
    });
    // meridians (ellipses)
    [40, 100, 160].forEach(function (rx) {
      frag += '<ellipse class="ring" cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="250"/>';
    });
    frag += '<ellipse class="ring" cx="' + cx + '" cy="' + cy + '" rx="250" ry="90"/>';
    frag += '<ellipse class="ring" cx="' + cx + '" cy="' + cy + '" rx="250" ry="170"/>';

    // hub
    frag += '<circle class="hub" cx="' + cx + '" cy="' + cy + '" r="7"/>';
    frag += '<circle class="halo" fill="none" stroke="#D6B36A" cx="' + cx + '" cy="' + cy + '" r="12" opacity="0.6">' +
      (reduceMotion ? "" : '<animate attributeName="r" values="10;26;10" dur="3.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.6;0;0.6" dur="3.2s" repeatCount="indefinite"/>') +
      '</circle>';

    // orbiting nodes + arcs
    var N = 9;
    for (var i = 0; i < N; i++) {
      var ang = (i / N) * Math.PI * 2 - Math.PI / 2;
      var rr = 150 + (i % 3) * 45;
      var px = cx + Math.cos(ang) * rr;
      var py = cy + Math.sin(ang) * rr * 0.62;
      var mx = (cx + px) / 2, my = (cy + py) / 2 - 40;
      frag += '<path class="arc" d="M' + cx + ' ' + cy + ' Q' + mx.toFixed(0) + ' ' + my.toFixed(0) + ' ' + px.toFixed(0) + ' ' + py.toFixed(0) + '"/>';
      frag += '<circle class="node" cx="' + px.toFixed(0) + '" cy="' + py.toFixed(0) + '" r="4">' +
        (reduceMotion ? "" : '<animate attributeName="opacity" values="0.4;1;0.4" dur="' + (2.4 + i * 0.2).toFixed(1) + 's" repeatCount="indefinite"/>') +
        '</circle>';
    }
    g.insertAdjacentHTML("beforeend", frag);
    if (!reduceMotion) {
      g.style.animation = "spin 60s linear infinite";
    }
  }

  /* ---------------- starfield ---------------- */
  function starfield() {
    if (reduceMotion) return;
    var c = document.getElementById("starfield");
    if (!c) return;
    var ctx = c.getContext("2d");
    var stars = [];
    function resize() {
      c.width = window.innerWidth; c.height = window.innerHeight;
      stars = [];
      var n = Math.min(120, Math.floor(c.width * c.height / 14000));
      for (var i = 0; i < n; i++) {
        stars.push({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 1.3 + 0.2, a: Math.random(), s: Math.random() * 0.02 + 0.004 });
      }
    }
    function draw() {
      ctx.clearRect(0, 0, c.width, c.height);
      stars.forEach(function (st) {
        st.a += st.s; var op = 0.35 + Math.abs(Math.sin(st.a)) * 0.5;
        ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, 6.28);
        ctx.fillStyle = "rgba(214,179,106," + op.toFixed(2) + ")"; ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    resize(); draw();
    window.addEventListener("resize", resize);
  }

  /* ---------------- count-up ---------------- */
  function countUp() {
    var els = document.querySelectorAll("[data-count]");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, target = +el.getAttribute("data-count"), dur = 1400, start = 0, t0 = null;
        if (reduceMotion) { el.firstChild ? el.childNodes[0].nodeValue = target : el.textContent = target; io.unobserve(el); setPlus(el); return; }
        function tick(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1);
          var val = Math.floor(start + (target - start) * (1 - Math.pow(1 - p, 3)));
          el.childNodes[0].nodeValue = val;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    els.forEach(function (el) { io.observe(el); });
    function setPlus() {}
  }

  /* ---------------- reveal on scroll ---------------- */
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); } });
  }, { threshold: 0.12 });
  function observeReveal(scope) {
    (scope || document).querySelectorAll("[data-reveal]:not(.in)").forEach(function (el) { revealIO.observe(el); });
  }

  /* ---------------- nav ---------------- */
  function nav() {
    var n = document.querySelector(".nav");
    if (!n) return;
    function onScroll() { n.classList.toggle("scrolled", window.scrollY > 20); }
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

    var toggle = n.querySelector(".nav-toggle");
    if (toggle) toggle.addEventListener("click", function () { n.classList.toggle("open"); });
    n.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () { n.classList.remove("open"); });
    });

    // scroll-spy
    var links = Array.prototype.slice.call(n.querySelectorAll('.nav-links a[href^="#"]'));
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
    if (sections.length) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach(function (s) { spy.observe(s); });
    }
  }

  /* ---------------- forms ---------------- */
  function forms() {
    document.querySelectorAll("form[data-gcccc-form]").forEach(function (form) {
      form.setAttribute("novalidate", "");
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var ok = true;
        form.querySelectorAll("[data-required]").forEach(function (input) {
          var field = input.closest(".field") || input.closest(".consent");
          var val = (input.type === "checkbox") ? input.checked : input.value.trim();
          var bad = !val;
          if (!bad && input.type === "email") {
            bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
          }
          if (field) field.classList.toggle("invalid", bad);
          if (bad) ok = false;
        });
        var status = form.querySelector(".form-status");
        if (!ok) { if (status) { status.className = "form-status"; } return; }

        var btn = form.querySelector('button[type="submit"]');
        var label = btn ? btn.textContent : "";
        if (btn) { btn.disabled = true; btn.textContent = t("f.sending"); }

        // Static first release: no backend wired yet -> show success placeholder.
        // To go live, set data-endpoint="https://formspree.io/f/XXXX" on the <form>.
        var endpoint = form.getAttribute("data-endpoint");
        function done(success) {
          if (btn) { btn.disabled = false; btn.textContent = label; }
          if (status) {
            status.textContent = t(success ? "f.ok" : "f.bad");
            status.className = "form-status " + (success ? "ok" : "bad");
          }
          if (success) form.reset();
        }
        if (endpoint) {
          fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
            .then(function (r) { done(r.ok); }).catch(function () { done(false); });
        } else {
          setTimeout(function () { done(true); }, 600);
        }
      });
      // clear invalid state on input
      form.querySelectorAll("input, select, textarea").forEach(function (input) {
        input.addEventListener("input", function () {
          var f = input.closest(".field") || input.closest(".consent");
          if (f) f.classList.remove("invalid");
        });
      });
    });
  }

  /* ---------------- contact tabs ---------------- */
  function tabs() {
    var tabEls = document.querySelectorAll("[data-tab]");
    if (!tabEls.length) return;
    tabEls.forEach(function (tb) {
      tb.addEventListener("click", function () {
        var subj = tb.getAttribute("data-tab");
        tabEls.forEach(function (x) { x.classList.toggle("btn-primary", x === tb); x.classList.toggle("btn-ghost", x !== tb); });
        var sel = document.getElementById("contact-subject");
        if (sel) sel.value = subj;
      });
    });
  }

  /* ---------------- footer year ---------------- */
  function year() {
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------------- lang toggle wiring ---------------- */
  function langToggles() {
    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
  }

  /* ---------------- boot ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    buildGlobe();
    buildWorldMap();
    applyI18n();       // also triggers renderDynamic()
    langToggles();
    nav();
    forms();
    tabs();
    countUp();
    starfield();
    year();
    observeReveal(document);
  });
})();
