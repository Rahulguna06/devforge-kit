import { describeCron } from './cronDescribe.js';

/** Common ready-to-use 5-field cron schedule presets (UTC). */
export const CRON_PRESETS = [
  { id: 'every-minute', label: 'Every minute', expression: '* * * * *' },
  { id: 'every-5m', label: 'Every 5 minutes', expression: '*/5 * * * *' },
  { id: 'every-15m', label: 'Every 15 minutes', expression: '*/15 * * * *' },
  { id: 'hourly', label: 'Hourly (on the hour)', expression: '0 * * * *' },
  { id: 'daily-midnight', label: 'Daily at midnight', expression: '0 0 * * *' },
  { id: 'daily-9am', label: 'Daily at 09:00 UTC', expression: '0 9 * * *' },
  { id: 'weekdays-9am', label: 'Weekdays at 09:00 UTC', expression: '0 9 * * 1-5' },
  { id: 'weekly-sunday', label: 'Weekly on Sunday 00:00 UTC', expression: '0 0 * * 0' },
  { id: 'monthly-first', label: 'First of month 00:00 UTC', expression: '0 0 1 * *' },
];

/**
 * Returns presets enriched with human-readable descriptions.
 * @param {string} [query='']
 */
export function listCronPresets(query = '') {
  const q = String(query ?? '').trim().toLowerCase();
  return CRON_PRESETS
    .map((p) => ({ ...p, description: describeCron(p.expression) }))
    .filter((p) => !q || p.id.includes(q) || p.label.toLowerCase().includes(q) || p.expression.includes(q));
}
