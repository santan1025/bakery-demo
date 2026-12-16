import { asset } from '@/lib/site';
// Draws a simple illustrated cake when a menu item or gallery entry has no photo.
// art = { sponge, cream, top: 'drip'|'nuts'|'crumbs'|'candles'|'fruit'|'cherry'|'flowers'|'cupcake'|'jar'|'puff', tiers, slice }

const shade = (hex, amt) => {
  const n = parseInt(hex.replace('#', ''), 16);
  const c = (v) => Math.max(0, Math.min(255, v + amt));
  const r = c(n >> 16), g = c((n >> 8) & 255), b = c(n & 255);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

function Toppings({ top, x, w, y, cream }) {
  const cx = x + w / 2;
  const dots = (n, fn) => Array.from({ length: n }, (_, i) => fn(i, x + ((i + 0.5) * w) / n));
  switch (top) {
    case 'drip':
      return <path d={`M${x} ${y} h${w} v8 ${dots(6, (i) => `q${-w / 24} 14 ${-w / 12} 0 q${-w / 24} 8 ${-w / 12} 0`).join(' ')} z`} fill={shade(cream, -20)} />;
    case 'nuts':
      return <g>{dots(7, (i, px) => <ellipse key={i} cx={px} cy={y - 2 + (i % 2) * 3} rx="4" ry="2.6" fill="#7CB342" transform={`rotate(${i * 25} ${px} ${y})`} />)}</g>;
    case 'crumbs':
      return <g>{dots(9, (i, px) => <circle key={i} cx={px} cy={y - 1 + (i % 3)} r="2.4" fill="#B3192E" />)}</g>;
    case 'candles':
      return <g>{[-18, 0, 18].map((d, i) => (
        <g key={i}><rect x={cx + d - 2.5} y={y - 24} width="5" height="24" rx="2" fill={['#42A5F5', '#EC407A', '#66BB6A'][i]} />
          <path d={`M${cx + d} ${y - 34} q5 6 0 9 q-5 -3 0 -9z`} fill="#FFB300" /></g>))}
        {dots(10, (i, px) => <rect key={'s' + i} x={px} y={y + 8 + (i % 3) * 6} width="5" height="2" rx="1" fill={['#EC407A', '#42A5F5', '#FFCA28', '#66BB6A'][i % 4]} transform={`rotate(${i * 37} ${px} ${y + 10})`} />)}</g>;
    case 'fruit':
      return <g>{dots(5, (i, px) => <g key={i}><circle cx={px} cy={y - 3} r="5.5" fill={['#E53935', '#FFB300', '#7CB342', '#8E24AA', '#E53935'][i]} />
        <circle cx={px - 1.5} cy={y - 4.5} r="1.4" fill="#fff" opacity=".6" /></g>)}</g>;
    case 'cherry':
      return <g><circle cx={cx} cy={y - 6} r="6.5" fill="#D32F2F" /><path d={`M${cx} ${y - 12} q4 -10 10 -12`} stroke="#5D4037" strokeWidth="2" fill="none" /></g>;
    case 'flowers':
      return <g>{[-1, 0, 1].map((k) => {
        const fx = cx + k * w * 0.28, fy = y - 2 + Math.abs(k) * 3;
        return <g key={k}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={fx + 5 * Math.cos((a * Math.PI) / 180)} cy={fy + 5 * Math.sin((a * Math.PI) / 180)} r="4" fill={k ? '#F48FB1' : '#EC407A'} />)}
          <circle cx={fx} cy={fy} r="2.6" fill="#FFD54F" /></g>;
      })}</g>;
    default:
      return null;
  }
}

export default function CakeArt({ art = {}, label = '' }) {
  const sponge = art.sponge || '#F4C77B';
  const cream = art.cream || '#FFFFFF';
  const top = art.top || 'cherry';
  const bg = shade(cream, -8);
  let body;

  if (top === 'cupcake') {
    body = (
      <g>{[55, 100, 145].map((x, i) => (
        <g key={i}>
          <path d={`M${x - 22} 92 L${x - 16} 128 h32 L${x + 22} 92z`} fill={sponge} />
          {[0, 1, 2, 3].map((s) => <rect key={s} x={x - 17 + s * 9} y="94" width="3" height="33" fill={shade(sponge, -25)} opacity=".5" />)}
          <path d={`M${x - 25} 94 q-2 -16 14 -18 q2 -16 16 -12 q14 -6 16 12 q14 4 4 18z`} fill={cream} />
          <circle cx={x} cy="62" r="5" fill="#D32F2F" />
        </g>))}</g>
    );
  } else if (top === 'jar') {
    body = (
      <g>
        <rect x="72" y="52" width="56" height="78" rx="10" fill="#E3F2FD" opacity=".7" stroke="#B0BEC5" strokeWidth="2" />
        {[0, 1, 2].map((l) => <g key={l}><rect x="76" y={118 - l * 24} width="48" height="12" fill={sponge} /><rect x="76" y={106 - l * 24} width="48" height="12" fill={cream} /></g>)}
        <rect x="70" y="44" width="60" height="10" rx="4" fill="#8D6E63" />
        <rect x="76" y="58" width="48" height="4" fill={shade(sponge, -30)} />
      </g>
    );
  } else if (top === 'puff') {
    body = (
      <g>{[70, 132].map((x, i) => (
        <g key={i}>
          <path d={`M${x - 32} 120 L${x} ${70 + i * 6} L${x + 32} 120z`} fill={sponge} stroke={shade(sponge, -35)} strokeWidth="2" strokeLinejoin="round" />
          {[0, 1, 2].map((s) => <path key={s} d={`M${x - 24 + s * 6} ${116 - s * 4} L${x} ${80 + i * 6 + s * 4}`} stroke={shade(sponge, -30)} strokeWidth="1.5" opacity=".6" />)}
          <ellipse cx={x} cy="122" rx="30" ry="3" fill={cream} opacity=".5" />
        </g>))}</g>
    );
  } else if (art.slice) {
    body = (
      <g>
        <path d="M45 118 L150 98 L150 128 L45 140z" fill={shade(sponge, -18)} />
        <path d="M45 118 L45 140 L150 128 L150 98" fill="none" />
        <path d="M45 104 L150 84 L150 98 L45 118z" fill={sponge} />
        <path d="M45 98 L150 78 L150 84 L45 104z" fill={cream} />
        <path d="M45 124 L150 106 L150 110 L45 128z" fill={cream} opacity=".9" />
        <path d="M45 98 L150 78 L118 66z" fill={cream} />
        <Toppings top={top === 'nuts' ? 'nuts' : 'cherry'} x={108} w={30} y={74} cream={cream} />
      </g>
    );
  } else {
    const tiers = Math.min(art.tiers || 1, 3);
    const parts = [];
    let y = 132;
    const h = tiers === 1 ? 52 : tiers === 2 ? 40 : 30;
    for (let t = 0; t < tiers; t++) {
      const w = 130 - t * 34;
      const x = 100 - w / 2;
      y -= h;
      parts.push(
        <g key={t}>
          <rect x={x} y={y} width={w} height={h} rx="6" fill={cream} />
          <rect x={x} y={y + h * 0.5} width={w} height={h * 0.18} fill={sponge} opacity=".85" />
          <rect x={x} y={y + h - 6} width={w} height="6" rx="3" fill={shade(cream, -14)} />
          <ellipse cx="100" cy={y} rx={w / 2} ry="6" fill={shade(cream, 10)} />
          {t === tiers - 1 && <Toppings top={top} x={x + 4} w={w - 8} y={y + 2} cream={cream} />}
        </g>
      );
    }
    body = <g>{parts}</g>;
  }

  return (
    <svg viewBox="0 0 200 160" role="img" aria-label={label} className="cake-art" preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="160" fill={bg} />
      <circle cx="160" cy="30" r="46" fill="#fff" opacity=".35" />
      <ellipse cx="100" cy="136" rx="84" ry="10" fill="#fff" />
      <ellipse cx="100" cy="134" rx="74" ry="6" fill={shade(bg, -12)} opacity=".5" />
      {body}
    </svg>
  );
}

export function Picture({ photo, art, alt, className = '' }) {
  if (photo) return <img className={`pic ${className}`} src={asset(photo)} alt={alt} loading="lazy" />;
  return <div className={`pic ${className}`}><CakeArt art={art} label={alt} /></div>;
}
