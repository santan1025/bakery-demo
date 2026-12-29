import Link from 'next/link';
import { site, waLink, itemById } from '@/lib/site';
import CakeArt, { Picture } from '@/components/CakeArt';
import { MenuCard } from '@/components/Menu';
import Gallery from '@/components/Gallery';
import Builder from '@/components/Builder';
import { VisitBlock } from '@/components/Contact';
import { WaIcon, OpenBadge } from '@/components/Chrome';

function Stamp({ text }) {
  return (
    <svg className="stamp" viewBox="0 0 120 120" aria-hidden="true">
      <defs><path id="stampPath" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
      <circle cx="60" cy="60" r="58" />
      <text><textPath href="#stampPath" textLength="274" lengthAdjust="spacing">{text}</textPath></text>
      <g className="stamp-cake"><rect x="44" y="60" width="32" height="12" rx="2" /><rect x="50" y="49" width="20" height="11" rx="2" /><rect x="58.5" y="40" width="3" height="8" rx="1.5" /></g>
    </svg>
  );
}

export default function Home() {
  const h = site.home;
  const featured = h.featuredIds.map(itemById).filter(Boolean);
  const year = new Date().getFullYear();
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <OpenBadge />
            <h1>{h.heroTitle}</h1>
            <p>{h.heroText}</p>
            <div className="row-btns">
              <Link className="btn dark" href="/menu/">See menu and prices</Link>
              <a className="btn wa" href={waLink(`Hi ${site.business.name}! I'd like to order a cake.`)} target="_blank" rel="noopener"><WaIcon /> Order on WhatsApp</a>
            </div>
            <ul className="facts">
              {h.highlights.map((p) => <li key={p.title}><strong>{p.title}</strong><span>{p.text}</span></li>)}
            </ul>
          </div>
          <div className="hero-pic">
            <div className="plate" />
            {h.heroImage ? <Picture photo={h.heroImage} alt={site.business.name} className="hero-photo" /> : <div className="hero-cake"><CakeArt art={h.heroArt} label={`${site.business.name} celebration cake`} bg="transparent" fit="meet" /></div>}
            {h.stampText && <Stamp text={h.stampText} />}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><h2>Popular cakes</h2><Link href="/menu/">See the full menu</Link></div>
          <div className="grid three">{featured.map((i) => <MenuCard key={i.id} item={i} />)}</div>
        </div>
      </section>

      {site.builder?.enabled && (
        <section className="sec band-second" id="design">
          <div className="wrap">
            <div className="sec-head"><h2>Design your own cake</h2><span className="hint">The price updates as you choose</span></div>
            <Builder />
          </div>
        </section>
      )}

      {site.steps?.length > 0 && (
        <section className="sec band-ink">
          <div className="wrap">
            <h2>How ordering works</h2>
            <ol className="steps">
              {site.steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
            </ol>
          </div>
        </section>
      )}

      {site.occasions?.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <h2>Cakes for every occasion</h2>
            <div className="occasions">
              {site.occasions.map((o) => (
                <a key={o.name} className="occ" href={waLink(`Hi ${site.business.name}! I need a cake for: ${o.name}.`)} target="_blank" rel="noopener">
                  <Picture art={o.art} alt="" />
                  <div><h3>{o.name}</h3><p>{o.text}</p></div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sec about">
        <div className="wrap about-grid">
          <div>
            <h2>{h.aboutTitle}</h2>
            {site.business.foundedYear && <p className="since"><strong>{year - site.business.foundedYear}</strong> years of birthday mornings</p>}
          </div>
          <div>{h.aboutText.map((t) => <p key={t}>{t}</p>)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><h2>From our kitchen</h2><Link href="/gallery/">See all photos</Link></div>
          <Gallery limit={4} />
        </div>
      </section>

      {(site.reviews.length > 0 || site.reviewsEmpty) && <section className="sec reviews">
        <div className="wrap">
          <h2>What customers say</h2>
          {site.reviewsLabel && <p className="note">{site.reviewsLabel}</p>}
          {!site.reviews.length && site.reviewsEmpty && <p className="rev-empty">{site.reviewsEmpty}</p>}
          <div className="rev-grid">
            {site.reviews.map((r, i) => (
              <blockquote key={i}><span className="stars" aria-label="5 stars">★★★★★</span><p>{r.text}</p><footer>{r.name}{r.area && `, ${r.area}`}</footer></blockquote>
            ))}
          </div>
        </div>
      </section>}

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
