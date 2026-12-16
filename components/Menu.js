'use client';
import { useState } from 'react';
import { site, money } from '@/lib/site';
import { useCart } from '@/lib/cart';
import { Picture } from '@/components/CakeArt';

export function MenuCard({ item }) {
  const { add } = useCart();
  const sizes = item.prices ? Object.entries(item.prices) : null;
  const [size, setSize] = useState(sizes ? sizes[0][0] : null);
  const [added, setAdded] = useState(false);
  const price = sizes ? item.prices[size] : item.price;
  const onAdd = () => {
    add({ key: `${item.id}::${size || '-'}`, name: item.name, size, price });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };
  return (
    <article className="card">
      <Picture photo={item.photo} art={item.art} alt={item.name} />
      <div className="card-body">
        <div className="tags">
          {item.bestseller && <span className="tag hot">Bestseller</span>}
          {item.eggless && <span className="tag veg">Eggless</span>}
        </div>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="buy">
          {sizes ? (
            <div className="sizes" role="group" aria-label={`Size for ${item.name}`}>
              {sizes.map(([s, p]) => (
                <button key={s} className={s === size ? 'on' : ''} onClick={() => setSize(s)} aria-pressed={s === size}>
                  {s}<b>{money(p)}</b>
                </button>
              ))}
            </div>
          ) : <span className="price">{money(item.price)}</span>}
          <button className={added ? 'btn add done' : 'btn add'} onClick={onAdd}>{added ? 'Added ✓' : 'Add'}</button>
        </div>
      </div>
    </article>
  );
}

export function MenuBrowser() {
  const cats = site.menuCategories;
  const [cat, setCat] = useState('all');
  const [eggless, setEggless] = useState(false);
  const [q, setQ] = useState('');
  const items = site.menu.filter((m) =>
    (cat === 'all' || m.category === cat) && (!eggless || m.eggless) &&
    (!q || (m.name + ' ' + m.description).toLowerCase().includes(q.toLowerCase())));
  return (
    <>
      <div className="filters">
        <div className="chips" role="tablist" aria-label="Menu categories">
          {[{ id: 'all', name: 'All' }, ...cats].map((c) => (
            <button key={c.id} role="tab" aria-selected={cat === c.id} className={cat === c.id ? 'chip on' : 'chip'} onClick={() => setCat(c.id)}>{c.name}</button>
          ))}
        </div>
        <div className="filter-row">
          <input type="search" placeholder="Search the menu" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the menu" />
          <label className="toggle"><input type="checkbox" checked={eggless} onChange={(e) => setEggless(e.target.checked)} /> Eggless only</label>
        </div>
      </div>
      {(cat === 'all' ? cats : cats.filter((c) => c.id === cat)).map((c) => {
        const list = items.filter((i) => i.category === c.id);
        if (!list.length) return null;
        return (
          <section key={c.id} className="menu-group">
            <h2>{c.name}</h2>
            <div className="grid">{list.map((i) => <MenuCard key={i.id} item={i} />)}</div>
          </section>
        );
      })}
      {!items.length && <p className="empty">Nothing matches that search. Try another word, or ask us on WhatsApp.</p>}
      {site.menuNote && <p className="note">{site.menuNote}</p>}
    </>
  );
}
