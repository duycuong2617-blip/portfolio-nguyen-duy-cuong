/* ==========================================================
   Portfolio Kỹ thuật số — Nguyễn Duy Cường (25063062 · QHL4)
   Interactive features: particles, typing, scroll reveal,
   theme toggle, filters, filename builder, modals, PDF export
   ========================================================== */

(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // Quick Loader hide
  window.addEventListener("load", () => {
    setTimeout(() => {
      const loader = $("#loader");
      if (loader) loader.classList.add("hidden");
    }, 350);
  });

  // Fallback hide loader even if slow CDN
  setTimeout(() => {
    const loader = $("#loader");
    if (loader) loader.classList.add("hidden");
  }, 1800);

  // Toast
  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // Copy helper
  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallbackCopy(text, msg));
    } else {
      fallbackCopy(text, msg);
    }
  }
  function fallbackCopy(text, msg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(msg); } catch { showToast("Vui lòng sao chép thủ công."); }
    ta.remove();
  }

  // Theme Toggle (Dark default matching reference, Light optional)
  const themeBtn = $("#themeToggle");
  const savedTheme = localStorage.getItem("ndc_v2_theme") || "dark";
  if (savedTheme === "light") document.documentElement.setAttribute("data-theme", "light");

  function syncThemeIcon() {
    if (!themeBtn) return;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    themeBtn.innerHTML = isLight
      ? '<i class="fa-solid fa-moon"></i>'
      : '<i class="fa-solid fa-sun"></i>';
    themeBtn.setAttribute("title", isLight ? "Chuyển giao diện tối" : "Chuyển giao diện sáng");
  }
  syncThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (isLight) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("ndc_v2_theme", "dark");
      } else {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("ndc_v2_theme", "light");
      }
      syncThemeIcon();
    });
  }

  // Mobile Menu
  const hamburger = $("#hamburger");
  const navMenu = $("#navMenu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => navMenu.classList.toggle("open"));
    $$("a", navMenu).forEach((a) => a.addEventListener("click", () => navMenu.classList.remove("open")));
  }

  // Navbar scroll, progress bar, active section & back-to-top
  const navbar = $("#navbar");
  const progress = $("#scroll-progress");
  const btt = $("#back-to-top");
  const secIds = ["hero", "about", "skills", "projects", "workflow", "timeline", "reflection", "contact"];
  const secEls = secIds.map((id) => document.getElementById(id)).filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", y > 24);
    if (btt) btt.classList.toggle("visible", y > 400);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progress && maxScroll > 0) progress.style.width = Math.min(100, (y / maxScroll) * 100) + "%";

    let cur = secEls[0]?.id || "";
    for (const s of secEls) {
      if (s.getBoundingClientRect().top <= 140) cur = s.id;
    }
    $$(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + cur);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (btt) btt.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Typing Effect (Hero)
  const typingEl = $("#typingText");
  const phrases = [
    "Sinh viên Luật Kinh doanh · Lớp QHL4",
    "Trường Đại học Luật – ĐHQGHN",
    "Định hướng: Luật sư Tư vấn Doanh nghiệp",
    "Gym · Kỷ luật · LegalTech & AI có trách nhiệm"
  ];
  if (typingEl) {
    let pi = 0, ci = 0, deleting = false;
    function tick() {
      const text = phrases[pi];
      typingEl.textContent = deleting ? text.slice(0, ci--) : text.slice(0, ci++);
      let delay = deleting ? 32 : 58;
      if (!deleting && ci > text.length) { deleting = true; delay = 1750; }
      else if (deleting && ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; ci = 0; delay = 360; }
      setTimeout(tick, delay);
    }
    tick();
  }

  // Subtle Particles Canvas (matching reference vibe)
  const canvas = $("#particles-canvas");
  if (canvas && canvas.getContext && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let w, h, pts = [];
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(48, Math.floor((w * h) / 28000));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.8
      }));
    }
    resize();
    window.addEventListener("resize", resize);
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(6, 182, 212, 0.55)";
        ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - dist / 130) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  // Scroll Reveal
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Print / Export PDF
  $$(".js-print-pdf").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".dossier-article").forEach((a) => a.classList.remove("is-hidden"));
      $$(".filter-pill").forEach((p) => p.classList.toggle("active", p.dataset.filter === "all"));
      showToast("Đang mở hộp thoại in — chọn 'Lưu dưới dạng PDF' (A4)!");
      setTimeout(() => window.print(), 320);
    });
  });

  // Dossier filter pills & Project Card jump
  const filterPills = $$(".filter-pill");
  const articles = $$(".dossier-article");
  function activateDossier(filter, scrollToId) {
    filterPills.forEach((p) => p.classList.toggle("active", p.dataset.filter === filter));
    articles.forEach((a) => {
      a.classList.toggle("is-hidden", filter !== "all" && a.dataset.project !== filter);
    });
    if (scrollToId) {
      const target = document.getElementById(scrollToId);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      }
    }
  }
  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => activateDossier(pill.dataset.filter));
  });
  $$(".js-open-project").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.target;
      activateDossier(id, id);
    });
  });

  // Bài 1: Tree Explorer
  $$(".tree-folder-btn").forEach((btn) => {
    btn.addEventListener("click", () => btn.closest(".tree-node")?.classList.toggle("collapsed"));
  });
  $("#treeExpandAll")?.addEventListener("click", () => $$(".tree-node").forEach((n) => n.classList.remove("collapsed")));
  $("#treeCollapseAll")?.addEventListener("click", () => $$(".tree-node").forEach((n, i) => i > 0 && n.classList.add("collapsed")));

  // Bài 1: Filename Builder
  const fnIds = ["fnDate", "fnCourse", "fnType", "fnTopic", "fnVersion", "fnExt"];
  const fnResult = $("#fnResult");
  function stripVN(s) {
    return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
      .replace(/[^a-zA-Z0-9\s]/g, " ").trim().split(/\s+/).filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("");
  }
  function updateFn() {
    if (!fnResult) return;
    const d = ($("#fnDate")?.value || "2026-12-29").replace(/-/g, "");
    const c = ($("#fnCourse")?.value || "CNS101").toUpperCase();
    const t = ($("#fnType")?.value || "BT").toUpperCase();
    const topic = stripVN($("#fnTopic")?.value || "HopDongThuongMai") || "TaiLieu";
    const v = $("#fnVersion")?.value || "v1.0";
    const ext = $("#fnExt")?.value || "pdf";
    fnResult.textContent = `${d}_${c}_${t}_${topic}_${v}.${ext}`;
  }
  fnIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) { el.addEventListener("input", updateFn); el.addEventListener("change", updateFn); }
  });
  updateFn();
  $("#fnCopy")?.addEventListener("click", () => fnResult && copyText(fnResult.textContent, "Đã sao chép tên tệp chuẩn hóa!"));

  // Bài 2: Copy queries
  $$(".js-copy-query").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.closest(".query-card")?.querySelector(".query-code");
      if (code) copyText(code.textContent.trim(), "Đã sao chép truy vấn tìm kiếm!");
    });
  });

  // Bài 2: Filter 12 sources by rank
  const rankBtns = $$(".rank-btn");
  const sourceRows = $$(".source-row");
  rankBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const r = btn.dataset.rank;
      rankBtns.forEach((b) => b.classList.toggle("active", b === btn));
      sourceRows.forEach((row) => {
        const show = r === "all" || row.dataset.rankGroup === r;
        row.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Ensure bibliography opens cleanly before print
  window.addEventListener("beforeprint", () => {
    $$("details.bib-box").forEach((d) => d.setAttribute("open", "open"));
  });

  // Bài 3: Prompt comparison mode
  const pTabs = $$("[data-prompt-mode]");
  const pCompare = $("#promptCompare");
  pTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      pTabs.forEach((t) => t.classList.toggle("active", t === tab));
      if (!pCompare) return;
      pCompare.classList.remove("mode-basic", "mode-pro");
      if (tab.dataset.promptMode === "basic") pCompare.classList.add("mode-basic");
      if (tab.dataset.promptMode === "pro") pCompare.classList.add("mode-pro");
    });
  });

  // Bài 4: Kanban filter + detail modal
  const kFilter = $("#kanbanFilter");
  const kCards = $$(".k-card");
  if (kFilter) {
    kFilter.addEventListener("change", () => {
      const owner = kFilter.value;
      kCards.forEach((c) => c.classList.toggle("dimmed", owner !== "all" && c.dataset.owner !== owner));
    });
  }
  const taskModal = $("#taskModal");
  const taskModalBody = $("#taskModalBody");
  kCards.forEach((card) => {
    card.addEventListener("click", () => {
      if (!taskModal || !taskModalBody) return;
      taskModalBody.innerHTML = `
        <span class="badge badge-gold" style="margin-bottom:10px;">${card.dataset.status || ""}</span>
        <h3 style="margin-bottom:12px;">${card.dataset.title || ""}</h3>
        <div class="info-box" style="margin-bottom:12px;">
          <div><strong>Phụ trách:</strong> ${card.dataset.ownerLabel || ""}</div>
          <div><strong>Hạn hoàn thành:</strong> ${card.dataset.due || ""}</div>
          <div><strong>Đầu ra:</strong> ${card.dataset.deliverable || ""}</div>
        </div>
        <p style="font-size:0.88rem; color:var(--text-secondary);">${card.dataset.desc || ""}</p>
      `;
      taskModal.classList.add("open");
    });
  });

  // Poster Modal (Bài 5)
  const posterModal = $("#posterModal");
  const posterModalBody = $("#posterModalBody");
  $("#openPosterBtn")?.addEventListener("click", () => {
    const src = $("#posterArtifact");
    if (posterModal && posterModalBody && src) {
      posterModalBody.innerHTML = src.outerHTML;
      posterModal.classList.add("open");
    }
  });

  // Close Modals
  $$(".modal-backdrop").forEach((m) => {
    m.addEventListener("click", (e) => {
      if (e.target === m || e.target.closest(".js-close-modal")) m.classList.remove("open");
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $$(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
  });

  // Bài 6: Accordion
  $$(".acc-btn").forEach((btn) => {
    const item = btn.closest(".acc-item");
    btn.setAttribute("aria-expanded", item?.classList.contains("open") ? "true" : "false");
    btn.addEventListener("click", () => {
      if (!item) return;
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  const expBtn = $("#expandAllPrinciples");
  if (expBtn) {
    let allOpen = false;
    expBtn.addEventListener("click", () => {
      allOpen = !allOpen;
      $$(".acc-item").forEach((item) => {
        item.classList.toggle("open", allOpen);
        item.querySelector(".acc-btn")?.setAttribute("aria-expanded", allOpen ? "true" : "false");
      });
      expBtn.textContent = allOpen ? "Thu gọn tất cả" : "Mở rộng cả 7 nguyên tắc";
    });
  }
})();
