'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { site, money, waLink } from '@/lib/site';
import { useCart } from '@/lib/cart';
import { WaIcon } from '@/components/Chrome';
import { earliestDate, slotsFor, orderProblems, orderMessage } from '@/lib/order';

const blank = { name: '', how: 'Pickup', date: '', slot: '', address: '', note: '' };

function Problem({ id, text }) {
  return text ? <em id={id}>{text}</em> : null;
}

export default function CartDrawer() {
  const { items, setQty, clear, count, total, open, setOpen } = useCart();
  const [f, setF] = useState(blank);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const panel = useRef(null);
  const closeBtn = useRef(null);
  const from = useRef(null);

  useEffect(() => {
    if (!open) return;
    from.current = document.activeElement;
    closeBtn.current?.focus({ preventScroll: true });
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      if (from.current?.isConnected) from.current.focus({ preventScroll: true });
    };
  }, [open, setOpen]);
  useEffect(() => setSent(false), [items]);

  const set = (k) => (e) => {
    const v = e.target.value;
    setF((p) => ({ ...p, [k]: v, ...(k === 'date' && !slotsFor(v).includes(p.slot) ? { slot: '' } : {}) }));
    setErrors((p) => ({ ...p, [k]: undefined }));
    setSent(false);
  };
  const min = open ? earliestDate(items) : '';
  const custom = items.some((i) => i.key.startsWith('custom::'));
  const message = orderMessage(items, total, f);

  function send(e) {
    const problems = orderProblems(f, items);
    setErrors(problems);
    const first = Object.keys(problems)[0];
    if (!first) { setSent(true); return; }
    e.preventDefault();
    const field = ['name', 'date', 'slot', 'address'].find((k) => problems[k]);
    panel.current?.querySelector(`#order-${field}`)?.focus();
  }
  const bad = (k) => ({ id: `order-${k}`, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `order-${k}-err` : undefined });

  return (
    <>
      {count > 0 && !open && (
        <button className="order-bar" onClick={() => setOpen(true)}>
          <span>{count} item{count > 1 ? 's' : ''} · {money(total)}</span><b>View order</b>
        </button>
      )}
      <div className={open ? 'scrim show' : 'scrim'} onClick={() => setOpen(false)} />
      <div ref={panel} className={open ? 'drawer show' : 'drawer'} role="dialog" aria-modal="true" aria-label="Your order" inert={open ? undefined : ''}>
        <div className="drawer-head"><h2>Your order</h2><button ref={closeBtn} onClick={() => setOpen(false)} aria-label="Close">✕</button></div>
        {items.length === 0 ? (
          <div className="drawer-empty"><p>Nothing here yet.</p><Link className="btn" href="/menu/" onClick={() => setOpen(false)}>Browse the menu</Link></div>
        ) : (
          <>
            <ul className="lines">
              {items.map((i) => (
                <li key={i.key}>
                  <div><strong>{i.name}</strong>{i.size && <small>{i.size}</small>}<small>{money(i.price)} each</small></div>
                  <div className="qty">
                    <button onClick={() => setQty(i.key, i.qty - 1)} aria-label={`One less ${i.name}`}>−</button>
                    <span>{i.qty}</span>
                    <button onClick={() => setQty(i.key, i.qty + 1)} aria-label={`One more ${i.name}`}>+</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="total"><span>Total</span><strong>{money(total)}</strong></div>

            <fieldset className="opt how">
              <legend>How do you want it?</legend>
              <div className="seg">
                {['Pickup', 'Delivery'].map((h) => <button type="button" key={h} className={f.how === h ? 'on' : ''} aria-pressed={f.how === h} onClick={() => { setF({ ...f, how: h }); setErrors({ ...errors, address: undefined }); setSent(false); }}>{h}</button>)}
              </div>
            </fieldset>
            <label className="field">Your name
              <input {...bad('name')} value={f.name} onChange={set('name')} autoComplete="name" /><Problem id="order-name-err" text={errors.name} />
            </label>
            <div className="two tight">
              <label className="field">Date
                <input type="date" {...bad('date')} min={min} value={f.date} onChange={set('date')} /><Problem id="order-date-err" text={errors.date} />
              </label>
              <label className="field">Time
                <select {...bad('slot')} value={f.slot} onChange={set('slot')}>
                  <option value="">Choose</option>
                  {slotsFor(f.date).map((s) => <option key={s}>{s}</option>)}
                </select><Problem id="order-slot-err" text={errors.slot} />
              </label>
            </div>
            {custom && <p className="fine lead-time">A cake you design needs {site.order.customLeadDays} days to make.</p>}
            {f.how === 'Delivery' && (
              <label className="field">Delivery address
                <textarea rows={2} {...bad('address')} value={f.address} onChange={set('address')} autoComplete="street-address" /><Problem id="order-address-err" text={errors.address} />
                <small>{site.order.deliveryNote}</small>
              </label>
            )}
            <label className="field">Message on the cake or note (optional)
              <input id="order-note" value={f.note} onChange={set('note')} placeholder="e.g. Happy Birthday Aarav" />
            </label>

            <a className="btn wa" href={waLink(message)} target="_blank" rel="noopener" onClick={send}><WaIcon /> Send order on WhatsApp</a>
            {sent && <p className="form-msg" role="status">WhatsApp opens with your order typed in. Press send there to place it.</p>}
            <p className="fine">The shop confirms the final price and time on WhatsApp. No payment is taken here.</p>
            <details className="wa-preview">
              <summary>See the message the shop gets</summary>
              <div className="wa-chat"><p>{message}</p></div>
            </details>
            <button className="link" onClick={clear}>Clear order</button>
          </>
        )}
      </div>
    </>
  );
}
