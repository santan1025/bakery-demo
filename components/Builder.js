'use client';
import { useMemo, useState } from 'react';
import { site, money, waLink } from '@/lib/site';
import { useCart } from '@/lib/cart';
import CakeArt from '@/components/CakeArt';
import { WaIcon } from '@/components/Chrome';

const kg = (w) => (w < 1 ? `${w * 1000} g` : `${w} kg`);

function Swatches({ label, options, value, onChange, color }) {
  return (
    <fieldset className="opt">
      <legend>{label}</legend>
      <div className="swatches">
        {options.map((o, i) => (
          <button type="button" key={o.name} className={i === value ? 'sw on' : 'sw'} onClick={() => onChange(i)} aria-pressed={i === value}>
            {color && <i style={{ background: color(o) || 'transparent' }} className={color(o) ? '' : 'none'} />}
            {o.name}{o.extra ? <small>+{money(o.extra)}</small> : null}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Builder() {
  const b = site.builder;
  const { add, setOpen } = useCart();
  const [f, setF] = useState(1);
  const [fr, setFr] = useState(1);
  const [tp, setTp] = useState(0);
  const [dr, setDr] = useState(0);
  const [tiers, setTiers] = useState(1);
  const [w, setW] = useState(1);
  const [eggless, setEggless] = useState(true);
  const [msg, setMsg] = useState('Happy Birthday Riya');
  const [added, setAdded] = useState(false);

  const minW = b.minWeightForTiers[tiers] || 0;
  const weight = Math.max(w, minW);
  const flavour = b.flavours[f], frosting = b.frostings[fr], topping = b.toppings[tp], drip = b.drips[dr];
  const price = useMemo(() => Math.round(flavour.perKg * weight + frosting.extra + topping.extra + (b.tierExtra[tiers] || 0) + (eggless ? b.egglessExtra * weight : 0)), [flavour, weight, frosting, topping, tiers, eggless, b]);

  const art = { sponge: flavour.sponge, cream: frosting.cream, top: topping.top, drip: drip.color, tiers, message: msg };
  const summary = `${flavour.name} cake, ${kg(weight)}, ${tiers} tier${tiers > 1 ? 's' : ''}, ${frosting.name} frosting${drip.color ? `, ${drip.name.toLowerCase()} drip` : ''}, ${topping.name.toLowerCase()} on top${eggless ? ', eggless' : ''}${msg ? `, message: "${msg}"` : ''}`;

  function addToOrder() {
    add({ key: 'custom::' + summary, name: 'Custom cake', size: summary, price });
    setAdded(true);
    setTimeout(() => { setAdded(false); setOpen(true); }, 600);
  }

  return (
    <div className="builder">
      <div className="b-stage">
        <div className="b-cake" key={tiers}><CakeArt art={art} label={`Preview: ${summary}`} bg="transparent" fit="meet" viewBox="12 18 176 141" /></div>
        <div className="b-price">
          <span>Your cake</span>
          <strong>{money(price)}</strong>
          <small>{kg(weight)} · {flavour.name}{eggless ? ' · eggless' : ''}</small>
        </div>
      </div>
      <div className="b-panel">
        <Swatches label="Flavour" options={b.flavours} value={f} onChange={setF} color={(o) => o.sponge} />
        <Swatches label="Frosting" options={b.frostings} value={fr} onChange={setFr} color={(o) => o.cream} />
        <Swatches label="Drip" options={b.drips} value={dr} onChange={setDr} color={(o) => o.color} />
        <Swatches label="On top" options={b.toppings} value={tp} onChange={setTp} />
        <div className="opt-row">
          <fieldset className="opt">
            <legend>Tiers</legend>
            <div className="seg">
              {[1, 2, 3].map((t) => <button type="button" key={t} className={t === tiers ? 'on' : ''} onClick={() => setTiers(t)} aria-pressed={t === tiers}>{t}</button>)}
            </div>
          </fieldset>
          <fieldset className="opt">
            <legend>Weight</legend>
            <div className="seg">
              {b.weights.map((x) => (
                <button type="button" key={x} disabled={x < minW} className={x === weight ? 'on' : ''} onClick={() => setW(x)} aria-pressed={x === weight}>{kg(x)}</button>
              ))}
            </div>
          </fieldset>
        </div>
        <label className="field">Message on the cake
          <input value={msg} maxLength={b.messageMax} onChange={(e) => setMsg(e.target.value)} placeholder="Happy Birthday…" />
        </label>
        <label className="toggle"><input type="checkbox" checked={eggless} onChange={(e) => setEggless(e.target.checked)} /> Make it eggless (+{money(b.egglessExtra)}/kg)</label>
        <div className="b-actions">
          <button className={added ? 'btn add done' : 'btn add'} onClick={addToOrder}>{added ? 'Added ✓' : `Add to order · ${money(price)}`}</button>
          <a className="btn wa" href={waLink(`Hi ${site.business.name}! I designed this cake on your website:\n${summary}\nEstimated price: ${money(price)}\nCan you confirm?`)} target="_blank" rel="noopener"><WaIcon /> Ask on WhatsApp</a>
        </div>
        <p className="fine">Estimated price. The shop confirms the final price and date on WhatsApp.</p>
      </div>
    </div>
  );
}
