'use client';
import { useEffect, useState } from 'react';
import { site } from '@/lib/site';
import { Picture } from '@/components/CakeArt';

export default function Gallery({ limit }) {
  const all = site.gallery;
  const tags = ['All', ...new Set(all.map((g) => g.tag).filter(Boolean))];
  const [tag, setTag] = useState('All');
  const [open, setOpen] = useState(-1);
  const list = (tag === 'All' ? all : all.filter((g) => g.tag === tag)).slice(0, limit || 999);

  useEffect(() => {
    if (open < 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(-1);
      if (e.key === 'ArrowRight') setOpen((o) => (o + 1) % list.length);
      if (e.key === 'ArrowLeft') setOpen((o) => (o - 1 + list.length) % list.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, list.length]);

  const cur = list[open];
  return (
    <>
      {!limit && tags.length > 2 && (
        <div className="chips">
          {tags.map((t) => <button key={t} className={t === tag ? 'chip on' : 'chip'} onClick={() => setTag(t)}>{t}</button>)}
        </div>
      )}
      <div className={limit === 4 ? "gallery four" : "gallery"}>
        {list.map((g, i) => (
          <button key={g.caption + i} className="shot" onClick={() => setOpen(i)} aria-label={`Open photo: ${g.caption}`}>
            <Picture photo={g.photo} art={g.art} alt={g.caption} />
            <span>{g.caption}</span>
          </button>
        ))}
      </div>
      {cur && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={cur.caption} onClick={() => setOpen(-1)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <Picture photo={cur.photo} art={cur.art} alt={cur.caption} />
            <figcaption>{cur.caption}{cur.tag && <small> · {cur.tag}</small>}</figcaption>
          </figure>
          <button className="lb-btn close" onClick={() => setOpen(-1)} aria-label="Close">✕</button>
          <button className="lb-btn prev" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + list.length) % list.length); }} aria-label="Previous photo">‹</button>
          <button className="lb-btn next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % list.length); }} aria-label="Next photo">›</button>
        </div>
      )}
    </>
  );
}
