window.storeTrendData = window.storeTrendData || {};
window.storeTrendData.outer = window.storeTrendData.outer || [];
window.__dashboardDataLoads = window.__dashboardDataLoads || [];
window.__dashboardDataLoads.push((async () => {
  const loadScript = src => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
  await loadScript('./store-trend-data-outer.part1.js');
  await loadScript('./store-trend-data-outer.part2.js');
  await loadScript('./store-trend-data-outer.part3.js');
})());
