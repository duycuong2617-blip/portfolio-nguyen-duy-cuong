/* ==========================================================
   V3 FINAL PORTFOLIO ENGINE — PURE VANILLA JS
   Dark Mode Default (#090E1A) · Light Mode Toggle (#F5F7FC)
   Lightbox · In-Portfolio PDF Viewer · 6 Interactive Apps
   ========================================================== */
(function () {
  "use strict";
  document.documentElement.classList.add("js-ready");

  const prefersReduced = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = () =>
    window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  /* Toast */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  /* Copy helper */
  async function copyText(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg || "Đã sao chép.");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); showToast(msg || "Đã sao chép."); } catch {}
      ta.remove();
    }
  }

  /* Theme toggle — Dark default for first-time visitors */
  function initTheme() {
    const key = "ndc_v3_theme";
    const btn = document.getElementById("themeToggle");
    const sun = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>';
    const moon = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

    const saved = localStorage.getItem(key) || "dark";
    function apply(t) {
      document.documentElement.setAttribute("data-theme", t);
      if (btn) {
        btn.innerHTML = t === "dark" ? sun : moon;
        btn.setAttribute("aria-pressed", String(t === "light"));
        btn.setAttribute("aria-label", t === "dark" ? "Chuyển sang giao diện sáng (Digital Blue)" : "Chuyển sang giao diện tối (Midnight Aurora)");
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

  /* Mobile nav + scroll progress */
  function initNav() {
    const toggle = document.getElementById("menuToggle");
    const list = document.getElementById("navList");
    if (toggle && list) {
      toggle.addEventListener("click", () => {
        const open = list.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      list.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
        list.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
      }));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && list.classList.contains("open")) {
          list.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus();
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

  /* Restrained Scroll Reveal */
  function initReveal() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || prefersReduced()) {
      items.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.01, rootMargin: "140px 0px" });
    items.forEach((el) => io.observe(el));
    const sweep = () => items.forEach((el) => {
      if (el.classList.contains("in")) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight + 140 && r.bottom > -140) el.classList.add("in");
    });
    setTimeout(sweep, 180);
    window.addEventListener("scroll", sweep, { passive: true });
  }

  /* Subtle hover spotlight (desktop only) */
  function initSpotlight() {
    if (!finePointer() || prefersReduced()) return;
    document.querySelectorAll(".proj").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* Universal Modals: Lightbox, Template Zoom (zero dup IDs), In-Portfolio PDF Viewer */
  let lastFocus = null;
  function ensureModal(id, titleText, narrow) {
    let m = document.getElementById(id);
    if (!m) {
      m = document.createElement("div");
      m.className = "modal-backdrop";
      m.id = id;
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      m.setAttribute("aria-labelledby", id + "Title");
      const dlg = document.createElement("div");
      dlg.className = "modal-dialog" + (narrow ? " narrow" : "");
      const head = document.createElement("div");
      head.className = "modal-head";
      const st = document.createElement("strong");
      st.id = id + "Title";
      st.textContent = titleText;
      const actions = document.createElement("div");
      actions.id = id + "Actions";
      actions.style.cssText = "display:flex;gap:8px;align-items:center;";
      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "btn btn-surface btn-sm js-close-modal";
      closeBtn.textContent = "Đóng ×";
      actions.appendChild(closeBtn);
      head.append(st, actions);
      const body = document.createElement("div");
      body.className = "modal-body";
      body.id = id + "Body";
      dlg.append(head, body);
      m.appendChild(dlg);
      document.body.appendChild(m);
    }
    return m;
  }

  function openModal(m) {
    lastFocus = document.activeElement;
    m.classList.add("open");
    const c = m.querySelector(".js-close-modal");
    if (c) c.focus();
  }
  function closeAll() {
    document.querySelectorAll(".modal-backdrop.open").forEach((m) => {
      m.classList.remove("open");
      if (m.id === "pdfModal") {
        const b = document.getElementById("pdfModalBody");
        if (b) b.textContent = ""; // clean iframe on close
      }
    });
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    lastFocus = null;
  }

  function initModals() {
    document.addEventListener("click", (e) => {
      if (e.target.closest(".js-close-modal") || e.target.classList?.contains("modal-backdrop")) {
        closeAll(); return;
      }
      const imgT = e.target.closest("[data-lightbox]");
      if (imgT) {
        const m = ensureModal("lightboxModal", "Xem minh chứng", false);
        document.getElementById("lightboxModalTitle").textContent = imgT.dataset.title || "Xem minh chứng";
        const body = document.getElementById("lightboxModalBody");
        body.textContent = "";
        const im = document.createElement("img");
        im.src = imgT.dataset.lightbox;
        im.alt = imgT.dataset.alt || imgT.dataset.title || "Minh chứng";
        body.appendChild(im);
        if (imgT.dataset.caption) {
          const p = document.createElement("p");
          p.style.cssText = "margin-top:12px;font-size:0.86rem;";
          p.textContent = imgT.dataset.caption;
          body.appendChild(p);
        }
        openModal(m);
        return;
      }
      const tplT = e.target.closest("[data-zoom-template]");
      if (tplT) {
        const src = document.getElementById(tplT.dataset.zoomTemplate);
        if (!src) return;
        const m = ensureModal("lightboxModal", "Xem sản phẩm", false);
        document.getElementById("lightboxModalTitle").textContent = tplT.dataset.title || "Xem sản phẩm";
        const body = document.getElementById("lightboxModalBody");
        body.textContent = "";
        const clone = src.cloneNode(true);
        clone.removeAttribute("id");
        clone.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
        body.appendChild(clone);
        openModal(m);
        return;
      }
      const pdfT = e.target.closest("[data-pdf-view]");
      if (pdfT) {
        e.preventDefault();
        const url = pdfT.dataset.pdfView;
        const label = pdfT.dataset.pdfTitle || "Xem tài liệu PDF";
        const m = ensureModal("pdfModal", label, false);
        document.getElementById("pdfModalTitle").textContent = label;
        const acts = document.getElementById("pdfModalActions");
        acts.querySelectorAll(".pdf-extra-link").forEach((x) => x.remove());
        const openNew = document.createElement("a");
        openNew.className = "btn btn-primary btn-sm pdf-extra-link";
        openNew.href = url; openNew.target = "_blank"; openNew.rel = "noopener";
        openNew.textContent = "Mở tab mới ↗";
        const dl = document.createElement("a");
        dl.className = "btn btn-surface btn-sm pdf-extra-link";
        dl.href = url; dl.download = "";
        dl.textContent = "Tải xuống";
        acts.insertBefore(dl, acts.firstChild);
        acts.insertBefore(openNew, acts.firstChild);

        const body = document.getElementById("pdfModalBody");
        body.textContent = "";
        const fr = document.createElement("iframe");
        fr.className = "pdf-frame";
        fr.src = url;
        fr.title = label;
        body.appendChild(fr);
        openModal(m);
      }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
  }

  /* Copy buttons */
  function initCopy() {
    document.addEventListener("click", (e) => {
      const b = e.target.closest(".js-copy");
      if (!b) return;
      const tgt = b.dataset.copyTarget ? document.getElementById(b.dataset.copyTarget) : null;
      const val = b.dataset.copyValue || (tgt ? tgt.textContent : "");
      if (val) copyText(val.trim(), b.dataset.copyMsg || "Đã sao chép.");
    });
  }

  /* APP 1: File Explorer */
  function initExplorer() {
    const img = document.getElementById("shotImg");
    if (!img) return;
    const steps = [
      { n: 1, time: "12:53 PM", src: "../assets/bai1/step-01-tao-thu-muc.webp", path: "D:\\", title: "Bước 1 — Tạo thư mục gốc", cap: "Tạo D:\\ThucHanh_NguyenDuyCuong (đã làm mờ 3 thư mục cá nhân trên ổ D)." },
      { n: 2, time: "12:54 PM", src: "../assets/bai1/step-02-tao-tep-ghichu.webp", path: "D:\\ThucHanh_NguyenDuyCuong", title: "Bước 2 — Tạo tệp đầu tiên", cap: "Tạo GhiChuQuanTrong.txt. (0 KB)." },
      { n: 3, time: "12:54 PM", src: "../assets/bai1/step-03-doi-ten-tep.webp", path: "D:\\ThucHanh_NguyenDuyCuong", title: "Bước 3 — Đổi tên tệp", cap: "Đổi tên sang GhiChu.txt. (0 KB)." },
      { n: 4, time: "12:55 PM", src: "../assets/bai1/step-04-tao-thu-muc-tailieu.webp", path: "D:\\ThucHanh_NguyenDuyCuong\\TaiLieu", title: "Bước 4 — Tạo thư mục con TaiLieu", cap: "Bên trong chứa GhiChuQuanTrong.txt." },
      { n: 5, time: "12:58 PM", src: "../assets/bai1/step-05-danh-sach-3-muc.webp", path: "D:\\ThucHanh_NguyenDuyCuong", title: "Bước 5 — Danh sách 3 mục", cap: "TaiLieu, DiChuyen.txt. (0 KB), GhiChuQuanTrong.txt. (0 KB)." },
      { n: 6, time: "12:58 PM", src: "../assets/bai1/step-06-di-chuyen-vao-tailieu.webp", path: "D:\\ThucHanh_NguyenDuyCuong\\TaiLieu", title: "Bước 6 — Di chuyển vào TaiLieu", cap: "Chuyển DiChuyen.txt. vào TaiLieu (đủ 2 tệp)." },
      { n: 7, time: "12:59 PM", src: "../assets/bai1/step-07-menu-xoa-tep.webp", path: "D:\\ThucHanh_NguyenDuyCuong\\TaiLieu", title: "Bước 7 — Phát hiện dấu chấm thừa .txt.", cap: "Menu WinRAR hiện \"GhiChuQuanTrong.txt..rar\" do Windows ẩn đuôi tệp." },
      { n: 8, time: "12:59 PM", src: "../assets/bai1/step-08-xoa-vinh-vien.webp", path: "D:\\ThucHanh_NguyenDuyCuong\\TaiLieu", title: "Bước 8 — Xóa vĩnh viễn", cap: "Xác nhận Shift+Delete tệp DiChuyen.txt. (0 bytes)." },
      { n: 9, time: "1:02 PM", src: "../assets/bai1/step-09-recycle-bin-properties.webp", path: "Recycle Bin › Properties", title: "Bước 9 — Properties trong Recycle Bin", cap: "Origin: TaiLieu, Deleted: 10/17/2026 12:59:10 PM, nút Restore." },
      { n: 10, time: "1:03 PM", src: "../assets/bai1/step-10-khoi-phuc-thanh-cong.webp", path: "D:\\ThucHanh_NguyenDuyCuong\\TaiLieu", title: "Bước 10 — Khôi phục thành công", cap: "GhiChuQuanTrong.txt. trở lại đúng vị trí cũ trong TaiLieu." }
    ];
    let cur = 0;
    const crumb = document.getElementById("explorerCrumb");
    const cap = document.getElementById("shotCap");
    const zoom = document.getElementById("shotZoomBtn");
    const films = Array.from(document.querySelectorAll(".film-btn"));

    function show(idx) {
      cur = (idx + steps.length) % steps.length;
      const s = steps[cur];
      img.src = s.src; img.alt = s.title;
      img.dataset.lightbox = s.src; img.dataset.title = `${s.title} (${s.time})`; img.dataset.caption = s.cap;
      if (zoom) { zoom.dataset.lightbox = s.src; zoom.dataset.title = `${s.title} (${s.time})`; zoom.dataset.caption = s.cap; }
      if (crumb) crumb.textContent = s.path;
      if (cap) {
        cap.textContent = "";
        const st = document.createElement("strong");
        st.textContent = `${s.title} · ${s.time}: `;
        cap.append(st, document.createTextNode(s.cap));
      }
      films.forEach((b, i) => b.classList.toggle("active", i === cur));
      document.querySelectorAll("[data-jump-step]").forEach((tb) => tb.classList.toggle("active", Number(tb.dataset.jumpStep) === s.n));
    }
    films.forEach((b, i) => b.addEventListener("click", () => show(i)));
    document.getElementById("stepPrev")?.addEventListener("click", () => show(cur - 1));
    document.getElementById("stepNext")?.addEventListener("click", () => show(cur + 1));
    document.querySelectorAll(".tree-folder").forEach((b) => b.addEventListener("click", () => {
      const li = b.closest(".tree-node");
      b.setAttribute("aria-expanded", String(!li.classList.toggle("collapsed")));
    }));
    document.querySelectorAll("[data-jump-step]").forEach((b) => b.addEventListener("click", () => show(Number(b.dataset.jumpStep) - 1)));
    document.querySelectorAll("[data-tree-mode]").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll("[data-tree-mode]").forEach((x) => x.classList.toggle("active", x === b));
      const real = document.getElementById("treeReal"), prop = document.getElementById("treeProposed");
      if (real) real.style.display = b.dataset.treeMode === "real" ? "block" : "none";
      if (prop) prop.style.display = b.dataset.treeMode === "proposed" ? "block" : "none";
    }));

    // Filename builder
    const strip = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");
    const ids = ["fnDate", "fnCourse", "fnType", "fnTopic", "fnVersion", "fnExt"];
    const els = ids.map((id) => document.getElementById(id));
    const res = document.getElementById("fnResult"), msg = document.getElementById("fnMsg");
    function build() {
      if (!res) return;
      const [d, c, t, tp, v, ex] = els.map((e) => e?.value || "");
      const bad = /[\\/:*?"<>|]/.test(tp), dot = /\.\s*$/.test(tp);
      const clean = strip(tp).replace(/[^a-zA-Z0-9\s]+/g, " ").trim().split(/\s+/).filter(Boolean)
        .map((w) => w[0].toUpperCase() + w.slice(1)).join("") || "TaiLieu";
      res.textContent = `${(d || "2026-12-29").replace(/-/g, "")}_${c}_${t}_${clean}_${v}.${ex}`;
      const warns = [];
      if (bad) warns.push("Đã loại ký tự cấm trên Windows (\\ / : * ? \" < > |).");
      if (dot) warns.push("Đã bỏ dấu chấm thừa cuối tên (tránh lỗi .txt.).");
      if (msg) msg.textContent = warns.join(" ");
    }
    els.forEach((e) => { e?.addEventListener("input", build); e?.addEventListener("change", build); });
    document.getElementById("fnCopy")?.addEventListener("click", () => copyText(res.textContent, "Đã sao chép tên tệp chuẩn."));
    build(); show(0);
  }

  /* APP 2: Research Lab */
  function initResearch() {
    const q = document.getElementById("queryInput"), h = document.getElementById("queryHint");
    if (q) {
      document.querySelectorAll(".op-btn").forEach((b) => b.addEventListener("click", () => {
        q.value = b.dataset.replace ? b.dataset.replace : (q.value.trim() + " " + b.dataset.insert).trim();
        if (h) h.textContent = b.dataset.hint || "";
        q.focus();
      }));
      document.getElementById("queryCopy")?.addEventListener("click", () => copyText(q.value.trim(), "Đã sao chép truy vấn."));
    }
    const cards = Array.from(document.querySelectorAll(".src-card"));
    if (!cards.length) return;
    let cat = "all", ver = "all";
    const cnt = document.getElementById("srcCount");
    const run = () => {
      let n = 0;
      cards.forEach((c) => {
        const show = (cat === "all" || c.dataset.cat === cat) && (ver === "all" || c.dataset.verify === ver);
        c.classList.toggle("is-hidden", !show); if (show) n++;
      });
      if (cnt) cnt.textContent = `${n} / ${cards.length} nguồn`;
    };
    document.querySelectorAll("[data-cat-filter]").forEach((b) => b.addEventListener("click", () => {
      cat = b.dataset.catFilter;
      document.querySelectorAll("[data-cat-filter]").forEach((x) => x.classList.toggle("active", x === b)); run();
    }));
    document.querySelectorAll("[data-verify-filter]").forEach((b) => b.addEventListener("click", () => {
      ver = b.dataset.verifyFilter;
      document.querySelectorAll("[data-verify-filter]").forEach((x) => x.classList.toggle("active", x === b)); run();
    }));
    run();
  }

  /* APP 3: Prompt Playground (offline replay from 3.docx) */
  function initPrompts() {
    const dataEl = document.getElementById("promptData");
    if (!dataEl) return;
    const TASKS = JSON.parse(dataEl.textContent);
    let tk = "t1", mode = "v3", timer = null;
    const pEl = document.getElementById("psPrompt"), oEl = document.getElementById("psOutput");
    const meta = document.getElementById("psMeta"), tags = document.getElementById("psTags");
    const single = document.getElementById("psSingle"), diff = document.getElementById("psDiff");
    const cp = document.getElementById("psCopy");

    function typeOut(txt, anim) {
      clearInterval(timer);
      if (!anim || prefersReduced()) { oEl.textContent = txt; return; }
      oEl.textContent = ""; let i = 0;
      timer = setInterval(() => { i += 10; oEl.textContent = txt.slice(0, i); if (i >= txt.length) clearInterval(timer); }, 15);
    }
    function render(anim) {
      const t = TASKS[tk]; if (!t) return;
      if (mode === "compare") {
        single.style.display = "none"; diff.style.display = "grid"; diff.textContent = "";
        ["v1", "v2", "v3"].forEach((k) => {
          const v = t.versions[k];
          const col = document.createElement("div"); col.className = "diff-col" + (k === "v3" ? " hi" : "");
          const hd = document.createElement("strong"); hd.textContent = v.label;
          const pr = document.createElement("pre"); pr.textContent = v.prompt;
          const nt = document.createElement("p"); nt.style.cssText = "font-size:0.76rem;margin-top:8px;"; nt.textContent = v.output;
          col.append(hd, pr, nt); diff.appendChild(col);
        });
        return;
      }
      single.style.display = "flex"; diff.style.display = "none";
      const v = t.versions[mode];
      pEl.textContent = v.prompt; meta.textContent = `${v.label} · ${t.source}`;
      tags.textContent = "";
      v.tags.forEach((tg) => {
        const sp = document.createElement("span");
        sp.className = "tag" + (mode === "v3" ? " tag-ok" : "");
        sp.textContent = tg; tags.appendChild(sp);
      });
      typeOut(v.output, anim);
      if (cp) cp.onclick = () => copyText(v.prompt, `Đã sao chép ${v.label}.`);
    }
    document.querySelectorAll("[data-ps-task]").forEach((b) => b.addEventListener("click", () => {
      tk = b.dataset.psTask;
      document.querySelectorAll("[data-ps-task]").forEach((x) => x.classList.toggle("active", x === b)); render(false);
    }));
    document.querySelectorAll("[data-ps-mode]").forEach((b) => b.addEventListener("click", () => {
      mode = b.dataset.psMode;
      document.querySelectorAll("[data-ps-mode]").forEach((x) => x.classList.toggle("active", x === b)); render(false);
    }));
    document.getElementById("psReplay")?.addEventListener("click", () => {
      if (mode === "compare") { mode = "v3"; document.querySelectorAll("[data-ps-mode]").forEach((x) => x.classList.toggle("active", x.dataset.psMode === "v3")); }
      render(true);
    });
    const sd = document.getElementById("scaleDesc");
    document.querySelectorAll(".scale-btn").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll(".scale-btn").forEach((x) => x.classList.toggle("active", x === b));
      if (sd) sd.textContent = b.dataset.desc || "";
    }));
    render(false);
  }

  /* APP 4: Workspace */
  function initWorkspace() {
    document.querySelectorAll("[data-ws-tab]").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll("[data-ws-tab]").forEach((x) => x.classList.toggle("active", x === b));
      document.querySelectorAll(".ws-view").forEach((v) => v.classList.toggle("is-hidden", v.id !== b.dataset.wsTab));
    }));
    document.querySelectorAll(".k-card").forEach((c) => c.addEventListener("click", () => {
      const m = ensureModal("taskModal", c.dataset.title || "Chi tiết tác vụ", true);
      document.getElementById("taskModalTitle").textContent = c.dataset.title || "Chi tiết tác vụ";
      const body = document.getElementById("taskModalBody"); body.textContent = "";
      [["Trạng thái", c.dataset.status], ["Hạn", c.dataset.due], ["Đầu ra", c.dataset.out], ["Nguồn", c.dataset.src]]
        .forEach(([k, val]) => {
          const p = document.createElement("p");
          const s = document.createElement("strong"); s.textContent = k + ": ";
          p.append(s, document.createTextNode(val || "—")); body.appendChild(p);
        });
      openModal(m);
    }));
  }

  /* APP 5: Studio switchers */
  function initStudio() {
    [["data-imgp-tab", "data-imgp-panel"], ["data-draft-tab", "data-draft-panel"]].forEach(([tabA, panA]) => {
      document.querySelectorAll(`[${tabA}]`).forEach((b) => b.addEventListener("click", () => {
        const mode = b.getAttribute(tabA);
        document.querySelectorAll(`[${tabA}]`).forEach((x) => x.classList.toggle("active", x === b));
        document.querySelectorAll(`[${panA}]`).forEach((p) => { p.style.display = mode === "all" || p.getAttribute(panA) === mode ? "block" : "none"; });
      }));
    });
  }

  /* APP 6: Wizard + Mini Quiz (supplemental) */
  function initEthics() {
    const wiz = document.getElementById("aiWizard");
    if (wiz) {
      const st = { stage: null, data: null, verify: null };
      const out = document.getElementById("wizOut");
      const update = () => {
        if (!st.stage || !st.data || !st.verify) return;
        let cls = "tag-ok", h = "Được phép — cần khai báo", d = "Lưu prompt, trích dẫn APA 7 và tự biên tập bằng tư duy cá nhân.";
        if (st.data === "sensitive") { cls = "tag-danger"; h = "Dừng lại — rủi ro dữ liệu"; d = "Ẩn danh hóa tên bên/CCCD/NDA theo Luật BVDLCN 91/2025 & NĐ 356/2025 trước khi dùng AI công cộng."; }
        else if (st.stage === "exam") { cls = "tag-danger"; h = "Không được phép — gian lận"; d = "Cấm AI làm hộ bài thi/kiểm tra độc lập (tham chiếu UEH QĐ 4002/QĐ-ĐHKT-NCPTGKTC)."; }
        else if (st.verify === "no") { cls = "tag-warn"; h = "Cần kiểm chứng trước khi dùng"; d = "Đối chiếu điều luật, số kỳ tạp chí & DOI tại nguồn chính thống (bài học từ Bài 2)."; }
        out.textContent = "";
        const tg = document.createElement("span"); tg.className = "tag " + cls; tg.textContent = h;
        const p = document.createElement("p"); p.style.cssText = "margin-top:8px;font-size:0.86rem;"; p.textContent = d;
        out.append(tg, p);
      };
      wiz.querySelectorAll(".wiz-opt").forEach((b) => b.addEventListener("click", () => {
        st[b.dataset.grp] = b.dataset.val;
        wiz.querySelectorAll(`.wiz-opt[data-grp="${b.dataset.grp}"]`).forEach((x) => x.classList.toggle("selected", x === b));
        update();
      }));
    }

    const qz = document.getElementById("quizBox");
    if (qz) {
      const QS = [
        { q: "1. Văn bản nào thay thế NĐ 13/2023/NĐ-CP từ 01/01/2026?", opts: ["Nghị định 356/2025/NĐ-CP (hướng dẫn Luật 91/2025/QH15)", "Nghị định 145/2020/NĐ-CP", "Luật Thương mại 2005"], a: 0, e: "NĐ 13/2023 hết hiệu lực 01/01/2026, thay bởi Luật 91/2025 & NĐ 356/2025." },
        { q: "2. Theo K1 Đ.12a Luật SHTT 07/2022/QH15, tác phẩm hoàn toàn do AI tự tạo:", opts: ["Thuộc bản quyền nhà phát hành AI", "Không thỏa điều kiện 'tác giả là con người'", "Bảo hộ 50 năm như tại Anh"], a: 1, e: "Pháp luật VN hiện yêu cầu tác giả là con người trực tiếp sáng tạo." },
        { q: "3. Khi AI gợi ý tài liệu tham khảo, bước bắt buộc là:", opts: ["Dùng ngay nếu tên nghe học thuật", "Kiểm chứng mục lục gốc, số kỳ, NXB & DOI/URL", "Chỉ ghi 'AI tổng hợp'"], a: 1, e: "Bài 2 ghi nhận thực tế sai NXB, sai số kỳ & mục lục không khớp." },
        { q: "4. Trường nào trong bảng so sánh có Quyết định chính thức QĐ 4002 (18/12/2025)?", opts: ["ĐHQGHN", "HUST", "UEH"], a: 2, e: "QĐ 4002/QĐ-ĐHKT-NCPTGKTC (18/12/2025) là văn bản chính thức của UEH." },
        { q: "5. Cách xử lý hợp đồng có điều khoản NDA khi cần hỏi AI:", opts: ["Dán nguyên bản PDF kèm tên công ty", "Ẩn danh hóa toàn bộ dữ liệu định danh trước", "Gửi ảnh chụp lên AI công cộng"], a: 1, e: "Ẩn danh bảo vệ bí mật kinh doanh & tuân thủ Luật BVDLCN 91/2025." }
      ];
      let score = 0; const done = new Set();
      const sc = document.getElementById("quizScore");
      const draw = () => {
        qz.textContent = "";
        QS.forEach((it, qi) => {
          const card = document.createElement("div"); card.className = "card-clean"; card.style.marginBottom = "10px";
          const qt = document.createElement("strong"); qt.textContent = it.q;
          const ex = document.createElement("p"); ex.style.cssText = "font-size:0.82rem;margin-top:8px;display:none;"; ex.textContent = it.e;
          card.appendChild(qt);
          const btns = it.opts.map((op, oi) => {
            const bt = document.createElement("button"); bt.type = "button"; bt.className = "quiz-choice"; bt.textContent = op;
            bt.addEventListener("click", () => {
              if (done.has(qi)) return; done.add(qi);
              btns.forEach((x, bi) => { x.disabled = true; if (bi === it.a) x.classList.add("correct"); else if (bi === oi) x.classList.add("wrong"); });
              if (oi === it.a) score++;
              ex.style.display = "block";
              if (sc) sc.textContent = `${score}/${QS.length} đúng`;
            });
            card.appendChild(bt); return bt;
          });
          card.appendChild(ex); qz.appendChild(card);
        });
      };
      draw();
      document.getElementById("quizReset")?.addEventListener("click", () => { score = 0; done.clear(); if (sc) sc.textContent = "0/5 đúng"; draw(); });
    }
  }

  initTheme(); initNav(); initReveal(); initSpotlight(); initModals(); initCopy();
  initExplorer(); initResearch(); initPrompts(); initWorkspace(); initStudio(); initEthics();
})();
