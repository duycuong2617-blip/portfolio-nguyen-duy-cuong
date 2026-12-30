/* ==========================================================
   V6 — CREATIVE DESKTOP EXPERIENCE (Motion & Interaction Engine)
   GSAP 3.13 + ScrollTrigger + Lenis 1.3 + Reactive Canvas Mesh
   Zero quiz · Zero wizard · Zero fake chatbots · Zero bloat
   ========================================================== */
(function () {
  "use strict";
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";
  const hasST = typeof window.ScrollTrigger !== "undefined";
  if (hasGSAP && hasST) window.gsap.registerPlugin(window.ScrollTrigger);

  /* ---------- Toast & Clipboard ---------- */
  let tTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(tTimer);
    tTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); toast(msg || "Đã sao chép."); }
    catch {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(msg || "Đã sao chép."); } catch {}
      ta.remove();
    }
  }

  /* ---------- Theme (Midnight Aurora dark default / Digital Blue light) ---------- */
  const themeKey = "ndc_v6_theme";
  const themeBtn = document.getElementById("themeToggle");
  const sunSVG = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>';
  const moonSVG = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  let canvasColors = { line: "129, 140, 248", node: "34, 211, 238" };

  function syncCanvasColors() {
    const cs = getComputedStyle(document.documentElement);
    canvasColors.line = (cs.getPropertyValue("--canvas-line-rgb") || "129, 140, 248").trim();
    canvasColors.node = (cs.getPropertyValue("--canvas-node-rgb") || "34, 211, 238").trim();
  }
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    if (themeBtn) {
      themeBtn.innerHTML = t === "dark" ? sunSVG : moonSVG;
      themeBtn.setAttribute("aria-pressed", String(t === "light"));
      themeBtn.setAttribute("aria-label", t === "dark" ? "Chuyển sang Light Mode" : "Chuyển sang Dark Mode");
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#090E1A" : "#F5F7FC");
    syncCanvasColors();
  }
  setTheme(localStorage.getItem(themeKey) || localStorage.getItem("ndc_v5_theme") || "dark");
  themeBtn?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(themeKey, next);
    setTheme(next);
    if (hasGSAP && !reduced) {
      window.gsap.fromTo(themeBtn, { rotate: -35, scale: 0.9 }, { rotate: 0, scale: 1, duration: 0.42, ease: "back.out(2)" });
    }
  });

  /* ---------- Lenis Smooth Scroll + GSAP ScrollTrigger Sync ---------- */
  let lenis = null;
  if (!reduced && typeof window.Lenis !== "undefined") {
    lenis = new window.Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95
    });
    if (hasGSAP && hasST) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  // Smooth anchor scrolling (e.g. #gallery)
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -72, duration: 1.1 });
      else target.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
    });
  });

  /* ---------- Scroll Progress Line ---------- */
  const progressLine = document.getElementById("progressLine");
  if (progressLine) {
    const updateLine = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressLine.style.width = max > 0 ? Math.min(100, (window.scrollY / max) * 100) + "%" : "0%";
    };
    window.addEventListener("scroll", updateLine, { passive: true });
    updateLine();
  }

  /* ---------- Animated Sliding Nav Indicator ---------- */
  const navList = document.getElementById("navList");
  const navPill = document.getElementById("navPill");
  if (navList && navPill) {
    const activeLink = navList.querySelector('.nav-link[aria-current="page"]');
    const movePill = (el, instant) => {
      if (!el) return;
      const lr = navList.getBoundingClientRect();
      const er = el.getBoundingClientRect();
      const x = er.left - lr.left;
      const w = er.width;
      if (hasGSAP && !instant && !reduced) {
        window.gsap.to(navPill, { x, width: w, opacity: 1, duration: 0.42, ease: "power3.out" });
      } else {
        navPill.style.transform = `translate3d(${x}px,0,0)`;
        navPill.style.width = `${w}px`;
        navPill.style.opacity = "1";
      }
    };
    // Position cleanly after layout/fonts
    requestAnimationFrame(() => movePill(activeLink, true));
    document.fonts.ready.then(() => movePill(activeLink, true));
    window.addEventListener("resize", () => movePill(activeLink, true));
    navList.querySelectorAll(".nav-link").forEach((lnk) => {
      lnk.addEventListener("mouseenter", () => movePill(lnk, false));
    });
    navList.addEventListener("mouseleave", () => movePill(activeLink, false));
  }

  /* ---------- Cinematic Page Transition Curtain ---------- */
  const curtain = document.getElementById("pageCurtain");
  const curtainLbl = document.getElementById("curtainLabel");
  function revealPage() {
    if (!curtain) return;
    if (hasGSAP && !reduced) {
      curtain.classList.add("active");
      window.gsap.set(curtain, { yPercent: 0 });
      window.gsap.to(curtain, {
        yPercent: -100, duration: 0.48, ease: "power4.inOut", delay: 0.04,
        onComplete: () => curtain.classList.remove("active")
      });
    } else {
      curtain.classList.remove("active");
    }
  }
  if (curtain && sessionStorage.getItem("ndc_v6_transition") === "1" && !reduced && hasGSAP) {
    if (curtainLbl) curtainLbl.textContent = sessionStorage.getItem("ndc_v6_label") || document.title.split("—")[0].trim();
    sessionStorage.removeItem("ndc_v6_transition");
    revealPage();
  }
  window.addEventListener("pageshow", (ev) => {
    if (ev.persisted && curtain) curtain.classList.remove("active");
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || reduced || !hasGSAP || !curtain) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (a.target === "_blank" || a.hasAttribute("download") || a.hasAttribute("data-pdf")) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:") || href.endsWith(".pdf")) return;
    e.preventDefault();
    const label = a.dataset.curtain || a.querySelector("h3, strong, .idx-title")?.textContent?.trim() || a.textContent.trim().slice(0, 32);
    sessionStorage.setItem("ndc_v6_transition", "1");
    sessionStorage.setItem("ndc_v6_label", label);
    if (curtainLbl) curtainLbl.textContent = label;
    curtain.classList.add("active");
    window.gsap.fromTo(curtain, { yPercent: 100 }, {
      yPercent: 0, duration: 0.34, ease: "power4.inOut",
      onComplete: () => { window.location.href = a.href; }
    });
  });

  /* ---------- Interactive Ambient Canvas (p5aholic × Lusion style, light on iGPU) ---------- */
  const canvas = document.getElementById("ambientCanvas");
  if (canvas && !reduced) {
    const ctx = canvas.getContext("2d", { alpha: true });
    let cw = 0, ch = 0, dpr = 1, active = true;
    const mouse = { x: -999, y: -999, tx: -999, ty: -999 };
    const NODE_COUNT = 46;
    let nodes = [];
    let t = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cw = window.innerWidth;
      ch = window.innerHeight;
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!nodes.length) {
        nodes = Array.from({ length: NODE_COUNT }, () => ({
          x: Math.random() * cw,
          y: Math.random() * ch,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.22,
          r: 1.3 + Math.random() * 1.4
        }));
      }
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => { mouse.tx = e.clientX; mouse.ty = e.clientY; }, { passive: true });
    document.addEventListener("visibilitychange", () => { active = !document.hidden; });

    function draw() {
      if (active) {
        t += 0.0045;
        mouse.x += (mouse.tx - mouse.x) * 0.08;
        mouse.y += (mouse.ty - mouse.y) * 0.08;
        ctx.clearRect(0, 0, cw, ch);

        // Flowing parametric silk lines (3 subtle ribbons)
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          const baseY = ch * (0.28 + k * 0.24);
          for (let x = 0; x <= cw; x += 36) {
            const wave = Math.sin(x * 0.0032 + t * (1 + k * 0.35) + k * 1.7) * (24 + k * 10)
              + Math.cos(x * 0.0018 - t * 0.8 + k) * 14;
            const dMouse = Math.hypot(x - mouse.x, baseY + wave - mouse.y);
            const pull = dMouse < 220 ? ((220 - dMouse) / 220) * (mouse.y < baseY + wave ? -18 : 18) : 0;
            const y = baseY + wave + pull;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = `rgba(${canvasColors.line}, ${0.15 - k * 0.025})`;
          ctx.lineWidth = 1.15;
          ctx.stroke();
        }

        // Constellation nodes & cursor connections
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx; n.y += n.vy;
          if (n.x < -20) n.x = cw + 20; if (n.x > cw + 20) n.x = -20;
          if (n.y < -20) n.y = ch + 20; if (n.y > ch + 20) n.y = -20;

          // Subtle node-to-node threads
          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dist = Math.hypot(n.x - m.x, n.y - m.y);
            if (dist < 175) {
              ctx.beginPath();
              ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y);
              ctx.strokeStyle = `rgba(${canvasColors.line}, ${(1 - dist / 175) * 0.24})`;
              ctx.lineWidth = 0.9;
              ctx.stroke();
            }
          }
          // Cursor magnetic thread
          const dm = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (dm < 240) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y); ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${canvasColors.node}, ${(1 - dm / 240) * 0.42})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${canvasColors.node}, ${dm < 240 ? 0.88 : 0.56})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ---------- Cursor Spotlight + Hero 3D Parallax + Magnetic Buttons ---------- */
  const aura = document.getElementById("cursorAura");
  if (!reduced && hasGSAP) {
    if (aura) {
      const ax = window.gsap.quickTo(aura, "x", { duration: 0.65, ease: "power3.out" });
      const ay = window.gsap.quickTo(aura, "y", { duration: 0.65, ease: "power3.out" });
      window.addEventListener("pointermove", (e) => { ax(e.clientX); ay(e.clientY); }, { passive: true });
    }

    // Magnetic buttons
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.26;
        window.gsap.to(btn, { x: dx, y: dy, duration: 0.28, ease: "power2.out" });
      });
      btn.addEventListener("pointerleave", () => {
        window.gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.4)" });
      });
    });

    // Hero 3D Stage reactive Z-depth layers
    const heroStage = document.querySelector(".hero-stage");
    const heroCard = document.querySelector(".hero-card-3d");
    const floats = document.querySelectorAll(".hero-float");
    if (heroStage && heroCard) {
      heroStage.addEventListener("pointermove", (e) => {
        const r = heroStage.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        heroCard.style.setProperty("--hx", ((px + 0.5) * 100) + "%");
        heroCard.style.setProperty("--hy", ((py + 0.5) * 100) + "%");
        window.gsap.to(heroCard, { rotateY: px * 9, rotateX: -py * 7, duration: 0.45, ease: "power2.out" });
        floats.forEach((f, idx) => {
          const factor = idx === 0 ? -24 : 26;
          window.gsap.to(f, { x: px * factor, y: py * (factor * 0.7), duration: 0.5, ease: "power2.out" });
        });
      });
      heroStage.addEventListener("pointerleave", () => {
        window.gsap.to(heroCard, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" });
        floats.forEach((f) => window.gsap.to(f, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" }));
      });
    }

    // 3D Perspective Card Tilt & Spotlight on Gallery Cards
    document.querySelectorAll(".show-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
        window.gsap.to(card, { rotateY: px * 4.5, rotateX: -py * 3.8, y: -6, transformPerspective: 1100, duration: 0.35, ease: "power2.out" });
      });
      card.addEventListener("pointerleave", () => {
        window.gsap.to(card, { rotateY: 0, rotateX: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.55)" });
      });
    });
  }

  /* ---------- GSAP Choreography: Hero Entrance + ScrollTrigger ---------- */
  if (!reduced && hasGSAP) {
    const tl = window.gsap.timeline({ defaults: { ease: "power4.out" } });
    if (document.querySelectorAll(".hero-mask > span").length) {
      tl.from(".hero-kicker", { opacity: 0, y: 14, duration: 0.42 })
        .from(".hero-mask > span", { yPercent: 112, duration: 0.68, stagger: 0.08 }, "-=0.28")
        .from(".hero-sub, .hero-actions, .hero-scroll-cue", { opacity: 0, y: 18, duration: 0.52, stagger: 0.06 }, "-=0.38")
        .from(".hero-card-3d", { opacity: 0, scale: 0.95, y: 24, duration: 0.72 }, "-=0.62")
        .from(".hero-float", { opacity: 0, scale: 0.85, y: 14, duration: 0.52, stagger: 0.08 }, "-=0.42");
    } else if (document.querySelectorAll(".cs-hero .mask-line > span").length) {
      tl.from(".cs-kicker, .back-link", { opacity: 0, y: 12, duration: 0.45, stagger: 0.05 })
        .from(".cs-hero .mask-line > span", { yPercent: 112, duration: 0.78 }, "-=0.25");
      const panels = document.querySelectorAll(".cs-visual, .cs-aside, .reflection aside");
      if (panels.length) {
        tl.from(panels, { opacity: 0, y: 22, duration: 0.65, stagger: 0.1 }, "-=0.42");
      }
      if (document.querySelector(".skills")) {
        tl.from(".skills li", { opacity: 0, y: 18, duration: 0.5, stagger: 0.065 }, "-=0.55");
      }
    }

    if (hasST) {
      // Gallery staggered clip-path + lift reveal
      const cards = window.gsap.utils.toArray(".show-card");
      if (cards.length) {
        window.gsap.fromTo(cards,
          { opacity: 0, y: 42, clipPath: "inset(8% 0% 0% 0% round 20px)" },
          {
            opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 20px)",
            duration: 0.78, stagger: 0.09, ease: "power3.out",
            scrollTrigger: { trigger: "#showGrid", start: "top 86%", once: true }
          }
        );
      }
      // Subtle parallax on hero card when scrolling down
      if (document.querySelector(".hero-stage")) {
        window.gsap.to(".hero-stage", {
          yPercent: 11, ease: "none",
          scrollTrigger: { trigger: ".cine-hero", start: "top top", end: "bottom top", scrub: true }
        });
      }
      // Generic section scroll reveal
      window.gsap.utils.toArray('[data-gsap="fade"]').forEach((el) => {
        window.gsap.from(el, {
          opacity: 0, y: 26, duration: 0.72, ease: "power3.out",
          scrollTrigger: { trigger: el, start: el.matches(".roadmap") ? "top bottom" : "top 90%", once: true }
        });
      });
      // Journey list stagger
      const jRows = window.gsap.utils.toArray(".journey-rows li");
      if (jRows.length) {
        window.gsap.from(jRows, {
          opacity: 0, x: 24, duration: 0.6, stagger: 0.07, ease: "power3.out",
          scrollTrigger: { trigger: ".journey-rows", start: "top 88%", once: true }
        });
      }
    }
  }

  /* ---------- Gallery Grid / Index Toggle + Floating Preview Portal ---------- */
  const showGrid = document.getElementById("showGrid");
  const showIndex = document.getElementById("showIndex");
  const viewBtns = document.querySelectorAll("[data-view]");
  const floatPreview = document.getElementById("floatPreview");
  const floatImg = floatPreview?.querySelector("img");

  if (viewBtns.length && showGrid && showIndex) {
    // Preload preview images for zero-flash Index hover
    document.querySelectorAll(".idx-row[data-preview]").forEach((row) => {
      const pre = new Image(); pre.src = row.dataset.preview;
    });
    viewBtns.forEach((b) => b.addEventListener("click", () => {
      const mode = b.dataset.view;
      viewBtns.forEach((x) => x.classList.toggle("active", x === b));
      showGrid.classList.toggle("hidden", mode !== "grid");
      showIndex.classList.toggle("active", mode === "index");
      if (mode === "index" && hasGSAP && !reduced) {
        window.gsap.fromTo(".idx-row", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: "power3.out" });
      } else if (floatPreview) {
        floatPreview.style.opacity = "0";
      }
      if (hasST) window.ScrollTrigger.refresh();
    }));

    if (floatPreview && floatImg) {
      const fx = hasGSAP ? window.gsap.quickTo(floatPreview, "x", { duration: 0.35, ease: "power3.out" }) : null;
      const fy = hasGSAP ? window.gsap.quickTo(floatPreview, "y", { duration: 0.35, ease: "power3.out" }) : null;
      showIndex.addEventListener("pointermove", (e) => {
        const px = e.clientX + 26, py = e.clientY - 100;
        if (fx && fy) { fx(px); fy(py); }
        else floatPreview.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      });
      document.querySelectorAll(".idx-row").forEach((row) => {
        row.addEventListener("pointerenter", () => {
          const src = row.dataset.preview;
          if (src) floatImg.src = src;
          if (hasGSAP && !reduced) window.gsap.to(floatPreview, { opacity: 1, scale: 1, duration: 0.28, ease: "power2.out" });
          else { floatPreview.style.opacity = "1"; }
        });
        row.addEventListener("pointerleave", () => {
          if (hasGSAP && !reduced) window.gsap.to(floatPreview, { opacity: 0, scale: 0.84, duration: 0.22, ease: "power2.in" });
          else { floatPreview.style.opacity = "0"; }
        });
      });
    }
  }

  /* ---------- Modals: Lightbox, Template Zoom, PDF Viewer ---------- */
  let lastFocus = null;
  const pageRegions = document.querySelectorAll(".skip-link, header, main, footer");
  function modal(id, title) {
    let m = document.getElementById(id);
    if (!m) {
      m = document.createElement("div"); m.className = "modal-backdrop"; m.id = id;
      m.inert = true;
      m.setAttribute("aria-labelledby", id + "T");
      m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
      const dlg = document.createElement("div"); dlg.className = "modal-dialog";
      dlg.setAttribute("data-lenis-prevent", "");
      const hd = document.createElement("div"); hd.className = "modal-head";
      const st = document.createElement("strong"); st.id = id + "T"; st.textContent = title;
      const acts = document.createElement("div"); acts.id = id + "A"; acts.style.cssText = "display:flex;gap:8px;align-items:center;";
      const cl = document.createElement("button"); cl.type = "button"; cl.className = "btn btn-outline btn-sm js-close"; cl.textContent = "Đóng ×";
      acts.appendChild(cl); hd.append(st, acts);
      const bd = document.createElement("div"); bd.className = "modal-body"; bd.id = id + "B";
      dlg.append(hd, bd); m.appendChild(dlg); document.body.appendChild(m);
    }
    return m;
  }
  function openM(m) {
    lastFocus = document.activeElement;
    if (lenis) lenis.stop();
    pageRegions.forEach((region) => { region.inert = true; });
    m.inert = false;
    m.querySelector(".modal-dialog").scrollTop = 0;
    m.classList.add("open");
    m.querySelector(".js-close")?.focus();
  }
  function closeAll() {
    document.querySelectorAll(".modal-backdrop.open").forEach((m) => {
      m.classList.remove("open");
      m.inert = true;
      pageRegions.forEach((region) => { region.inert = false; });
      if (m.id === "pdfModal") { const b = document.getElementById("pdfModalB"); if (b) b.textContent = ""; }
    });
    if (lenis) lenis.start();
    if (lastFocus?.focus) lastFocus.focus();
    lastFocus = null;
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest(".js-close") || e.target.classList?.contains("modal-backdrop")) { closeAll(); return; }
    const cp = e.target.closest(".js-copy");
    if (cp) {
      const target = cp.dataset.copyTarget ? document.getElementById(cp.dataset.copyTarget) : null;
      const val = cp.dataset.copy || target?.textContent || "";
      if (val) copy(val.trim(), cp.dataset.msg || "Đã sao chép.");
      return;
    }
    const lb = e.target.closest("[data-lightbox]");
    if (lb) {
      const m = modal("lbModal", lb.dataset.title || "Minh chứng");
      document.getElementById("lbModalT").textContent = lb.dataset.title || "Minh chứng";
      const b = document.getElementById("lbModalB"); b.textContent = "";
      const im = document.createElement("img"); im.src = lb.dataset.lightbox; im.alt = lb.dataset.title || "Minh chứng";
      b.appendChild(im);
      if (lb.dataset.caption) { const p = document.createElement("p"); p.style.cssText = "margin-top:12px;font-size:0.86rem;"; p.textContent = lb.dataset.caption; b.appendChild(p); }
      openM(m); return;
    }
    const zt = e.target.closest("[data-zoom]");
    if (zt) {
      const src = document.getElementById(zt.dataset.zoom); if (!src) return;
      const m = modal("lbModal", zt.dataset.title || "Sản phẩm");
      document.getElementById("lbModalT").textContent = zt.dataset.title || "Sản phẩm";
      const b = document.getElementById("lbModalB"); b.textContent = "";
      const clone = src.cloneNode(true); clone.removeAttribute("id");
      clone.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
      b.appendChild(clone); openM(m); return;
    }
    const pv = e.target.closest("[data-pdf]");
    if (pv) {
      e.preventDefault();
      const url = pv.dataset.pdf, title = pv.dataset.title || "Xem PDF";
      const m = modal("pdfModal", title);
      document.getElementById("pdfModalT").textContent = title;
      const acts = document.getElementById("pdfModalA");
      acts.querySelectorAll(".pdf-ext").forEach((x) => x.remove());
      const a1 = document.createElement("a"); a1.className = "btn btn-primary btn-sm pdf-ext"; a1.href = url; a1.target = "_blank"; a1.rel = "noopener"; a1.textContent = "Mở tab mới ↗";
      const a2 = document.createElement("a"); a2.className = "btn btn-outline btn-sm pdf-ext"; a2.href = url; a2.download = ""; a2.textContent = "Tải xuống";
      acts.insertBefore(a2, acts.firstChild); acts.insertBefore(a1, acts.firstChild);
      const b = document.getElementById("pdfModalB"); b.textContent = "";
      const fr = document.createElement("iframe"); fr.className = "pdf-frame"; fr.src = url; fr.title = title;
      b.appendChild(fr); openM(m);
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });

  /* ---------- Bài 1 — 10-photo real evidence filmstrip ---------- */
  const shot = document.getElementById("bai1Shot");
  if (shot) {
    const photos = [
      ["../assets/bai1/step-01-tao-thu-muc.webp", "01 · 12:53 PM — Tạo thư mục D:\\ThucHanh_NguyenDuyCuong (đã làm mờ 3 thư mục cá nhân)."],
      ["../assets/bai1/step-02-tao-tep-ghichu.webp", "02 · 12:54 PM — Tạo tệp GhiChuQuanTrong.txt. (0 KB)."],
      ["../assets/bai1/step-03-doi-ten-tep.webp", "03 · 12:54 PM — Đổi tên thành GhiChu.txt. (0 KB)."],
      ["../assets/bai1/step-04-tao-thu-muc-tailieu.webp", "04 · 12:55 PM — Tạo thư mục con TaiLieu chứa GhiChuQuanTrong.txt."],
      ["../assets/bai1/step-05-danh-sach-3-muc.webp", "05 · 12:58 PM — Danh sách 3 mục: TaiLieu, DiChuyen.txt., GhiChuQuanTrong.txt."],
      ["../assets/bai1/step-06-di-chuyen-vao-tailieu.webp", "06 · 12:58 PM — Di chuyển DiChuyen.txt. vào trong TaiLieu."],
      ["../assets/bai1/step-07-menu-xoa-tep.webp", "07 · 12:59 PM — Menu Delete; WinRAR hiện .txt..rar (lỗi dư dấu chấm do ẩn đuôi tệp)."],
      ["../assets/bai1/step-08-xoa-vinh-vien.webp", "08 · 12:59 PM — Xác nhận xóa vĩnh viễn DiChuyen.txt. (0 bytes)."],
      ["../assets/bai1/step-09-recycle-bin-properties.webp", "09 · 1:02 PM — Recycle Bin → Properties (Origin: TaiLieu, nút Restore)."],
      ["../assets/bai1/step-10-khoi-phuc-thanh-cong.webp", "10 · 1:03 PM — Khôi phục thành công GhiChuQuanTrong.txt. về TaiLieu."]
    ];
    let i = 0;
    const cap = document.getElementById("bai1Cap"), zm = document.getElementById("bai1Zoom");
    const btns = Array.from(document.querySelectorAll(".film-btn"));
    const show = (k, animate) => {
      i = (k + photos.length) % photos.length;
      const [src, txt] = photos[i];
      if (animate && hasGSAP && !reduced) {
        window.gsap.fromTo(shot, { opacity: 0.35, scale: 0.985 }, { opacity: 1, scale: 1, duration: 0.28, ease: "power2.out" });
      }
      shot.src = src; shot.dataset.lightbox = src; shot.dataset.caption = txt; shot.alt = txt;
      if (zm) { zm.dataset.lightbox = src; zm.dataset.caption = txt; }
      if (cap) cap.textContent = txt;
      btns.forEach((b, idx) => b.classList.toggle("active", idx === i));
    };
    btns.forEach((b, idx) => b.addEventListener("click", () => show(idx, true)));
    document.getElementById("bai1Prev")?.addEventListener("click", () => show(i - 1, true));
    document.getElementById("bai1Next")?.addEventListener("click", () => show(i + 1, true));
    show(0, false);
  }

  // Filters, prompt tabs and disclosures change the positions of later sections.
  if (hasST && !reduced) {
    new ResizeObserver(() => window.ScrollTrigger.refresh()).observe(document.querySelector("main"));
  }

  /* ---------- Bài 2 — Source verification filter ---------- */
  const sBtns = document.querySelectorAll("[data-src-filter]");
  if (sBtns.length) {
    sBtns.forEach((b) => b.addEventListener("click", () => {
      const f = b.dataset.srcFilter;
      sBtns.forEach((x) => x.classList.toggle("active", x === b));
      document.querySelectorAll("tr[data-v]").forEach((tr) => tr.classList.toggle("is-hidden", f !== "all" && tr.dataset.v !== f));
    }));
  }

  /* ---------- Bài 3 — Prompt Comparison Viewer (clean, instant, copyable) ---------- */
  const pDataEl = document.getElementById("promptData");
  if (pDataEl) {
    const P = JSON.parse(pDataEl.textContent);
    let tk = "t1", mode = "compare";
    const single = document.getElementById("pvSingle"), diff = document.getElementById("pvDiff");
    const render = (animate) => {
      const t = P[tk];
      if (mode === "compare") {
        single.style.display = "none"; diff.style.display = "grid"; diff.textContent = "";
        ["v1", "v2", "v3"].forEach((k) => {
          const v = t.v[k];
          const col = document.createElement("div"); col.className = "pv-col" + (k === "v3" ? " best" : "");
          const hd = document.createElement("div"); hd.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;";
          const st = document.createElement("strong"); st.textContent = v.lbl;
          const cp = document.createElement("button"); cp.type = "button"; cp.className = "btn btn-outline btn-sm"; cp.textContent = "Copy";
          cp.addEventListener("click", () => copy(v.p, `Đã chép ${v.lbl}.`));
          hd.append(st, cp);
          const pre = document.createElement("pre"); pre.textContent = v.p;
          const nt = document.createElement("p"); nt.style.cssText = "font-size:0.8rem;margin-top:12px;"; nt.textContent = v.n;
          col.append(hd, pre, nt); diff.appendChild(col);
        });
        if (animate && hasGSAP && !reduced) {
          window.gsap.fromTo("#pvDiff .pv-col", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.34, stagger: 0.05, ease: "power2.out" });
        }
      } else {
        single.style.display = "block"; diff.style.display = "none";
        const v = t.v[mode];
        document.getElementById("pvLbl").textContent = v.lbl;
        document.getElementById("pvText").textContent = v.p;
        document.getElementById("pvNote").textContent = v.n;
        document.getElementById("pvCopy").onclick = () => copy(v.p, `Đã chép ${v.lbl}.`);
        if (animate && hasGSAP && !reduced) {
          window.gsap.fromTo(single, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" });
        }
      }
    };
    document.querySelectorAll("[data-pt]").forEach((b) => b.addEventListener("click", () => {
      tk = b.dataset.pt; document.querySelectorAll("[data-pt]").forEach((x) => x.classList.toggle("active", x === b)); render(true);
    }));
    document.querySelectorAll("[data-pm]").forEach((b) => b.addEventListener("click", () => {
      mode = b.dataset.pm; document.querySelectorAll("[data-pm]").forEach((x) => x.classList.toggle("active", x === b)); render(true);
    }));
    render(false);
  }
})();
