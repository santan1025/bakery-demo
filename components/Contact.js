'use client';
import { useState } from 'react';
import { site, waLink, mapEmbedUrl, mapLink, telLink } from '@/lib/site';
import { WaIcon, OpenBadge, HoursTable } from '@/components/Chrome';

const blank = { name: '', phone: '', topic: 'Custom cake order', date: '', message: '' };

export function ContactForm() {
  const [f, setF] = useState(blank);
  const [state, setState] = useState({ status: 'idle', msg: '' });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const key = site.contact.web3formsKey;

  function validate() {
    const e = {};
    if (f.name.trim().length < 2) e.name = 'Please enter your name.';
    if (f.phone.replace(/\D/g, '').length < 10) e.phone = 'Please enter a 10-digit mobile number.';
    if (f.message.trim().length < 5) e.message = 'Tell us a little about what you need.';
    setErrors(e);
    return !Object.keys(e).length;
  }
  const text = () => `Hi ${site.business.name}!\nName: ${f.name}\nPhone: ${f.phone}\nAbout: ${f.topic}${f.date ? `\nDate needed: ${f.date}` : ''}\n\n${f.message}`;

  function openWhatsApp(e) {
    if (!validate()) { e.preventDefault(); return; }
    setState({ status: 'ok', msg: 'WhatsApp opens with your message. Press send there and we will reply soon.' });
  }

  async function submit(e) {
    e.preventDefault();
    if (!validate() || !key) return;
    setState({ status: 'sending', msg: '' });
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: key, subject: `Website enquiry: ${f.topic}`, from_name: site.business.name, ...f }),
      });
      const j = await r.json();
      if (!j.success) throw new Error(j.message);
      setState({ status: 'ok', msg: 'Thank you! We got your message and will call or WhatsApp you soon.' });
      setF(blank);
    } catch {
      setState({ status: 'err', msg: 'Could not send right now. Please use the WhatsApp button instead.' });
    }
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="two">
        <label className="field">Your name<input value={f.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} />{errors.name && <em>{errors.name}</em>}</label>
        <label className="field">Mobile number<input type="tel" inputMode="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" placeholder="98xxxxxxxx" aria-invalid={!!errors.phone} />{errors.phone && <em>{errors.phone}</em>}</label>
      </div>
      <div className="two">
        <label className="field">What is it about?
          <select value={f.topic} onChange={set('topic')}>
            <option>Custom cake order</option><option>Bulk or office order</option><option>Question about the menu</option><option>Feedback</option>
          </select>
        </label>
        <label className="field">Date needed (optional)<input type="date" value={f.date} onChange={set('date')} /></label>
      </div>
      <label className="field">Message<textarea rows={4} value={f.message} onChange={set('message')} placeholder="Flavour, weight, theme, message on the cake…" aria-invalid={!!errors.message} />{errors.message && <em>{errors.message}</em>}</label>
      {key ? (
        <button className="btn wa" type="submit" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending…' : 'Send message'}</button>
      ) : (
        <a className="btn wa" href={waLink(text())} target="_blank" rel="noopener" onClick={openWhatsApp}><WaIcon /> Send on WhatsApp</a>
      )}
      {state.msg && <p className={`form-msg ${state.status}`} role="status">{state.msg}</p>}
    </form>
  );
}

export function VisitBlock() {
  const c = site.contact;
  return (
    <div className="visit">
      <div className="visit-info">
        <h3>{site.business.name}</h3>
        <OpenBadge />
        <address>{c.addressLines.map((l) => <span key={l}>{l}</span>)}</address>
        <div className="row-btns">
          {c.mapQuery && <a className="btn" href={mapLink()} target="_blank" rel="noopener">Get directions</a>}
          <a className="btn ghost" href={telLink()}>Call {c.phone}</a>
        </div>
        <HoursTable />
      </div>
      <div className="map">
        {!c.mapQuery ? <p className="map-empty">Your shop’s Google map goes here, with a directions button.</p> : <iframe title={`Map showing ${site.business.name}`} src={mapEmbedUrl()} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />}
      </div>
    </div>
  );
}
