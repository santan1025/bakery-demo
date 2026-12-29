import { asset } from '@/lib/site';

// Draws an illustrated cake when an item has no photo. Also powers the live cake builder.
// art = { sponge, cream, drip, top, tiers, slice, message, board }
// top: 'drip' | 'nuts' | 'crumbs' | 'candles' | 'fruit' | 'cherry' | 'flowers' | 'sprinkles' | 'gold' | 'cupcake' | 'jar' | 'puff' | 'none'

export const shade = (hex, amt) => {
  const n = parseInt(String(hex).replace('#', ''), 16);
  const c = (v) => Math.max(0, Math.min(255, v + amt));
  const r = c(n >> 16), g = c((n >> 8) & 255), b = c(n & 255);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

const SPRINKLE = ['#EC407A', '#42A5F5', '#FFCA28', '#66BB6A', '#AB47BC'];

function Toppings({ top, x, w, y }) {
  const cx = x + w / 2;
  const across = (n, fn) => Array.from({ length: n }, (_, i) => fn(i, x + ((i + 0.5) * w) / n));
  switch (top) {
    case 'nuts':
      return <g>{across(8, (i, px) => <ellipse key={i} cx={px} cy={y - 3 + (i % 2) * 4} rx="4.2" ry="2.4" fill={i % 3 ? '#8BC34A' : '#C5E1A5'} transform={`rotate(${i * 31} ${px} ${y})`} />)}</g>;
    case 'crumbs':
      return <g>{across(11, (i, px) => <circle key={i} cx={px} cy={y - 2 + (i % 3) * 2} r={1.8 + (i % 2)} fill="#B3192E" />)}</g>;
    case 'sprinkles':
      return <g>{across(14, (i, px) => <rect key={i} x={px - 2.5} y={y - 3 + (i % 3) * 3} width="5" height="1.8" rx=".9" fill={SPRINKLE[i % 5]} transform={`rotate(${i * 47} ${px} ${y})`} />)}</g>;
    case 'gold':
      return <g>{across(6, (i, px) => <path key={i} d={`M${px} ${y - 9 - (i % 2) * 4} l3 5 -3 5 -3 -5z`} fill="#E6B84F" stroke="#B8862B" strokeWidth=".6" />)}
        {across(10, (i, px) => <circle key={'b' + i} cx={px + 3} cy={y - 1} r="1.6" fill="#F2D27A" />)}</g>;
    case 'candles':
      return <g>{[-0.28, 0, 0.28].map((d, i) => {
        const px = cx + d * w;
        return <g key={i}>
          <rect x={px - 3} y={y - 30} width="6" height="28" rx="2" fill={['#42A5F5', '#EC407A', '#66BB6A'][i]} />
          <path d={`M${px - 3} ${y - 24} l6 -3 M${px - 3} ${y - 16} l6 -3 M${px - 3} ${y - 8} l6 -3`} stroke="#fff" strokeWidth="1.4" opacity=".7" />
          <path className="flame" d={`M${px} ${y - 42} q6 7 0 10 q-6 -3 0 -10z`} fill="#FFB300" />
          <path d={`M${px} ${y - 37} q2.5 3 0 5 q-2.5 -2 0 -5z`} fill="#FFF3C4" />
        </g>;
      })}</g>;
    case 'fruit':
      return <g>{across(5, (i, px) => <g key={i}>
        {i % 2 ? <path d={`M${px - 6} ${y - 2} a6 6 0 0 1 12 0z`} fill="#FF8F00" stroke="#FFE082" strokeWidth="1.5" />
          : <><circle cx={px} cy={y - 4} r="6" fill={['#D32F2F', '#7B1FA2', '#C62828'][i % 3]} /><circle cx={px - 2} cy={y - 6} r="1.6" fill="#fff" opacity=".6" /></>}
        <path d={`M${px + 4} ${y - 10} q4 -3 7 0 q-4 3 -7 0z`} fill="#7CB342" />
      </g>)}</g>;
    case 'cherry':
      return <g><path d={`M${cx} ${y - 14} q5 -12 13 -14`} stroke="#5D4037" strokeWidth="2" fill="none" /><circle cx={cx} cy={y - 8} r="7.5" fill="#D32F2F" /><circle cx={cx - 2.5} cy={y - 10.5} r="2" fill="#fff" opacity=".55" /></g>;
    case 'flowers':
      return <g>{[-1, 0, 1].map((k) => {
        const fx = cx + k * w * 0.3, fy = y - 3 + Math.abs(k) * 3, r = k ? 4.2 : 5.2;
        return <g key={k}>
          <path d={`M${fx + 5} ${fy + 2} q8 -2 10 4 q-8 2 -10 -4z`} fill="#81C784" />
          {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={fx + r * 1.1 * Math.cos((a * Math.PI) / 180)} cy={fy + r * 1.1 * Math.sin((a * Math.PI) / 180)} r={r} fill={k ? '#F8BBD0' : '#EC407A'} />)}
          <circle cx={fx} cy={fy} r={r * 0.6} fill="#FFD54F" />
        </g>;
      })}</g>;
    default:
      return null;
  }
}

function Beads({ x, w, y, color, r = 3.2 }) {
  const n = Math.max(6, Math.round(w / (r * 2.1)));
  return <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={x + r + (i * (w - 2 * r)) / (n - 1)} cy={y} r={r} fill={color} />)}</g>;
}

function Drip({ x, w, y, color }) {
  const n = Math.max(5, Math.round(w / 16));
  const step = w / n;
  let d = `M${x} ${y - 2} h${w} v6`;
  for (let i = n - 1; i >= 0; i--) {
    const len = 8 + ((i * 7) % 4) * 5;
    d += ` q${-step * 0.15} 0 ${-step * 0.25} ${len} a${step * 0.18} ${step * 0.18} 0 0 1 ${-step * 0.36} 0 q${-step * 0.04} ${-len} ${-step * 0.39} ${-len}`;
  }
  return <path d={d + ' z'} fill={color} />;
}

function LayerCake({ sponge, cream, drip, top, tiers, message, board }) {
  const n = Math.min(Math.max(tiers || 1, 1), 3);
  const H = n === 1 ? 56 : n === 2 ? 44 : 34;
  const parts = [];
  let y = 136;
  let lastTop = null;
  for (let t = 0; t < n; t++) {
    const w = 136 - t * 34;
    const x = 100 - w / 2;
    y -= H;
    const isTop = t === n - 1;
    parts.push(
      <g key={t} className={`tier t${t}`}>
        <path d={`M${x} ${y} v${H} a${w / 2} 7 0 0 0 ${w} 0 v${-H} z`} fill={cream} />
        <rect x={x} y={y + H * 0.42} width={w} height={H * 0.2} fill={sponge} opacity=".9" />
        <rect x={x} y={y + H * 0.46} width={w} height={H * 0.05} fill={shade(cream, 12)} opacity=".8" />
        <ellipse cx="100" cy={y} rx={w / 2} ry="7" fill={shade(cream, 14)} />
        {drip && <Drip x={x} w={w} y={y + 1} color={drip} />}
        {drip && <ellipse cx="100" cy={y} rx={w / 2} ry="7" fill={drip} />}
        <Beads x={x} w={w} y={y + H + 3} color={shade(cream, -10)} r={n === 1 ? 3.6 : 3} />
        {isTop && message && (
          <text x="100" y={drip ? y + H * 0.86 : y + H * 0.3 + 4} textAnchor="middle" className="cake-msg" fill="#8B2E4F" fontSize={Math.min(13, (w * 1.6) / Math.max(message.length, 6))}>{message}</text>
        )}
      </g>
    );
    if (isTop) lastTop = { x, w, y };
  }
  return (
    <g>
      <ellipse cx="100" cy="141" rx="88" ry="11" fill={shade(board || '#E8C27A', -30)} />
      <ellipse cx="100" cy="138" rx="88" ry="11" fill={board || '#E8C27A'} />
      <ellipse cx="100" cy="137" rx="80" ry="8" fill="#fff" opacity=".18" />
      {parts}
      <g className="tier topper">{lastTop && <Toppings top={top} x={lastTop.x + 6} w={lastTop.w - 12} y={lastTop.y} />}</g>
    </g>
  );
}

export default function CakeArt({ art = {}, label = '', bg, fit = 'meet', viewBox = '0 0 200 160' }) {
  const sponge = art.sponge || '#F4C77B';
  const cream = art.cream || '#FFFFFF';
  const top = art.top || 'cherry';
  const back = bg || shade(cream, -10);
  let body;

  if (top === 'cupcake') {
    body = (
      <g>{[56, 100, 144].map((x, i) => (
        <g key={i} transform={i === 1 ? 'translate(0 -6)' : ''}>
          <path d={`M${x - 23} 96 L${x - 17} 132 h34 L${x + 23} 96z`} fill={sponge} />
          {[0, 1, 2, 3, 4].map((s) => <path key={s} d={`M${x - 18 + s * 9} 98 l${s < 2 ? 2 : s > 2 ? -2 : 0} 33`} stroke={shade(sponge, -30)} strokeWidth="2" opacity=".5" />)}
          <path d={`M${x - 26} 98 q-4 -14 10 -18 q-2 -14 14 -14 q4 -12 14 -2 q14 0 10 14 q12 6 4 20z`} fill={cream} />
          <path d={`M${x - 16} 86 q10 -6 22 -2`} stroke={shade(cream, -14)} strokeWidth="2" fill="none" />
          <path d={`M${x - 10} 74 q8 -4 16 0`} stroke={shade(cream, -14)} strokeWidth="2" fill="none" />
          {Array.from({ length: 5 }, (_, k) => <rect key={k} x={x - 12 + k * 6} y={80 + (k % 2) * 8} width="4" height="1.6" rx=".8" fill={SPRINKLE[(k + i) % 5]} transform={`rotate(${k * 50} ${x - 10 + k * 6} 84)`} />)}
          <circle cx={x + 2} cy="60" r="5.5" fill="#D32F2F" />
        </g>))}
        <ellipse cx="100" cy="136" rx="86" ry="6" fill="#000" opacity=".08" />
      </g>
    );
  } else if (top === 'jar') {
    body = (
      <g>
        <ellipse cx="100" cy="134" rx="40" ry="5" fill="#000" opacity=".1" />
        <rect x="70" y="50" width="60" height="84" rx="12" fill="#fff" opacity=".55" stroke="#B0BEC5" strokeWidth="2" />
        {[0, 1, 2].map((l) => <g key={l}><path d={`M74 ${122 - l * 24} h52 v10 h-52z`} fill={sponge} /><path d={`M74 ${110 - l * 24} q13 4 26 0 q13 -4 26 0 v12 h-52z`} fill={cream} /></g>)}
        <rect x="74" y="58" width="52" height="5" fill={shade(sponge, -35)} />
        <rect x="68" y="42" width="64" height="11" rx="4" fill="#8D6E63" />
        <rect x="116" y="56" width="6" height="70" rx="3" fill="#fff" opacity=".45" />
      </g>
    );
  } else if (top === 'puff') {
    body = (
      <g>
        <ellipse cx="100" cy="132" rx="84" ry="7" fill="#000" opacity=".08" />
        {[68, 134].map((x, i) => (
          <g key={i}>
            <path d={`M${x - 36} 126 Q${x - 30} ${74 + i * 6} ${x} ${66 + i * 6} Q${x + 30} ${74 + i * 6} ${x + 36} 126z`} fill={sponge} />
            {[0, 1, 2, 3].map((s) => <path key={s} d={`M${x - 30 + s * 4} ${122 - s * 2} Q${x} ${82 + i * 6 + s * 5} ${x + 30 - s * 4} ${122 - s * 2}`} stroke={shade(sponge, -28)} strokeWidth="1.6" fill="none" opacity=".55" />)}
            <path d={`M${x - 14} ${84 + i * 6} q10 -8 22 -2`} stroke="#fff" strokeWidth="3" opacity=".35" fill="none" strokeLinecap="round" />
          </g>
        ))}
      </g>
    );
  } else if (art.slice) {
    body = (
      <g>
        <ellipse cx="100" cy="136" rx="82" ry="9" fill="#fff" />
        <ellipse cx="100" cy="134" rx="70" ry="5" fill="#000" opacity=".06" />
        <path d="M40 122 L150 102 L150 130 L40 140z" fill={shade(sponge, -22)} />
        <path d="M40 108 L150 88 L150 102 L40 122z" fill={sponge} />
        <path d="M40 104 L150 84 L150 88 L40 108z" fill={cream} />
        <path d="M40 126 L150 108 L150 113 L40 131z" fill={cream} />
        <path d="M40 98 L150 78 L150 84 L40 104z" fill={shade(cream, -8)} />
        <path d="M40 98 L150 78 L120 64z" fill={cream} />
        <path d="M150 78 L150 130" stroke="#000" opacity=".08" strokeWidth="3" />
        <Toppings top={top === 'nuts' ? 'nuts' : 'cherry'} x={112} w={30} y={76} />
      </g>
    );
  } else {
    body = <LayerCake sponge={sponge} cream={cream} drip={art.drip || (top === 'drip' ? shade(cream, -26) : null)} top={top} tiers={art.tiers} message={art.message} board={art.board} />;
  }

  return (
    <svg viewBox={viewBox} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} className="cake-art" preserveAspectRatio={`xMidYMid ${fit}`}>
      <rect x="-50" y="-50" width="300" height="260" fill={back} />
      <circle cx="100" cy="88" r="70" fill="#fff" opacity=".22" />
      {body}
    </svg>
  );
}

export function Picture({ photo, art, alt, className = '', bg }) {
  if (photo) return <img className={`pic ${className}`} src={asset(photo)} alt={alt} loading="lazy" />;
  return <div className={`pic ${className}`}><CakeArt art={art} label={alt} bg={bg} /></div>;
}
