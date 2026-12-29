import { site, money } from '@/lib/site';

const DAY = 86400000;
const iso = (d) => d.toISOString().slice(0, 10);

// Date and time at the shop (not on the visitor's device).
export function shopNow(now = new Date()) {
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: site.timezone || 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const g = (t) => p.find((x) => x.type === t).value;
  return { date: `${g('year')}-${g('month')}-${g('day')}`, mins: Number(g('hour')) * 60 + Number(g('minute')) };
}

const addDays = (date, n) => iso(new Date(Date.parse(`${date}T00:00:00Z`) + n * DAY));

// First date the shop can take: later for custom cakes and after the same-day cut-off.
export function earliestDate(items, now = new Date()) {
  const { date, mins } = shopNow(now);
  if (items.some((i) => i.key.startsWith('custom::'))) return addDays(date, site.order.customLeadDays);
  const [h, m] = site.order.sameDayCutoff.split(':').map(Number);
  return mins < h * 60 + m ? date : addDays(date, 1);
}

// Time slots left on a date. Today only shows slots that have not started yet.
export function slotsFor(date, now = new Date()) {
  const n = shopNow(now);
  if (date !== n.date) return site.order.slots;
  return site.order.slots.filter((s) => {
    const [, h, ap] = s.match(/^(\d+)\s*(AM|PM)/);
    return ((Number(h) % 12) + (ap === 'PM' ? 12 : 0)) * 60 > n.mins;
  });
}

export const niceDate = (d) => (d ? new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${d}T00:00:00Z`)) : '');

export function orderProblems(f, items, now = new Date()) {
  const e = {};
  const min = earliestDate(items, now);
  if (f.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!f.date) e.date = 'Please choose a date.';
  else if (f.date < min) e.date = `The earliest date for this order is ${niceDate(min)}.`;
  if (!f.slot || !slotsFor(f.date, now).includes(f.slot)) e.slot = 'Please choose a time.';
  if (f.how === 'Delivery' && f.address.trim().length < 5) e.address = 'Please enter the delivery address.';
  return e;
}

export function orderMessage(items, total, f) {
  const lines = items.map((i) => `• ${i.qty} × ${i.name}${i.size ? ` (${i.size})` : ''} = ${money(i.price * i.qty)}`);
  return [
    `Hi ${site.business.name}! I'd like to order:`,
    ...lines,
    `*Total: ${money(total)}*`,
    '',
    !!f.name.trim() && `Name: ${f.name.trim()}`,
    `${f.how}${f.date ? `: ${niceDate(f.date)}` : ''}${f.slot ? `, ${f.slot}` : ''}`,
    f.how === 'Delivery' && !!f.address.trim() && `Address: ${f.address.trim()}`,
    !!f.note.trim() && `Note: ${f.note.trim()}`,
    '',
    'Please confirm the price and time.',
  ].filter((l) => typeof l === 'string').join('\n').replace(/\n{3,}/g, '\n\n');
}
