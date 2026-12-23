import { parseCron } from './cronParse.js';

const MONTH_NAMES = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function formatTimePart(minuteField, hourField) {
  if (minuteField === '*' && hourField === '*') return 'Every minute';
  if (minuteField.startsWith('*/') && hourField === '*') {
    return `Every ${minuteField.slice(2)} minutes`;
  }
  if (/^\d+$/.test(minuteField) && hourField === '*') {
    return `At minute ${minuteField} past every hour`;
  }
  if (/^\d+$/.test(minuteField) && /^\d+$/.test(hourField)) {
    return `At ${hourField.padStart(2, '0')}:${minuteField.padStart(2, '0')} UTC`;
  }
  if (/^\d+$/.test(minuteField) && hourField.startsWith('*/')) {
    return `Every ${hourField.slice(2)} hours at minute ${minuteField}`;
  }
  return `At minute ${minuteField}, hour ${hourField}`;
}

/**
 * Generates a readable English summary for a 5-field cron expression.
 * @param {string} expression
 * @returns {string}
 */
export function describeCron(expression) {
  const { fields, values } = parseCron(expression);
  const parts = [formatTimePart(fields.minute, fields.hour)];

  if (fields.dayOfMonth !== '*') {
    parts.push(`on day ${values.dayOfMonth.join(', ')} of the month`);
  }
  if (fields.month !== '*') {
    parts.push(`in ${values.month.map((m) => MONTH_NAMES[m]).join(', ')}`);
  }
  if (fields.dayOfWeek !== '*') {
    parts.push(`on ${values.dayOfWeek.map((d) => DAY_NAMES[d]).join(', ')}`);
  }
  return parts.join(', ');
}
