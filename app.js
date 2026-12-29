/* ==========================================================
   Portfolio Kỹ thuật số — Nguyễn Duy Cường (25063062 · QHL4)
   Lightweight, accessible, zero-dependency interaction script
   Graceful degradation: all core content readable without JS
   ========================================================== */

(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // ---------- Copy helper ----------
  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(msg))
        .catch(() => fallbackCopy(text, msg));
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
    try {
      document.execCommand("copy");
      showToast(msg);
    } catch {
      showToast("Không thể tự sao chép — vui lòng sao chép thủ công.");
    }
    ta.remove();
  }

  // ---------- Theme Toggle (Light default) ----------
  const THEME_KEY = "ndc_editorial_theme";
  const themeBtn = $("#themeToggle");
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  const sunSVG = '<svg class="ico ico-lg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
  const moonSVG = '<svg class="ico ico-lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>';

  function syncTheme() {
    if (!themeBtn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.innerHTML = isDark ? sunSVG : moonSVG;
    themeBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
    themeBtn.setAttribute("aria-label", isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối");
    themeBtn.setAttribute("title", isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối");
  }
  syncTheme();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem(THEME_KEY, "light");
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem(THEME_KEY, "dark");
      }
      syncTheme();
    });
  }

  // ---------- Mobile Menu ----------
  const menuBtn = $("#menuToggle");
  const navList = $("#navList");
  function setMenu(open) {
    if (!menuBtn || !navList) return;
    navList.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (menuBtn && navList) {
    menuBtn.addEventListener("click", () => setMenu(!navList.classList.contains("open")));
    $$("a", navList).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("click", (e) => {
      if (navList.classList.contains("open") && !navList.contains(e.target) && !menuBtn.contains(e.target)) {
        setMenu(false);
      }
    });
  }

  // ---------- Reading Progress & TOC Spy ----------
  const progressBar = $("#readProgress");
  const tocLinks = $$(".toc a[href^='#']");
  const tocTargets = tocLinks.map((a) => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);

  function onScroll() {
    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = max > 0 ? Math.min(100, (window.scrollY / max) * 100) + "%" : "0%";
    }
    if (tocTargets.length) {
      let curId = tocTargets[0].id;
      for (const el of tocTargets) {
        if (el.getBoundingClientRect().top <= 140) curId = el.id;
      }
      tocLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + curId));
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Print buttons ----------
  $$(".js-print").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("details.doc-details").forEach((d) => d.setAttribute("open", "open"));
      window.print();
    });
  });
  $$(".js-print-poster").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.body.classList.add("print-poster-only");
      window.print();
      setTimeout(() => document.body.classList.remove("print-poster-only"), 500);
    });
  });
  window.addEventListener("beforeprint", () => {
    $$("details.doc-details").forEach((d) => d.setAttribute("open", "open"));
  });

  // ---------- Modal Manager (focus trap & restore) ----------
  let lastTrigger = null;
  const focusableSel = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  function openModal(modal, triggerEl) {
    if (!modal) return;
    lastTrigger = triggerEl || document.activeElement;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    const closeBtn = $(".js-close-modal", modal);
    if (closeBtn) closeBtn.focus();
  }
  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
    lastTrigger = null;
  }

  $$(".modal-backdrop").forEach((m) => {
    m.addEventListener("click", (e) => {
      if (e.target === m || e.target.closest(".js-close-modal")) closeModal(m);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMenu(false);
      $$(".modal-backdrop.open").forEach(closeModal);
    }
    if (e.key === "Tab") {
      const openM = $(".modal-backdrop.open");
      if (!openM) return;
      const items = $$(focusableSel, openM);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // ---------- Generic Image Lightbox ----------
  const lightbox = $("#lightboxModal");
  const lightboxBody = $("#lightboxBody");
  const lightboxTitle = $("#lightboxTitle");

  $$("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!lightbox || !lightboxBody) return;
      lightboxBody.textContent = "";
      const img = document.createElement("img");
      img.src = btn.dataset.lightbox;
      img.alt = btn.dataset.alt || "Ảnh minh chứng phóng to";
      lightboxBody.appendChild(img);
      if (btn.dataset.caption) {
        const cap = document.createElement("p");
        cap.style.marginTop = "12px";
        cap.style.fontSize = "0.9rem";
        cap.textContent = btn.dataset.caption;
        lightboxBody.appendChild(cap);
      }
      if (lightboxTitle) lightboxTitle.textContent = btn.dataset.title || "Xem ảnh minh chứng";
      openModal(lightbox, btn);
    });
  });

  // Clone element into modal WITHOUT duplicate IDs (e.g., Poster / Infographics)
  $$("[data-zoom-template]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = document.getElementById(btn.dataset.zoomTemplate);
      if (!lightbox || !lightboxBody || !src) return;
      lightboxBody.textContent = "";
      const clone = src.cloneNode(true);
      clone.removeAttribute("id");
      $$("[id]", clone).forEach((el) => el.removeAttribute("id"));
      lightboxBody.appendChild(clone);
      if (lightboxTitle) lightboxTitle.textContent = btn.dataset.title || "Xem toàn màn hình";
      openModal(lightbox, btn);
    });
  });

  // ---------- Generic Copy Buttons ----------
  $$("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (target) copyText(target.textContent.trim(), btn.dataset.copyMsg || "Đã sao chép vào bộ nhớ tạm.");
    });
  });
  $$(".js-copy-text").forEach((btn) => {
    btn.addEventListener("click", () => {
      const container = btn.closest(".query-card, .prompt-card, .copy-wrap");
      const code = container ? $(".query-code, .prompt-pre, .copy-src", container) : null;
      if (code) copyText(code.textContent.trim(), btn.dataset.copyMsg || "Đã sao chép nội dung.");
    });
  });

  // ---------- Bài 1: Tree Explorer ----------
  $$(".tree-folder-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const node = btn.closest(".tree-node");
      if (!node) return;
      const collapsed = node.classList.toggle("collapsed");
      btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
    });
  });
  $("#treeExpandAll")?.addEventListener("click", () => {
    $$(".tree-node").forEach((n) => {
      n.classList.remove("collapsed");
      $(".tree-folder-btn", n)?.setAttribute("aria-expanded", "true");
    });
  });
  $("#treeCollapseAll")?.addEventListener("click", () => {
    $$(".tree-node").forEach((n, i) => {
      if (i > 0) {
        n.classList.add("collapsed");
        $(".tree-folder-btn", n)?.setAttribute("aria-expanded", "false");
      }
    });
  });

  // ---------- Bài 1: Filename Builder + Validation ----------
  const fnResult = $("#fnResult");
  const fnBox = $("#fnOutputBox");
  const fnMsg = $("#fnMsg");
  const fnInputs = ["fnDate", "fnCourse", "fnType", "fnTopic", "fnVersion", "fnExt"];

  function stripVN(str) {
    return str.normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d").replace(/Đ/g, "D")
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .trim().split(/\s+/).filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join("");
  }

  function updateFilename() {
    if (!fnResult) return;
    const rawDate = $("#fnDate")?.value || "";
    const today = new Date();
    const fallbackDate = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`;
    const d = rawDate ? rawDate.replace(/-/g, "") : fallbackDate;
    const c = ($("#fnCourse")?.value || "VNU1001").toUpperCase();
    const t = ($("#fnType")?.value || "BT").toUpperCase();
    const rawTopic = $("#fnTopic")?.value || "";
    const v = $("#fnVersion")?.value || "v1.0";
    const ext = ($("#fnExt")?.value || "pdf").toLowerCase().replace(/^\.+/, "");

    const warnings = [];
    if (/[\\/:*?"<>|]/.test(rawTopic)) {
      warnings.push('Tên gốc chứa ký tự không hợp lệ trên Windows (\\ / : * ? " < > |) — đã tự động loại bỏ.');
    }
    if (/\.\s*$/.test(rawTopic)) {
      warnings.push("Tránh dấu chấm thừa cuối tên tệp (giống lỗi .txt. trong ảnh thực hành).");
    }

    const topic = stripVN(rawTopic) || "TaiLieu";
    const filename = `${d}_${c}_${t}_${topic}_${v}.${ext}`;
    fnResult.textContent = filename;

    if (filename.length > 64) {
      warnings.push(`Tên tệp dài ${filename.length} ký tự — nên rút gọn dưới 64 ký tự để tránh lỗi đường dẫn dài.`);
    }
    if (!rawTopic.trim()) {
      warnings.push("Chưa nhập nội dung ngắn — đang dùng mặc định 'TaiLieu'.");
    }

    if (fnBox) fnBox.classList.toggle("has-warn", warnings.length > 0);
    if (fnMsg) {
      fnMsg.textContent = warnings.length
        ? warnings.join(" ")
        : `Hợp lệ (${filename.length} ký tự, chuẩn ASCII không dấu, không khoảng trắng).`;
      fnMsg.classList.toggle("is-warn", warnings.length > 0);
    }
  }
  fnInputs.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", updateFilename);
      el.addEventListener("change", updateFilename);
    }
  });
  updateFilename();
  $("#fnCopy")?.addEventListener("click", () => {
    if (fnResult) copyText(fnResult.textContent.trim(), "Đã sao chép tên tệp chuẩn hóa.");
  });

  // ---------- Bài 2: Source Filters (category + verify status) ----------
  let activeCat = "all";
  let activeVerify = "all";
  const srcRows = $$(".source-row");
  function applySourceFilters() {
    let shown = 0;
    srcRows.forEach((row) => {
      const catOk = activeCat === "all" || row.dataset.cat === activeCat;
      const verOk = activeVerify === "all" || row.dataset.verify === activeVerify;
      const ok = catOk && verOk;
      row.classList.toggle("is-hidden", !ok);
      if (ok) shown++;
    });
    const counter = $("#sourceCount");
    if (counter) counter.textContent = `Đang hiển thị ${shown} / ${srcRows.length} nguồn`;
  }
  $$("[data-cat-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.catFilter;
      $$("[data-cat-filter]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      applySourceFilters();
    });
  });
  $$("[data-verify-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeVerify = btn.dataset.verifyFilter;
      $$("[data-verify-filter]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      applySourceFilters();
    });
  });

  // ---------- Bài 3: Task tabs + Version compare mode ----------
  $$("[data-task-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.taskTab;
      $$("[data-task-tab]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      $$(".task-panel").forEach((p) => {
        p.classList.toggle("is-hidden", target !== "all" && p.id !== target);
      });
    });
  });
  $$("[data-version-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.versionMode;
      $$("[data-version-mode]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      $$(".prompt-triple").forEach((grid) => {
        grid.classList.remove("mode-v1", "mode-v2", "mode-v3");
        if (mode !== "all") grid.classList.add("mode-" + mode);
      });
    });
  });

  // ---------- Bài 4: Kanban Filter + Safe DOM Modal ----------
  const kFilter = $("#kanbanFilter");
  const kCards = $$(".k-card");
  if (kFilter) {
    kFilter.addEventListener("change", () => {
      const val = kFilter.value;
      kCards.forEach((c) => c.classList.toggle("dimmed", val !== "all" && c.dataset.statusKey !== val));
    });
  }
  const taskModal = $("#taskModal");
  const taskModalBody = $("#taskModalBody");
  const taskModalTitle = $("#taskModalTitle");
  kCards.forEach((card) => {
    card.addEventListener("click", () => {
      if (!taskModal || !taskModalBody) return;
      taskModalBody.textContent = "";
      if (taskModalTitle) taskModalTitle.textContent = card.dataset.title || "Chi tiết tác vụ";

      const badge = document.createElement("span");
      badge.className = "badge badge-brass";
      badge.textContent = card.dataset.status || "";
      taskModalBody.appendChild(badge);

      const list = document.createElement("ul");
      list.className = "meta-list";
      [
        ["Hạn chót", card.dataset.due],
        ["Nhật ký tiến độ", card.dataset.log],
        ["Yêu cầu & Đầu ra", card.dataset.deliverable],
        ["Nguồn dữ liệu", card.dataset.source]
      ].forEach(([lbl, val]) => {
        if (!val) return;
        const li = document.createElement("li");
        const st = document.createElement("strong");
        st.textContent = lbl;
        const sp = document.createElement("span");
        sp.textContent = val;
        li.appendChild(st);
        li.appendChild(sp);
        list.appendChild(li);
      });
      taskModalBody.appendChild(list);

      openModal(taskModal, card);
    });
  });

  // ---------- Bài 5: Draft comparison tabs ----------
  $$("[data-draft-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.draftTab;
      $$("[data-draft-tab]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      $$(".draft-panel").forEach((p) => {
        p.classList.toggle("is-hidden", t !== "all" && p.dataset.draft !== t);
      });
    });
  });

  // ---------- Bài 6: Accordion (state derived directly from DOM) ----------
  const accItems = $$(".acc-item");
  const accToggleAll = $("#expandAllPrinciples");
  function syncAccToggleLabel() {
    if (!accToggleAll || !accItems.length) return;
    const allOpen = accItems.every((it) => it.classList.contains("open"));
    accToggleAll.textContent = allOpen ? "Thu gọn tất cả" : "Mở rộng cả 6 nguyên tắc";
  }
  accItems.forEach((item) => {
    const btn = $(".acc-btn", item);
    if (!btn) return;
    btn.setAttribute("aria-expanded", item.classList.contains("open") ? "true" : "false");
    btn.addEventListener("click", () => {
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      syncAccToggleLabel();
    });
  });
  if (accToggleAll) {
    syncAccToggleLabel();
    accToggleAll.addEventListener("click", () => {
      const shouldOpen = !accItems.every((it) => it.classList.contains("open"));
      accItems.forEach((item) => {
        item.classList.toggle("open", shouldOpen);
        $(".acc-btn", item)?.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
      });
      syncAccToggleLabel();
    });
  }
})();
