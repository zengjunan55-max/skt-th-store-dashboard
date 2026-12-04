window.productTrendData = window.productTrendData || {};
window.productTrendData.outer = window.productTrendData.outer || [];
window.__dashboardDataLoads = window.__dashboardDataLoads || [];
window.__dashboardDataLoads.push((async () => {
  const loadScript = src => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
  await loadScript('./product-trend-data-outer.part1.js');
  await loadScript('./product-trend-data-outer.part2.js');
  await loadScript('./product-trend-data-outer.part3.js');
})());
