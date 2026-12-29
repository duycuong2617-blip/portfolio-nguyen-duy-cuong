/* ==========================================================
   Portfolio Kỹ thuật số — Nguyễn Duy Cường
   Interactive behaviors (vanilla JS, zero dependencies)
   ========================================================== */

(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // Theme toggle (Light / Dark reading mode)
  const themeBtn = $("#themeToggle");
  const savedTheme = localStorage.getItem("ndc_theme");
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    updateThemeIcon("dark");
  }

  function updateThemeIcon(theme) {
    if (!themeBtn) return;
    themeBtn.setAttribute("aria-label", theme === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối");
    themeBtn.innerHTML = theme === "dark"
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("ndc_theme", next);
      updateThemeIcon(next);
    });
  }

  // Mobile Menu
  const mobileBtn = $("#mobileMenuBtn");
  const navLinks = $("#navLinks");
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    $$("a", navLinks).forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Scroll Progress & Back to Top & Active Nav
  const progressBar = $("#scrollProgress");
  const backToTop = $("#backToTop");
  const sections = ["gioi-thieu", "du-an", "tong-ket"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = Math.min(100, (scrollTop / docHeight) * 100) + "%";
    }
    if (backToTop) {
      backToTop.classList.toggle("visible", scrollTop > 420);
    }

    let currentId = sections[0] ? sections[0].id : "";
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 140) currentId = sec.id;
    }
    $$(".nav-link").forEach((link) => {
      const target = link.getAttribute("href");
      link.classList.toggle("active", target === "#" + currentId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Export PDF button
  $$(".js-print-pdf").forEach((btn) => {
    btn.addEventListener("click", () => {
      // Ensure all projects & accordions are open for printing
      $$(".project-article").forEach((a) => a.classList.remove("is-hidden"));
      $$(".filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
      showToast("Đang mở hộp thoại in — chọn 'Lưu dưới dạng PDF' nhé!");
      setTimeout(() => window.print(), 350);
    });
  });

  // Project Filter Bar (Trang Dự án)
  const filterBtns = $$(".filter-btn");
  const projectArticles = $$(".project-article");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      projectArticles.forEach((art) => {
        const show = filter === "all" || art.dataset.project === filter;
        art.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Smooth jump from Overview Cards (reset filter first if hidden)
  $$(".overview-card").forEach((card) => {
    card.addEventListener("click", () => {
      projectArticles.forEach((a) => a.classList.remove("is-hidden"));
      filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
    });
  });

  // Bài 1: Folder Tree Expand / Collapse
  $$(".tree-folder-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const node = btn.closest(".tree-node");
      if (node) node.classList.toggle("collapsed");
    });
  });

  const expandAllBtn = $("#treeExpandAll");
  const collapseAllBtn = $("#treeCollapseAll");
  if (expandAllBtn) {
    expandAllBtn.addEventListener("click", () => {
      $$(".tree-node").forEach((n) => n.classList.remove("collapsed"));
    });
  }
  if (collapseAllBtn) {
    collapseAllBtn.addEventListener("click", () => {
      $$(".tree-node").forEach((n, idx) => {
        if (idx > 0) n.classList.add("collapsed");
      });
    });
  }

  // Bài 1: Interactive Filename Builder
  const fnDate = $("#fnDate");
  const fnCourse = $("#fnCourse");
  const fnType = $("#fnType");
  const fnTopic = $("#fnTopic");
  const fnVersion = $("#fnVersion");
  const fnExt = $("#fnExt");
  const fnResult = $("#fnResult");
  const fnCopy = $("#fnCopy");

  function stripVietnamese(str) {
    return str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join("");
  }

  function updateFilename() {
    if (!fnResult) return;
    const d = (fnDate?.value || "2026-12-21").replace(/-/g, "");
    const c = (fnCourse?.value || "CNS101").toUpperCase();
    const t = (fnType?.value || "BT").toUpperCase();
    const topic = stripVietnamese(fnTopic?.value || "HopDongThuongMai") || "TaiLieu";
    const v = (fnVersion?.value || "v1.0").trim();
    const ext = (fnExt?.value || "pdf").toLowerCase();
    fnResult.textContent = `${d}_${c}_${t}_${topic}_${v}.${ext}`;
  }

  [fnDate, fnCourse, fnType, fnTopic, fnVersion, fnExt].forEach((el) => {
    if (el) el.addEventListener("input", updateFilename);
    if (el) el.addEventListener("change", updateFilename);
  });
  updateFilename();

  if (fnCopy && fnResult) {
    fnCopy.addEventListener("click", () => {
      copyText(fnResult.textContent, "Đã sao chép tên tệp chuẩn hóa!");
    });
  }

  // Copy helper
  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast("Không thể tự động sao chép, vui lòng copy thủ công.");
    }
    ta.remove();
  }

  // Bài 2: Copy Search Queries
  $$(".js-copy-query").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.closest(".query-card")?.querySelector(".query-code");
      if (code) copyText(code.textContent.trim(), "Đã sao chép truy vấn tìm kiếm!");
    });
  });

  // Bài 3: Prompt Comparison Switcher
  const promptTabs = $$("[data-prompt-mode]");
  const promptCompare = $("#promptCompare");
  promptTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.dataset.promptMode;
      promptTabs.forEach((t) => t.classList.toggle("active", t === tab));
      if (!promptCompare) return;
      promptCompare.classList.remove("mode-basic", "mode-pro");
      if (mode === "basic") promptCompare.classList.add("mode-basic");
      if (mode === "pro") promptCompare.classList.add("mode-pro");
    });
  });

  // Bài 4: Kanban Filter by Member + Detail Modal
  const kanbanFilter = $("#kanbanFilter");
  const kanbanCards = $$(".k-card");
  if (kanbanFilter) {
    kanbanFilter.addEventListener("change", () => {
      const owner = kanbanFilter.value;
      kanbanCards.forEach((c) => {
        c.classList.toggle("dimmed", owner !== "all" && c.dataset.owner !== owner);
      });
    });
  }

  const taskModal = $("#taskModal");
  const taskModalBody = $("#taskModalBody");
  kanbanCards.forEach((card) => {
    card.addEventListener("click", () => {
      if (!taskModal || !taskModalBody) return;
      const title = card.dataset.title || "";
      const owner = card.dataset.ownerLabel || "";
      const status = card.dataset.status || "";
      const due = card.dataset.due || "";
      const desc = card.dataset.desc || "";
      const deliverable = card.dataset.deliverable || "";
      taskModalBody.innerHTML = `
        <span class="badge badge-brass" style="margin-bottom:8px;">${status}</span>
        <h3 class="serif" style="margin-bottom:10px;">${title}</h3>
        <div class="card-subtle" style="margin-bottom:14px; font-size:13.5px;">
          <div><strong>Phụ trách (R):</strong> ${owner}</div>
          <div><strong>Hạn hoàn thành:</strong> ${due}</div>
          <div><strong>Đầu ra (Deliverable):</strong> ${deliverable}</div>
        </div>
        <p style="font-size:14px; color:var(--ink-secondary);">${desc}</p>
      `;
      taskModal.classList.add("open");
    });
  });

  // Bài 5: Poster Fullscreen Modal
  const posterModal = $("#posterModal");
  const posterModalContent = $("#posterModalContent");
  const openPosterBtn = $("#openPosterBtn");
  const posterSource = $("#posterArtifact");
  if (openPosterBtn && posterModal && posterModalContent && posterSource) {
    openPosterBtn.addEventListener("click", () => {
      posterModalContent.innerHTML = posterSource.outerHTML;
      posterModal.classList.add("open");
    });
  }

  // Close Modals
  $$(".modal-backdrop").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest(".js-close-modal")) {
        modal.classList.remove("open");
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $$(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
    }
  });

  // Bài 6: Principles Accordion
  $$(".accordion-trigger").forEach((btn) => {
    const initItem = btn.closest(".accordion-item");
    btn.setAttribute("aria-expanded", initItem && initItem.classList.contains("open") ? "true" : "false");
    btn.addEventListener("click", () => {
      const item = btn.closest(".accordion-item");
      if (!item) return;
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });

  const expandPrinciplesBtn = $("#expandAllPrinciples");
  if (expandPrinciplesBtn) {
    let allOpen = false;
    expandPrinciplesBtn.addEventListener("click", () => {
      allOpen = !allOpen;
      $$(".accordion-item").forEach((item) => {
        item.classList.toggle("open", allOpen);
        const trig = item.querySelector(".accordion-trigger");
        if (trig) trig.setAttribute("aria-expanded", allOpen ? "true" : "false");
      });
      expandPrinciplesBtn.textContent = allOpen ? "Thu gọn tất cả" : "Mở rộng tất cả 7 nguyên tắc";
    });
  }

  // Persist Submission Checklist state
  $$(".js-check").forEach((box) => {
    const key = "ndc_chk_" + box.dataset.check;
    if (localStorage.getItem(key) === "1") box.checked = true;
    box.addEventListener("change", () => {
      localStorage.setItem(key, box.checked ? "1" : "0");
    });
  });
})();
