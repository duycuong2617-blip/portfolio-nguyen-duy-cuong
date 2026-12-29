/* ==========================================================
   V2 CREATIVE DIGITAL PORTFOLIO ENGINE
   Pure Vanilla JS · Zero External Deps · Reduced-Motion Safe
   ========================================================== */
(function () {
  "use strict";
  document.documentElement.classList.add("js-ready");

  const prefersReduced = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = () =>
    window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  const isSub = window.location.pathname.includes("/projects/");
  const prefix = isSub ? "../" : "";

  /* --- Toast --- */
  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* --- Safe Clipboard Copy --- */
  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg || "Đã sao chép.");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(okMsg || "Đã sao chép.");
      } catch {
        showToast("Không thể sao chép tự động.");
      }
      ta.remove();
    }
  }

  /* --- Theme Toggle (Dark default -> Light toggle) --- */
  function initTheme() {
    const key = "ndc_v2_theme";
    const btn = document.getElementById("themeToggle");
    const sunSVG = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>';
    const moonSVG = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

    const saved = localStorage.getItem(key) || "dark";
    function apply(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (btn) {
        btn.innerHTML = theme === "dark" ? sunSVG : moonSVG;
        btn.setAttribute("aria-pressed", String(theme === "light"));
        btn.setAttribute("aria-label", theme === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối");
      }
    }
    apply(saved);
    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        localStorage.setItem(key, next);
        apply(next);
      });
    }
  }

  /* --- Mobile Navigation & Scroll Progress --- */
  function initNav() {
    const menuBtn = document.getElementById("menuToggle");
    const navList = document.getElementById("navList");
    if (menuBtn && navList) {
      menuBtn.addEventListener("click", () => {
        const open = navList.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      navList.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => {
          navList.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        })
      );
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && navList.classList.contains("open")) {
          navList.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.focus();
        }
      });
    }
    const bar = document.getElementById("readProgress");
    if (bar) {
      const update = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = max > 0 ? Math.min(100, (window.scrollY / max) * 100) + "%" : "0%";
      };
      window.addEventListener("scroll", update, { passive: true });
      update();
    }
  }

  /* --- Universal Modal & Lightbox (ID-safe cloning!) --- */
  let lastFocus = null;
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    lastFocus = document.activeElement;
    m.classList.add("open");
    const closeBtn = m.querySelector(".js-close-modal, .cmd-input");
    if (closeBtn) closeBtn.focus();
  }
  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    lastFocus = null;
  }

  function initModals() {
    document.addEventListener("click", (e) => {
      const close = e.target.closest(".js-close-modal");
      if (close) { closeAllModals(); return; }
      if (e.target.classList && e.target.classList.contains("modal-backdrop")) {
        closeAllModals(); return;
      }
      const imgTrig = e.target.closest("[data-lightbox]");
      if (imgTrig) {
        const modal = document.getElementById("lightboxModal");
        const body = document.getElementById("lightboxBody");
        const title = document.getElementById("lightboxTitle");
        if (modal && body && title) {
          title.textContent = imgTrig.dataset.title || "Xem ảnh minh chứng";
          body.textContent = "";
          const im = document.createElement("img");
          im.src = imgTrig.dataset.lightbox;
          im.alt = imgTrig.dataset.alt || title.textContent;
          body.appendChild(im);
          if (imgTrig.dataset.caption) {
            const p = document.createElement("p");
            p.style.marginTop = "12px";
            p.style.fontSize = "0.86rem";
            p.textContent = imgTrig.dataset.caption;
            body.appendChild(p);
          }
          openModal("lightboxModal");
        }
        return;
      }
      const tplTrig = e.target.closest("[data-zoom-template]");
      if (tplTrig) {
        const srcEl = document.getElementById(tplTrig.dataset.zoomTemplate);
        const body = document.getElementById("lightboxBody");
        const title = document.getElementById("lightboxTitle");
        if (srcEl && body && title) {
          title.textContent = tplTrig.dataset.title || "Xem toàn màn hình";
          body.textContent = "";
          const clone = srcEl.cloneNode(true);
          clone.removeAttribute("id");
          clone.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
          body.appendChild(clone);
          openModal("lightboxModal");
        }
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllModals();
    });
  }

  /* --- Command Palette (Ctrl/Cmd + K) --- */
  function initCommandPalette() {
    const routes = [
      { label: "Trang chủ — Creative Portfolio", hint: "Home", href: prefix + "index.html" },
      { label: "Bài 1 — Interactive File Explorer (10 ảnh gốc)", hint: "1/", href: prefix + "projects/bai-1.html" },
      { label: "Bài 2 — Digital Research Lab (8 toán tử · 12 nguồn)", hint: "2.docx", href: prefix + "projects/bai-2.html" },
      { label: "Bài 3 — AI Prompt Playground (3 tác vụ × 9 Prompt)", hint: "3.docx", href: prefix + "projects/bai-3.html" },
      { label: "Bài 4 — Digital Collaboration Workspace (Nhóm 19)", hint: "4.docx", href: prefix + "projects/bai-4.html" },
      { label: "Bài 5 — AI Creative Studio (Tiêu dùng xanh)", hint: "5.pdf", href: prefix + "projects/bai-5.html" },
      { label: "Bài 6 — Responsible AI Experience & Mini Quiz", hint: "6.pdf", href: prefix + "projects/bai-6.html" },
      { label: "Tổng kết — Hành trình kỹ năng & Rubric", hint: "Summary", href: prefix + "tong-ket.html" },
      { label: "Tài liệu — Trung tâm PDF & Tham khảo", hint: "Docs", href: prefix + "tai-lieu.html" },
      { label: "Mở PDF Portfolio A4 (9 trang độc lập)", hint: "PDF", href: prefix + "docs/Portfolio-NguyenDuyCuong-25063062-QHL4.pdf", blank: true }
    ];

    let backdrop = document.getElementById("cmdPalette");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.className = "modal-backdrop";
      backdrop.id = "cmdPalette";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");
      backdrop.setAttribute("aria-label", "Điều hướng nhanh");

      const dlg = document.createElement("div");
      dlg.className = "modal-dialog narrow";
      const head = document.createElement("div");
      head.className = "modal-head";
      const st = document.createElement("strong");
      st.textContent = "Đi nhanh tới trải nghiệm (⌘K)";
      const cb = document.createElement("button");
      cb.type = "button";
      cb.className = "btn btn-glass btn-sm js-close-modal";
      cb.textContent = "Đóng";
      head.append(st, cb);

      const input = document.createElement("input");
      input.type = "search";
      input.className = "cmd-input";
      input.id = "cmdInput";
      input.placeholder = "Gõ tên bài tập, công cụ, PDF...";
      input.setAttribute("aria-label", "Tìm nhanh trang hoặc bài tập");

      const list = document.createElement("div");
      list.className = "cmd-list";
      list.id = "cmdList";

      dlg.append(head, input, list);
      backdrop.appendChild(dlg);
      document.body.appendChild(backdrop);

      const render = (q) => {
        const kw = (q || "").trim().toLowerCase();
        list.textContent = "";
        routes
          .filter((r) => !kw || r.label.toLowerCase().includes(kw) || r.hint.toLowerCase().includes(kw))
          .forEach((r) => {
            const a = document.createElement("a");
            a.className = "cmd-item";
            a.href = r.href;
            if (r.blank) { a.target = "_blank"; a.rel = "noopener"; }
            const span = document.createElement("span");
            span.textContent = r.label;
            const sm = document.createElement("small");
            sm.textContent = r.hint;
            a.append(span, sm);
            list.appendChild(a);
          });
      };
      render("");
      input.addEventListener("input", () => render(input.value));
    }

    document.querySelectorAll(".js-open-cmd").forEach((b) =>
      b.addEventListener("click", () => openModal("cmdPalette"))
    );
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openModal("cmdPalette");
      }
    });
  }

  /* --- Interactive Hero Neural Mesh Canvas --- */
  function initHeroCanvas() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas || prefersReduced()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, rafId = 0, running = true;
    const mouse = { x: -999, y: -999 };
    const nodes = [];
    const COUNT = 44;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width; h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    for (let i = 0; i < COUNT; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.8 + 1.1,
        amber: i % 7 === 0
      });
    }
    window.addEventListener("resize", resize, { passive: true });
    canvas.parentElement.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }, { passive: true });
    canvas.parentElement.addEventListener("pointerleave", () => { mouse.x = -999; mouse.y = -999; });

    const obs = new IntersectionObserver((entries) => {
      running = entries[0].isIntersecting;
      if (running && !rafId) loop();
    }, { threshold: 0.05 });
    obs.observe(canvas);

    function loop() {
      if (!running) { rafId = 0; return; }
      const light = document.documentElement.getAttribute("data-theme") === "light";
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x, dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 138) {
            const alpha = (1 - dist / 138) * (light ? 0.22 : 0.28);
            ctx.strokeStyle = light ? `rgba(14,116,144,${alpha})` : `rgba(34,211,238,${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
          }
        }
        const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (md < 165) {
          ctx.strokeStyle = light ? `rgba(146,96,10,${(1 - md / 165) * 0.42})` : `rgba(245,185,85,${(1 - md / 165) * 0.5})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = n.amber
          ? (light ? "rgba(146,96,10,0.75)" : "rgba(245,185,85,0.85)")
          : (light ? "rgba(14,116,144,0.65)" : "rgba(34,211,238,0.8)");
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
      }
      rafId = requestAnimationFrame(loop);
    }
    loop();
  }

  /* --- Spotlight & Subtle 3D Tilt + Magnetic Buttons --- */
  function initPointerFX() {
    if (!finePointer() || prefersReduced()) return;
    document.querySelectorAll(".spotlight, .bento-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.setProperty("--mx", x + "px");
        card.style.setProperty("--my", y + "px");
        if (card.classList.contains("bento-card")) {
          const rx = ((y / r.height) - 0.5) * -4;
          const ry = ((x / r.width) - 0.5) * 4;
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
        }
      });
      card.addEventListener("pointerleave", () => {
        if (card.classList.contains("bento-card")) card.style.transform = "";
      });
    });

    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 8;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
        btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
    });
  }

  /* --- Scroll Reveal (always reveals elements even if IO unavailable) --- */
  function initReveal() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || prefersReduced()) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "160px 0px 160px 0px" }
    );
    items.forEach((el) => io.observe(el));
    const revealVisible = () => {
      items.forEach((el) => {
        if (el.classList.contains("in")) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight + 160 && r.bottom > -160) el.classList.add("in");
      });
    };
    setTimeout(revealVisible, 180);
    window.addEventListener("scroll", revealVisible, { passive: true });
  }

  /* --- Generic Copy Buttons --- */
  function initCopy() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".js-copy-text");
      if (!btn) return;
      const target = btn.dataset.copyTarget ? document.getElementById(btn.dataset.copyTarget) : null;
      const txt = btn.dataset.copyValue || (target ? target.textContent : "");
      if (txt) copyText(txt.trim(), btn.dataset.copyMsg || "Đã sao chép.");
    });
  }

  /* --- APP 1: Interactive File Explorer --- */
  function initExplorer() {
    const stage = document.getElementById("shotImg");
    if (!stage) return;

    const steps = [
      { n: 1, time: "12:53 PM", src: "../assets/bai1/step-01-tao-thu-muc.webp", path: "D:\\", title: "Bước 1 — Tạo thư mục gốc", cap: "Tạo D:\\ThucHanh_NguyenDuyCuong (không dấu, gạch dưới). Đã làm mờ 3 thư mục khác trên ổ D để bảo vệ riêng tư." },
      { n: 2, time: "12:54 PM", src: "../assets/bai1/step-02-tao-tep-ghichu.webp", path: "D:\\ThucHanh_NguyenDuyCuong", title: "Bước 2 — Tạo tệp văn bản đầu tiên", cap: "Tạo GhiChuQuanTrong.txt. (Text Document, 0 KB)." },
      { n: 3, time: "12:54 PM", src: "../assets/bai1/step-03-doi-ten-tep.webp", path: "D:\\ThucHanh_NguyenDuyCuong", title: "Bước 3 — Đổi tên tệp", cap: "Đổi tên sang GhiChu.txt. (cùng mốc 12:54 PM, 0 KB)." },
      { n: 4, time: "12:55 PM", src: "../assets/bai1/step-04-tao-thu-muc-tailieu.webp", path: "D:\\ThucHanh_NguyenDuyCuong\\TaiLieu", title: "Bước 4 — Tạo thư mục con TaiLieu", cap: "Thư mục con TaiLieu chứa GhiChuQuanTrong.txt. (mốc tạo 12:55:30 PM)." },
      { n: 5, time: "12:58 PM", src: "../assets/bai1/step-05-danh-sach-3-muc.webp", path: "D:\\ThucHanh_NguyenDuyCuong", title: "Bước 5 — Kiểm tra danh sách 3 mục", cap: "Thư mục gốc gồm TaiLieu, DiChuyen.txt. (0 KB) và GhiChuQuanTrong.txt. (0 KB)." },
      { n: 6, time: "12:58 PM", src: "../assets/bai1/step-06-di-chuyen-vao-tailieu.webp", path: "D:\\ThucHanh_NguyenDuyCuong\\TaiLieu", title: "Bước 6 — Di chuyển tệp vào TaiLieu", cap: "Chuyển DiChuyen.txt. vào trong TaiLieu (hiển thị đủ 2 tệp)." },
      { n: 7, time: "12:59 PM", src: "../assets/bai1/step-07-menu-xoa-tep.webp", path: "D:\\ThucHanh_NguyenDuyCuong\\TaiLieu", title: "Bước 7 — Phát hiện dấu chấm thừa .txt.", cap: "Menu ngữ cảnh Delete; dòng WinRAR hiện \"GhiChuQuanTrong.txt..rar\" — bằng chứng Windows đang ẩn đuôi tệp." },
      { n: 8, time: "12:59 PM", src: "../assets/bai1/step-08-xoa-vinh-vien.webp", path: "D:\\ThucHanh_NguyenDuyCuong\\TaiLieu", title: "Bước 8 — Xác nhận xóa vĩnh viễn", cap: "Hộp thoại Shift+Delete xác nhận xóa vĩnh viễn DiChuyen.txt. (0 bytes)." },
      { n: 9, time: "1:02 PM", src: "../assets/bai1/step-09-recycle-bin-properties.webp", path: "Recycle Bin › Properties", title: "Bước 9 — Tìm & kiểm tra trong Recycle Bin", cap: "Properties xác nhận Origin: TaiLieu, Deleted: 10/17/2026 12:59:10 PM, có nút Restore." },
      { n: 10, time: "1:03 PM", src: "../assets/bai1/step-10-khoi-phuc-thanh-cong.webp", path: "D:\\ThucHanh_NguyenDuyCuong\\TaiLieu", title: "Bước 10 — Khôi phục thành công", cap: "GhiChuQuanTrong.txt. quay về đúng vị trí cũ trong TaiLieu." }
    ];

    let cur = 0;
    const crumb = document.getElementById("explorerCrumb");
    const capEl = document.getElementById("shotCap");
    const zoomBtn = document.getElementById("shotZoomBtn");
    const filmBtns = Array.from(document.querySelectorAll(".film-btn"));

    function show(idx) {
      cur = (idx + steps.length) % steps.length;
      const s = steps[cur];
      stage.src = s.src;
      stage.alt = s.title;
      stage.dataset.lightbox = s.src;
      stage.dataset.title = `${s.title} (${s.time})`;
      stage.dataset.caption = s.cap;
      if (zoomBtn) {
        zoomBtn.dataset.lightbox = s.src;
        zoomBtn.dataset.title = `${s.title} (${s.time})`;
        zoomBtn.dataset.caption = s.cap;
      }
      if (crumb) crumb.textContent = s.path;
      if (capEl) {
        capEl.textContent = "";
        const st = document.createElement("strong");
        st.textContent = `${s.title} · ${s.time}: `;
        capEl.append(st, document.createTextNode(s.cap));
      }
      filmBtns.forEach((b, i) => b.classList.toggle("active", i === cur));
      document.querySelectorAll("[data-jump-step]").forEach((tb) => {
        tb.classList.toggle("active", Number(tb.dataset.jumpStep) === s.n);
      });
    }

    filmBtns.forEach((b, i) => b.addEventListener("click", () => show(i)));
    const prev = document.getElementById("stepPrev");
    const next = document.getElementById("stepNext");
    if (prev) prev.addEventListener("click", () => show(cur - 1));
    if (next) next.addEventListener("click", () => show(cur + 1));

    // Tree folder expand/collapse & jump to screenshot
    document.querySelectorAll(".tree-folder").forEach((btn) => {
      btn.addEventListener("click", () => {
        const li = btn.closest(".tree-node");
        const collapsed = li.classList.toggle("collapsed");
        btn.setAttribute("aria-expanded", String(!collapsed));
      });
    });
    document.querySelectorAll("[data-jump-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tree-btn.active").forEach((x) => x.classList.remove("active"));
        btn.classList.add("active");
        show(Number(btn.dataset.jumpStep) - 1);
      });
    });

    // Real vs Proposed tree switch
    document.querySelectorAll("[data-tree-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.treeMode;
        document.querySelectorAll("[data-tree-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        const realT = document.getElementById("treeReal");
        const propT = document.getElementById("treeProposed");
        if (realT) realT.style.display = mode === "real" ? "block" : "none";
        if (propT) propT.style.display = mode === "proposed" ? "block" : "none";
      });
    });

    // Filename generator
    const fnDate = document.getElementById("fnDate");
    const fnCourse = document.getElementById("fnCourse");
    const fnType = document.getElementById("fnType");
    const fnTopic = document.getElementById("fnTopic");
    const fnVersion = document.getElementById("fnVersion");
    const fnExt = document.getElementById("fnExt");
    const fnResult = document.getElementById("fnResult");
    const fnMsg = document.getElementById("fnMsg");
    const fnCopy = document.getElementById("fnCopy");

    const stripVN = (s) =>
      s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");

    function buildName() {
      if (!fnResult) return;
      const d = (fnDate.value || "2026-12-29").replace(/-/g, "");
      const raw = fnTopic.value || "TaiLieu";
      const hasBad = /[\\/:*?"<>|]/.test(raw);
      const hasTrailingDot = /\.\s*$/.test(raw);
      const clean = stripVN(raw)
        .replace(/[\\/:*?"<>|]/g, " ")
        .replace(/[^a-zA-Z0-9\s]+/g, " ")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join("") || "TaiLieu";
      const out = `${d}_${fnCourse.value}_${fnType.value}_${clean}_${fnVersion.value}.${fnExt.value}`;
      fnResult.textContent = out;
      const msgs = [];
      if (hasBad) msgs.push("Đã tự loại bỏ ký tự cấm trên Windows (\\ / : * ? \" < > |).");
      if (hasTrailingDot) msgs.push("Đã xóa dấu chấm thừa cuối tên (tránh lỗi .txt. như Bước 7).");
      fnMsg.textContent = msgs.join(" ");
    }
    [fnDate, fnCourse, fnType, fnTopic, fnVersion, fnExt].forEach((el) => {
      if (el) el.addEventListener("input", buildName);
      if (el) el.addEventListener("change", buildName);
    });
    if (fnCopy) fnCopy.addEventListener("click", () => copyText(fnResult.textContent, "Đã sao chép tên tệp chuẩn."));
    buildName();
    show(0);
  }

  /* --- APP 2: Digital Research Lab --- */
  function initResearchLab() {
    const qInput = document.getElementById("queryInput");
    const qHint = document.getElementById("queryHint");
    if (qInput) {
      document.querySelectorAll(".op-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          const ins = chip.dataset.insert || "";
          if (chip.dataset.replace) {
            qInput.value = chip.dataset.replace;
          } else {
            qInput.value = (qInput.value.trim() + " " + ins).trim();
          }
          if (qHint) qHint.textContent = chip.dataset.hint || "";
          qInput.focus();
        });
      });
      const qCopy = document.getElementById("queryCopy");
      if (qCopy) qCopy.addEventListener("click", () => copyText(qInput.value.trim(), "Đã sao chép truy vấn tìm kiếm."));
    }

    const cards = Array.from(document.querySelectorAll(".src-card"));
    if (!cards.length) return;
    let cat = "all", ver = "all";
    const countEl = document.getElementById("srcCount");
    function applyFilter() {
      let shown = 0;
      cards.forEach((c) => {
        const okC = cat === "all" || c.dataset.cat === cat;
        const okV = ver === "all" || c.dataset.verify === ver;
        const vis = okC && okV;
        c.classList.toggle("is-hidden", !vis);
        if (vis) shown++;
      });
      if (countEl) countEl.textContent = `${shown} / ${cards.length} nguồn`;
    }
    document.querySelectorAll("[data-cat-filter]").forEach((b) =>
      b.addEventListener("click", () => {
        cat = b.dataset.catFilter;
        document.querySelectorAll("[data-cat-filter]").forEach((x) => x.classList.toggle("active", x === b));
        applyFilter();
      })
    );
    document.querySelectorAll("[data-verify-filter]").forEach((b) =>
      b.addEventListener("click", () => {
        ver = b.dataset.verifyFilter;
        document.querySelectorAll("[data-verify-filter]").forEach((x) => x.classList.toggle("active", x === b));
        applyFilter();
      })
    );
    applyFilter();
  }

  /* --- APP 3: AI Prompt Playground (Data-backed, NO fake live API) --- */
  function initPromptStudio() {
    const dataEl = document.getElementById("promptData");
    if (!dataEl) return;
    const TASKS = JSON.parse(dataEl.textContent);
    let taskKey = "t1";
    let mode = "v3";
    let typeTimer = null;

    const pText = document.getElementById("psPromptText");
    const oText = document.getElementById("psOutputText");
    const oMeta = document.getElementById("psOutputMeta");
    const tags = document.getElementById("psTechTags");
    const singleView = document.getElementById("psSingleView");
    const diffView = document.getElementById("psDiffView");
    const copyBtn = document.getElementById("psCopyBtn");
    const replayBtn = document.getElementById("psReplayBtn");

    function setOutput(str, animate) {
      clearInterval(typeTimer);
      if (!animate || prefersReduced()) {
        oText.textContent = str;
        return;
      }
      oText.textContent = "";
      let i = 0;
      typeTimer = setInterval(() => {
        i += 8;
        oText.textContent = str.slice(0, i);
        if (i >= str.length) clearInterval(typeTimer);
      }, 16);
    }

    function render(animate) {
      const t = TASKS[taskKey];
      if (!t) return;
      if (mode === "compare") {
        singleView.style.display = "none";
        diffView.style.display = "grid";
        diffView.textContent = "";
        ["v1", "v2", "v3"].forEach((k) => {
          const v = t.versions[k];
          const col = document.createElement("div");
          col.className = "diff-col" + (k === "v3" ? " hi" : "");
          const h = document.createElement("strong");
          h.textContent = v.label;
          const pre = document.createElement("pre");
          pre.textContent = v.prompt;
          const note = document.createElement("p");
          note.style.marginTop = "8px";
          note.style.fontSize = "0.75rem";
          note.textContent = v.output;
          col.append(h, pre, note);
          diffView.appendChild(col);
        });
        return;
      }
      singleView.style.display = "flex";
      diffView.style.display = "none";
      const v = t.versions[mode];
      pText.textContent = v.prompt;
      oMeta.textContent = `${v.label} · Nguồn: ${t.source}`;
      tags.textContent = "";
      v.tags.forEach((tg) => {
        const sp = document.createElement("span");
        sp.className = "chip " + (mode === "v3" ? "chip-cyan" : mode === "v2" ? "chip-amber" : "");
        sp.textContent = tg;
        tags.appendChild(sp);
      });
      setOutput(v.output, animate);
      if (copyBtn) copyBtn.onclick = () => copyText(v.prompt, `Đã sao chép ${v.label}.`);
    }

    document.querySelectorAll("[data-ps-task]").forEach((b) =>
      b.addEventListener("click", () => {
        taskKey = b.dataset.psTask;
        document.querySelectorAll("[data-ps-task]").forEach((x) => x.classList.toggle("active", x === b));
        render(false);
      })
    );
    document.querySelectorAll("[data-ps-mode]").forEach((b) =>
      b.addEventListener("click", () => {
        mode = b.dataset.psMode;
        document.querySelectorAll("[data-ps-mode]").forEach((x) => x.classList.toggle("active", x === b));
        render(false);
      })
    );
    if (replayBtn) replayBtn.addEventListener("click", () => {
      if (mode === "compare") { mode = "v3"; document.querySelectorAll("[data-ps-mode]").forEach((x) => x.classList.toggle("active", x.dataset.psMode === "v3")); }
      render(true);
    });

    // S-C-A-L-E interactive decoder
    const scaleDesc = document.getElementById("scaleDesc");
    document.querySelectorAll(".scale-btn").forEach((b) =>
      b.addEventListener("click", () => {
        document.querySelectorAll(".scale-btn").forEach((x) => x.classList.toggle("active", x === b));
        if (scaleDesc) scaleDesc.textContent = b.dataset.desc || "";
      })
    );

    render(false);
  }

  /* --- APP 4: Digital Collaboration Workspace --- */
  function initWorkspace() {
    document.querySelectorAll("[data-ws-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.wsTab;
        document.querySelectorAll("[data-ws-tab]").forEach((x) => x.classList.toggle("active", x === btn));
        document.querySelectorAll(".ws-view").forEach((v) => v.classList.toggle("is-hidden", v.id !== target));
      });
    });

    const filter = document.getElementById("kanbanFilter");
    if (filter) {
      filter.addEventListener("change", () => {
        const v = filter.value;
        document.querySelectorAll(".k-card").forEach((c) => {
          c.classList.toggle("dimmed", v !== "all" && c.dataset.statusKey !== v);
        });
      });
    }

    document.querySelectorAll(".k-card").forEach((c) => {
      c.addEventListener("click", () => {
        const title = document.getElementById("taskModalTitle");
        const body = document.getElementById("taskModalBody");
        if (!title || !body) return;
        title.textContent = c.dataset.title || "Chi tiết tác vụ";
        body.textContent = "";
        [
          ["Trạng thái", c.dataset.status],
          ["Hạn chót", c.dataset.due],
          ["Đầu ra", c.dataset.deliverable],
          ["Nhật ký tự thuật", c.dataset.log],
          ["Nguồn kiểm chứng", c.dataset.source]
        ].forEach(([k, val]) => {
          const p = document.createElement("p");
          const s = document.createElement("strong");
          s.textContent = k + ": ";
          p.append(s, document.createTextNode(val || "—"));
          body.appendChild(p);
        });
        openModal("taskModal");
      });
    });
  }

  /* --- APP 5: AI Creative Studio --- */
  function initCreativeStudio() {
    document.querySelectorAll("[data-draft-tab]").forEach((b) =>
      b.addEventListener("click", () => {
        const mode = b.dataset.draftTab;
        document.querySelectorAll("[data-draft-tab]").forEach((x) => x.classList.toggle("active", x === b));
        document.querySelectorAll("[data-draft-panel]").forEach((p) => {
          p.style.display = mode === "all" || p.dataset.draftPanel === mode ? "block" : "none";
        });
      })
    );
    document.querySelectorAll("[data-imgp-tab]").forEach((b) =>
      b.addEventListener("click", () => {
        const mode = b.dataset.imgpTab;
        document.querySelectorAll("[data-imgp-tab]").forEach((x) => x.classList.toggle("active", x === b));
        document.querySelectorAll("[data-imgp-panel]").forEach((p) => {
          p.style.display = mode === "all" || p.dataset.imgpPanel === mode ? "block" : "none";
        });
      })
    );
  }

  /* --- APP 6: Responsible AI Wizard + Mini Quiz (Supplemental!) --- */
  function initResponsibleAI() {
    // Decision wizard
    const wizBox = document.getElementById("aiWizard");
    if (wizBox) {
      const state = { stage: null, data: null, verify: null };
      const resEl = document.getElementById("wizResult");
      const update = () => {
        if (!state.stage || !state.data || !state.verify) return;
        let badge = "chip-ok", heading = "ĐƯỢC PHÉP SỬ DỤNG — CÓ KHAI BÁO", body = "Phù hợp ranh giới hỗ trợ hợp lý. Hãy lưu prompt, trích dẫn theo APA 7 và tự viết lại bằng tư duy cá nhân.";
        if (state.data === "sensitive") {
          badge = "chip-danger"; heading = "DỪNG NGAY — RỦI RO BẢO MẬT & DỮ LIỆU";
          body = "Không dán CCCD, hợp đồng NDA hay dữ liệu cá nhân chưa ẩn danh vào AI công cộng (Luật BVDLCN 91/2025/QH15 & NĐ 356/2025/NĐ-CP). Hãy thay bằng nhãn Công ty A / Bên B.";
        } else if (state.stage === "exam") {
          badge = "chip-danger"; heading = "KHÔNG ĐƯỢC PHÉP — GIAN LẬN HỌC THUẬT";
          body = "Cấm dùng AI làm hộ bài thi/kiểm tra độc lập (ví dụ UEH QĐ 4002/QĐ-ĐHKT-NCPTGKTC). Phá vỡ liêm chính và gây ảo tưởng năng lực.";
        } else if (state.verify === "no") {
          badge = "chip-warn"; heading = "CHƯA ĐẠT — BẮT BUỘC KIỂM CHỨNG NGUỒN GỐC";
          body = "Không đưa điều luật, DOI hay số kỳ tạp chí từ AI vào bài nếu chưa kiểm chứng tại vbpl.vn / mục lục gốc (bài học từ Bài 2 & vụ Mata v. Avianca).";
        }
        resEl.textContent = "";
        const ch = document.createElement("span");
        ch.className = "chip " + badge;
        ch.textContent = heading;
        const p = document.createElement("p");
        p.style.marginTop = "10px";
        p.textContent = body;
        resEl.append(ch, p);
      };
      wizBox.querySelectorAll(".wiz-opt").forEach((b) =>
        b.addEventListener("click", () => {
          const grp = b.dataset.grp;
          state[grp] = b.dataset.val;
          wizBox.querySelectorAll(`.wiz-opt[data-grp="${grp}"]`).forEach((x) => x.classList.toggle("selected", x === b));
          update();
        })
      );
    }

    // Mini Quiz (explicitly labeled supplemental)
    const quizEl = document.getElementById("quizContainer");
    if (quizEl) {
      const QS = [
        { q: "1. Văn bản nào thay thế Nghị định 13/2023/NĐ-CP kể từ ngày 01/01/2026?", opts: ["Nghị định 356/2025/NĐ-CP (hướng dẫn Luật BVDLCN 91/2025/QH15)", "Nghị định 145/2020/NĐ-CP", "Luật Thương mại 2005"], a: 0, exp: "Từ 01/01/2026, NĐ 13/2023 hết hiệu lực và được thay thế bởi Luật 91/2025/QH15 cùng NĐ 356/2025/NĐ-CP." },
        { q: "2. Theo Khoản 1 Điều 12a Luật SHTT 07/2022/QH15, tác phẩm hoàn toàn do AI tự tạo ra:", opts: ["Mặc nhiên thuộc bản quyền của nhà cung cấp AI", "Không đáp ứng điều kiện 'tác giả là người trực tiếp sáng tạo'", "Được bảo hộ 50 năm như tại Vương quốc Anh"], a: 1, exp: "Pháp luật Việt Nam hiện quy định tác giả phải là con người trực tiếp sáng tạo; AI không có tư cách chủ thể pháp luật." },
        { q: "3. Khi dùng AI gợi ý trích dẫn bài báo khoa học, hành động nào đúng nguyên tắc?", opts: ["Tin nếu tên tạp chí nghe uy tín", "Đối chiếu trực tiếp mục lục gốc, số kỳ, NXB và DOI/URL", "Chỉ cần thêm câu 'theo AI tổng hợp'"], a: 1, exp: "Bài 2 cho thấy AI/tài liệu thiếu kiểm chứng có thể sai NXB, sai số kỳ hoặc dẫn tạp chí không khớp mục lục." },
        { q: "4. Trường đại học nào trong bảng so sánh có Quyết định chính thức QĐ 4002/QĐ-ĐHKT-NCPTGKTC (18/12/2025)?", opts: ["ĐHQGHN (VNU)", "ĐH Bách khoa HN (HUST)", "ĐH Kinh tế TP.HCM (UEH)"], a: 2, exp: "QĐ 4002/QĐ-ĐHKT-NCPTGKTC ngày 18/12/2025 là văn bản chính thức đã xác minh của UEH." },
        { q: "5. Cách xử lý hợp đồng có điều khoản NDA khi cần hỏi AI rà soát cấu trúc rủi ro:", opts: ["Dán nguyên bản PDF kèm tên công ty & số tiền thật", "Ẩn danh hóa toàn bộ tên bên, số hợp đồng, dữ liệu cá nhân trước", "Chụp ảnh màn hình gửi thẳng cho AI công cộng"], a: 1, exp: "Ẩn danh hóa bảo vệ bí mật kinh doanh và tuân thủ Nguyên tắc 5 + Luật BVDLCN 91/2025/QH15." }
      ];
      let score = 0;
      const answered = new Set();
      const scoreEl = document.getElementById("quizScore");
      const renderQuiz = () => {
        quizEl.textContent = "";
        QS.forEach((item, qi) => {
          const card = document.createElement("div");
          card.className = "panel-card";
          card.style.marginBottom = "12px";
          const qt = document.createElement("strong");
          qt.textContent = item.q;
          const choices = document.createElement("div");
          choices.className = "quiz-choices";
          const exp = document.createElement("p");
          exp.style.fontSize = "0.82rem";
          exp.style.display = "none";
          exp.style.margin = "8px 0 0";
          exp.textContent = item.exp;

          item.opts.forEach((op, oi) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "quiz-choice";
            btn.textContent = op;
            btn.addEventListener("click", () => {
              if (answered.has(qi)) return;
              answered.add(qi);
              choices.querySelectorAll("button").forEach((b, bi) => {
                b.disabled = true;
                if (bi === item.a) b.classList.add("correct");
                else if (bi === oi) b.classList.add("wrong");
              });
              if (oi === item.a) score++;
              exp.style.display = "block";
              if (scoreEl) scoreEl.textContent = `Điểm: ${score} / ${QS.length} (${answered.size}/${QS.length} câu)`;
            });
            choices.appendChild(btn);
          });
          card.append(qt, choices, exp);
          quizEl.appendChild(card);
        });
      };
      renderQuiz();
      const reset = document.getElementById("quizReset");
      if (reset) reset.addEventListener("click", () => {
        score = 0; answered.clear();
        if (scoreEl) scoreEl.textContent = `Điểm: 0 / ${QS.length}`;
        renderQuiz();
      });
    }
  }

  /* --- Tổng kết Roadmap Tabs --- */
  function initJourney() {
    document.querySelectorAll("[data-horizon-tab]").forEach((b) =>
      b.addEventListener("click", () => {
        const key = b.dataset.horizonTab;
        document.querySelectorAll("[data-horizon-tab]").forEach((x) => x.classList.toggle("active", x === b));
        document.querySelectorAll("[data-horizon-panel]").forEach((p) => {
          p.style.display = key === "all" || p.dataset.horizonPanel === key ? "block" : "none";
        });
      })
    );
  }

  /* --- Boot --- */
  initTheme();
  initNav();
  initModals();
  initCommandPalette();
  initHeroCanvas();
  initPointerFX();
  initReveal();
  initCopy();
  initExplorer();
  initResearchLab();
  initPromptStudio();
  initWorkspace();
  initCreativeStudio();
  initResponsibleAI();
  initJourney();
})();
