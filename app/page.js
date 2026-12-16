import Link from 'next/link';
import { site, waLink, itemById } from '@/lib/site';
import { Picture } from '@/components/CakeArt';
import { MenuCard } from '@/components/Menu';
import Gallery from '@/components/Gallery';
import { VisitBlock } from '@/components/Contact';
import { WaIcon, OpenBadge } from '@/components/Chrome';

export default function Home() {
  const h = site.home;
  const heroItem = itemById(h.heroImage);
  const featured = h.featuredIds.map(itemById).filter(Boolean);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <OpenBadge />
            <h1>{h.heroTitle}</h1>
            <p>{h.heroText}</p>
            <div className="row-btns">
              <Link className="btn dark" href="/menu/">See menu & prices</Link>
              <a className="btn wa" href={waLink(`Hi ${site.business.name}! I'd like to order a cake.`)} target="_blank" rel="noopener"><WaIcon /> Order on WhatsApp</a>
            </div>
          </div>
          <div className="hero-pic">
            {heroItem ? <Picture photo={heroItem.photo} art={heroItem.art} alt={heroItem.name} /> : <Picture photo={h.heroImage} alt={site.business.name} />}
          </div>
        </div>
      </section>

      <section className="perks">
        <div className="wrap perk-grid">
          {h.highlights.map((p) => <div key={p.title}><h3>{p.title}</h3><p>{p.text}</p></div>)}
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><h2>Most ordered this month</h2><Link href="/menu/">Full menu →</Link></div>
          <div className="grid three">{featured.map((i) => <MenuCard key={i.id} item={i} />)}</div>
        </div>
      </section>

      <section className="sec about">
        <div className="wrap about-grid">
          <h2>{h.aboutTitle}</h2>
          <div>{h.aboutText.map((t) => <p key={t}>{t}</p>)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><h2>From our kitchen</h2><Link href="/gallery/">All photos →</Link></div>
          <Gallery limit={4} />
        </div>
      </section>

      <section className="sec reviews">
        <div className="wrap">
          <h2>What customers say</h2>
          {site.reviewsLabel && <p className="note">{site.reviewsLabel}</p>}
          <div className="rev-grid">
            {site.reviews.map((r, i) => (
              <blockquote key={i}><p>“{r.text}”</p><footer>{r.name}{r.area && `, ${r.area}`}</footer></blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap faq-grid">
          <h2>Good to know</h2>
          <div className="faq">
            {site.faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap"><h2>Visit the shop</h2><VisitBlock /></div>
      </section>
    </>
  );
}
