const { SOON_DAYS } = require('./config');

const DAY_MS = 24 * 60 * 60 * 1000; // one day, ms

/** Whole days from today to an ISO date; null without a date. */
function daysLeft(iso, today = new Date()) {
  if (!iso) return null;
  const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) / DAY_MS);
}

/** fresh | soon | expired | unknown */
function freshness(iso, today) {
  const d = daysLeft(iso, today);
  if (d === null) return 'unknown';
  if (d < 0) return 'expired';
  return d <= SOON_DAYS ? 'soon' : 'fresh';
}

function freshLabel(iso) {
  const d = daysLeft(iso);
  if (d === null) return 'без срока';
  if (d === 0) return 'сегодня';
  return d > 0 ? `ещё ${d} дн.` : `испорчен ${-d} дн. назад`;
}

const money = (n) =>
  n === null || n === undefined ? '—' : new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n);

/** Handlebars helpers, registered in app.js. Handlebars passes an options object last, so each takes only what it needs. */
const helpers = {
  eq: (a, b) => a === b,
  freshness: (iso) => freshness(iso),
  freshLabel: (iso) => freshLabel(iso),
  money: (n) => money(n),
  initial: (s) =>
    String(s || '?')
      .slice(0, 1)
      .toUpperCase(),
};

module.exports = { daysLeft, freshness, helpers };
