/**
 * Simple parser for duration strings like '7d', '15m', '1h', '30s'
 * Returns milliseconds.
 */
const parseDurationToMs = (str) => {
  if (!str) return null;
  const match = String(str).match(/^(\d+)\s*(d|h|m|s)?$/i);
  if (!match) return null;
  const value = parseInt(match[1], 10);
  const unit = (match[2] || 's').toLowerCase();
  switch (unit) {
    case 'd':
      return value * 24 * 60 * 60 * 1000;
    case 'h':
      return value * 60 * 60 * 1000;
    case 'm':
      return value * 60 * 1000;
    case 's':
    default:
      return value * 1000;
  }
};

const msToMySQLDateTime = (ms) => {
  const d = new Date(Date.now() + ms);
  // Format as UTC 'YYYY-MM-DD HH:MM:SS'
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(
    d.getUTCHours()
  )}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
};

module.exports = { parseDurationToMs, msToMySQLDateTime };
