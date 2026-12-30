/* ==========================================================
   V5 — PORTFOLIO, NOT A REPORT
   Only genuinely useful interactions: theme, nav, spotlight,
   reveal, lightbox, PDF viewer, copy, photo filmstrip, prompt compare.
   NO quiz, NO wizard, NO fake chatbots, NO bloat.
   ========================================================== */
(function () {
  "use strict";
  document.documentElement.classList.add("js-ready");
  const reduced = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = () => window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  let tTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg; el.classList.add("show");
    clearTimeout(tTimer); tTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); toast(msg || "Đã sao chép."); }
    catch {
      const ta = document.createElement("textarea"); ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(msg || "Đã sao chép."); } catch {}
      ta.remove();
    }
  }

  /* Theme — Midnight Aurora Dark default, Digital Blue Light toggle */
  const themeKey = "ndc_v5_theme";
  const themeBtn = document.getElementById("themeToggle");
  const sunSVG = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>';
  const moonSVG = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    if (themeBtn) {
      themeBtn.innerHTML = t === "dark" ? sunSVG : moonSVG;
      themeBtn.setAttribute("aria-pressed", String(t === "light"));
      themeBtn.setAttribute("aria-label", t === "dark" ? "Chuyển sang Light Mode" : "Chuyển sang Dark Mode");
    }
  }
  setTheme(localStorage.getItem(themeKey) || "dark");
  themeBtn?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(themeKey, next); setTheme(next);
  });

  /* Mobile nav + scroll line */
  const menuBtn = document.getElementById("menuToggle"), navList = document.getElementById("navList");
  if (menuBtn && navList) {
    menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", String(navList.classList.toggle("open"))));
    navList.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { navList.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }));
  }
  const line = document.getElementById("progressLine");
  if (line) {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      line.style.width = max > 0 ? Math.min(100, (window.scrollY / max) * 100) + "%" : "0%";
    };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* Scroll reveal (failsafe) */
  const reveals = document.querySelectorAll("[data-reveal]");
  if (reveals.length) {
    if (!("IntersectionObserver" in window) || reduced()) { reveals.forEach((e) => e.classList.add("in")); }
    else {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.01, rootMargin: "120px 0px" });
      reveals.forEach((el) => io.observe(el));
      const sweep = () => reveals.forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < window.innerHeight + 120 && r.bottom > -120) el.classList.add("in"); });
      setTimeout(sweep, 160); window.addEventListener("scroll", sweep, { passive: true });
    }
  }

  /* Subtle hover spotlight on gallery tiles */
  if (fine() && !reduced()) {
    document.querySelectorAll(".work").forEach((el) => el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    }));
  }

  /* Modals: Lightbox, Template Zoom, PDF Viewer */
  let lastFocus = null;
  function modal(id, title) {
    let m = document.getElementById(id);
    if (!m) {
      m = document.createElement("div"); m.className = "modal-backdrop"; m.id = id;
      m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
      const dlg = document.createElement("div"); dlg.className = "modal-dialog";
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
  function openM(m) { lastFocus = document.activeElement; m.classList.add("open"); m.querySelector(".js-close")?.focus(); }
  function closeAll() {
    document.querySelectorAll(".modal-backdrop.open").forEach((m) => {
      m.classList.remove("open");
      if (m.id === "pdfModal") { const b = document.getElementById("pdfModalB"); if (b) b.textContent = ""; }
    });
    if (lastFocus?.focus) lastFocus.focus(); lastFocus = null;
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

  /* Bài 1 — Clean 10-photo real evidence filmstrip */
  const shot = document.getElementById("bai1Shot");
  if (shot) {
    const photos = [
      ["../assets/bai1/step-01-tao-thu-muc.webp", "01 · 12:53 PM — Tạo thư mục D:\\ThucHanh_NguyenDuyCuong (đã làm mờ 3 thư mục cá nhân)."],
      ["../assets/bai1/step-02-tao-tep-ghichu.webp", "02 · 12:54 PM — Tạo tệp GhiChuQuanTrong.txt. (0 KB)."],
      ["../assets/bai1/step-03-doi-ten-tep.webp", "03 · 12:54 PM — Đổi tên thành GhiChu.txt. (0 KB)."],
      ["../assets/bai1/step-04-tao-thu-muc-tailieu.webp", "04 · 12:55 PM — Tạo thư mục con TaiLieu chứa GhiChuQuanTrong.txt."],
      ["../assets/bai1/step-05-danh-sach-3-muc.webp", "05 · 12:58 PM — Danh sách 3 mục: TaiLieu, DiChuyen.txt., GhiChuQuanTrong.txt."],
      ["../assets/bai1/step-06-di-chuyen-vao-tailieu.webp", "06 · 12:58 PM — Di chuyển DiChuyen.txt. vào trong TaiLieu."],
      ["../assets/bai1/step-07-menu-xoa-tep.webp", "07 · 12:59 PM — Menu Delete; mục WinRAR hiện .txt..rar (dấu chấm thừa do ẩn đuôi tệp)."],
      ["../assets/bai1/step-08-xoa-vinh-vien.webp", "08 · 12:59 PM — Xác nhận xóa vĩnh viễn DiChuyen.txt. (0 bytes)."],
      ["../assets/bai1/step-09-recycle-bin-properties.webp", "09 · 1:02 PM — Recycle Bin → Properties (Origin: TaiLieu, nút Restore)."],
      ["../assets/bai1/step-10-khoi-phuc-thanh-cong.webp", "10 · 1:03 PM — Khôi phục thành công GhiChuQuanTrong.txt. về TaiLieu."]
    ];
    let i = 0;
    const cap = document.getElementById("bai1Cap"), zm = document.getElementById("bai1Zoom");
    const btns = Array.from(document.querySelectorAll(".film-btn"));
    const show = (k) => {
      i = (k + photos.length) % photos.length;
      const [src, txt] = photos[i];
      shot.src = src; shot.dataset.lightbox = src; shot.dataset.caption = txt; shot.alt = txt;
      if (zm) { zm.dataset.lightbox = src; zm.dataset.caption = txt; }
      if (cap) cap.textContent = txt;
      btns.forEach((b, idx) => b.classList.toggle("active", idx === i));
    };
    btns.forEach((b, idx) => b.addEventListener("click", () => show(idx)));
    document.getElementById("bai1Prev")?.addEventListener("click", () => show(i - 1));
    document.getElementById("bai1Next")?.addEventListener("click", () => show(i + 1));
    show(0);
  }

  /* Bài 2 — Source verification filter (table rows) */
  const sBtns = document.querySelectorAll("[data-src-filter]");
  if (sBtns.length) {
    sBtns.forEach((b) => b.addEventListener("click", () => {
      const f = b.dataset.srcFilter;
      sBtns.forEach((x) => x.classList.toggle("active", x === b));
      document.querySelectorAll("tr[data-v]").forEach((tr) => tr.classList.toggle("is-hidden", f !== "all" && tr.dataset.v !== f));
    }));
  }

  /* Bài 3 — Prompt Comparison Viewer (clean, instant, copyable) */
  const pDataEl = document.getElementById("promptData");
  if (pDataEl) {
    const P = JSON.parse(pDataEl.textContent);
    let tk = "t1", mode = "compare";
    const single = document.getElementById("pvSingle"), diff = document.getElementById("pvDiff");
    const render = () => {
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
          const nt = document.createElement("p"); nt.style.cssText = "font-size:0.75rem;margin-top:8px;"; nt.textContent = v.n;
          col.append(hd, pre, nt); diff.appendChild(col);
        });
      } else {
        single.style.display = "grid"; diff.style.display = "none";
        const v = t.v[mode];
        document.getElementById("pvLbl").textContent = v.lbl;
        document.getElementById("pvText").textContent = v.p;
        document.getElementById("pvNote").textContent = v.n;
        document.getElementById("pvCopy").onclick = () => copy(v.p, `Đã chép ${v.lbl}.`);
      }
    };
    document.querySelectorAll("[data-pt]").forEach((b) => b.addEventListener("click", () => {
      tk = b.dataset.pt; document.querySelectorAll("[data-pt]").forEach((x) => x.classList.toggle("active", x === b)); render();
    }));
    document.querySelectorAll("[data-pm]").forEach((b) => b.addEventListener("click", () => {
      mode = b.dataset.pm; document.querySelectorAll("[data-pm]").forEach((x) => x.classList.toggle("active", x === b)); render();
    }));
    render();
  }
})();
