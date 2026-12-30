// Apply the saved palette before the first stylesheet paints on page changes.
(() => {
  try {
    const saved = localStorage.getItem("ndc_v6_theme") || localStorage.getItem("ndc_v5_theme");
    if (saved === "light") document.documentElement.dataset.theme = "light";
  } catch {
    // Keep the dark HTML default when browser storage is disabled.
  }
})();
