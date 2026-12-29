'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site, asset, waLink, telLink, openStatus, fmtTime } from '@/lib/site';
import { useCart } from '@/lib/cart';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/menu/', label: 'Menu' },
  { href: '/custom-cake/', label: 'Design a cake' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/contact/', label: 'Contact' },
].filter((n) => n.href !== '/custom-cake/' || site.builder?.enabled);

export function Logo() {
  const b = site.business;
  return (
    <Link href="/" className="logo">
      {b.logo ? <img src={asset(b.logo)} alt="" /> : <span className="badge" aria-hidden="true">{b.logoText}</span>}
      <span>{b.shortName}</span>
    </Link>
  );
}

export function DemoBar() {
  const d = site.demo;
  if (!d?.enabled) return null;
  return (
    <aside className="demo-bar" aria-label="About this sample site">
      {d.text} <a href={d.linkUrl} target="_blank" rel="noopener">{d.linkText}</a>
    </aside>
  );
}

export function Header() {
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  const { count, setOpen } = useCart();
  useEffect(() => setMenu(false), [path]);
  const active = (h) => (h === '/' ? path === '/' : path?.startsWith(h.replace(/\/$/, '')));
  return (
    <header className="top">
      <div className="wrap bar">
        <Logo />
        <nav className={menu ? 'nav show' : 'nav'} aria-label="Main">
          {NAV.map((n) => <Link key={n.href} href={n.href} className={active(n.href) ? 'on' : ''}>{n.label}</Link>)}
        </nav>
        <div className="bar-actions">
          <button className="cart-btn" onClick={() => setOpen(true)} aria-label={`Your order, ${count} items`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h15l-1.5 9h-12L5 3H2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/></svg>
            {count > 0 && <b>{count}</b>}
          </button>
          <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}

export function OpenBadge() {
  const [s, setS] = useState(null);
  useEffect(() => { setS(openStatus()); const t = setInterval(() => setS(openStatus()), 60000); return () => clearInterval(t); }, []);
  if (!s) return <span className="status">&nbsp;</span>;
  return <span className={s.open ? 'status open' : 'status'}><i />{s.label}</span>;
}

export function HoursTable() {
  return (
    <table className="hours">
      <tbody>
        {site.hours.map((h) => (
          <tr key={h.day}><td>{h.day}</td><td>{h.closed ? 'Closed' : `${fmtTime(h.open)} – ${fmtTime(h.close)}`}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

const WaIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4a7.94 7.94 0 0 0-6.9 11.9L4 20l4.2-1.1a7.9 7.9 0 0 0 3.85 1h.01a7.94 7.94 0 0 0 5.54-13.58zM12.05 18.4a6.5 6.5 0 0 1-3.32-.91l-.24-.14-2.47.65.66-2.41-.16-.25a6.55 6.55 0 1 1 5.53 3.06zm3.6-4.9c-.2-.1-1.17-.58-1.35-.64s-.32-.1-.45.1-.5.64-.62.78-.23.15-.43.05a5.4 5.4 0 0 1-1.6-.98 5.98 5.98 0 0 1-1.1-1.37c-.12-.2 0-.3.09-.4.09-.1.2-.24.3-.36.1-.12.13-.2.2-.34.07-.14.03-.26-.02-.36-.05-.1-.45-1.08-.62-1.48-.16-.39-.33-.34-.45-.34h-.38a.73.73 0 0 0-.53.25 2.2 2.2 0 0 0-.69 1.64c0 .96.7 1.9.8 2.03.1.13 1.37 2.1 3.33 2.94.46.2.83.32 1.11.41.47.15.9.13 1.24.08.38-.06 1.17-.48 1.34-.94.16-.46.16-.85.12-.94-.05-.09-.18-.14-.38-.24z"/></svg>
);
export { WaIcon };

export function WhatsAppFab() {
  const { count } = useCart();
  if (count > 0) return null; // the order bar takes this spot when the cart has items
  return (
    <a className="wa-fab" href={waLink(`Hi ${site.business.name}! I'd like to place an order.`)} target="_blank" rel="noopener" aria-label="Order on WhatsApp">
      <WaIcon /><span>Order on WhatsApp</span>
    </a>
  );
}

export function Footer() {
  const b = site.business, c = site.contact;
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div>
          <Logo />
          <p>{b.description}</p>
        </div>
        <div>
          <h2>Visit</h2>
          {c.addressLines.map((l) => <p key={l}>{l}</p>)}
          <OpenBadge />
        </div>
        <div>
          <h2>Talk to us</h2>
          <p><a href={telLink()}>{c.phone}</a></p>
          <p><a href={waLink('Hi!')} target="_blank" rel="noopener">WhatsApp</a></p>
          {c.email && <p><a href={`mailto:${c.email}`}>{c.email}</a></p>}
          {c.instagram && <p><a href={c.instagram} target="_blank" rel="noopener">Instagram</a></p>}
          {c.facebook && <p><a href={c.facebook} target="_blank" rel="noopener">Facebook</a></p>}
        </div>
        <div>
          <h2>Pages</h2>
          {NAV.map((n) => <p key={n.href}><Link href={n.href}>{n.label}</Link></p>)}
        </div>
      </div>
      <div className="wrap foot-base">
        <span>© {new Date().getFullYear()} {b.name}</span>
        <span>Website by <a href="https://yatharthayaenterprise.com" target="_blank" rel="noopener">Yatharthaya Enterprises</a></span>
      </div>
    </footer>
  );
}
