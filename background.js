/* Run before CSS; no network, tracking or cookies. */
(() => {
  const key = 'cybersparring.background.v1';
  let n = Math.random() < .5 ? 1 : 2;
  try {
    const previous = sessionStorage.getItem(key);
    if (previous === '1' || previous === '2') n = previous === '1' ? 2 : 1;
    sessionStorage.setItem(key, String(n));
  } catch (_) { /* Random fallback when storage is disabled. */ }
  document.documentElement.dataset.background = String(n);
})();
