import config from '@/site.config';

export const site = config;

// Adds the hosting sub-folder (if any) to paths like '/photos/cake.jpg'.
export const asset = (p) => (p && p.startsWith('/') ? (process.env.NEXT_PUBLIC_BASE_PATH || '') + p : p);

export const money = (n) => '₹' + Number(n).toLocaleString('en-IN');

export function waLink(text) {
  const num = String(config.contact.whatsapp || '').replace(/\D/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent([config.demo?.enabled && text && config.demo.messageLabel && `[${config.demo.messageLabel}]`, text].filter(Boolean).join('\n'))}`;
}

export const telLink = () => 'tel:' + String(config.contact.phone || '').replace(/[^\d+]/g, '');

export function mapEmbedUrl() {
  return `https://www.google.com/maps?q=${encodeURIComponent(config.contact.mapQuery)}&output=embed`;
}
export function mapLink() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.contact.mapQuery)}`;
}

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + (m || 0); };
export const fmtTime = (t) => {
  const [h, m] = t.split(':').map(Number);
  const ap = h >= 12 ? 'PM' : 'AM';
  const hh = h % 12 || 12;
  return m ? `${hh}:${String(m).padStart(2, '0')} ${ap}` : `${hh} ${ap}`;
};

// Shop status in the shop's own time zone (default India), whatever the visitor's clock says.
export function openStatus(now = new Date()) {
  const tz = config.timezone || 'Asia/Kolkata';
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'long', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(now);
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const day = get('weekday');
  const mins = (Number(get('hour')) % 24) * 60 + Number(get('minute'));
  const today = config.hours.find((h) => h.day === day);
  if (today && !today.closed && mins >= toMin(today.open) && mins < toMin(today.close)) {
    return { open: true, label: `Open now · closes ${fmtTime(today.close)}` };
  }
  if (today && !today.closed && mins < toMin(today.open)) return { open: false, label: `Closed · opens ${fmtTime(today.open)}` };
  const idx = DAYS.indexOf(day);
  for (let i = 1; i <= 7; i++) {
    const d = DAYS[(idx + i) % 7];
    const h = config.hours.find((x) => x.day === d);
    if (h && !h.closed) return { open: false, label: `Closed · opens ${i === 1 ? 'tomorrow' : d} ${fmtTime(h.open)}` };
  }
  return { open: false, label: 'Closed' };
}

export const itemById = (id) => config.menu.find((m) => m.id === id);
