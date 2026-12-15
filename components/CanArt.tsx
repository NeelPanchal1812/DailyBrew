import type { Product } from "@/lib/data";

type Props = { theme: Product["theme"]; name: string; view?: string; className?: string };

function Can({ x, y, s, theme, name }: { x: number; y: number; s: number; theme: Props["theme"]; name: string }) {
  const word = name.replace("Daily Brew ", "").replace(" Cold Brew", "");
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="0" y="12" width="100" height="190" rx="14" fill={theme.can} />
      <rect x="6" y="0" width="88" height="18" rx="6" fill="#c9d7e5" />
      <rect x="14" y="12" width="12" height="190" rx="6" fill="#fff" opacity=".22" />
      <rect x="0" y="70" width="100" height="70" fill={theme.label} />
      <text x="50" y="97" textAnchor="middle" fontSize="11" fontWeight="700" fill={theme.can} fontFamily="sans-serif">DAILY BREW</text>
      <text x="50" y="118" textAnchor="middle" fontSize={word.length > 8 ? 13 : 16} fontWeight="800" fill={theme.can} fontFamily="sans-serif">{word}</text>
      <text x="50" y="132" textAnchor="middle" fontSize="7" fill={theme.can} fontFamily="sans-serif">COLD BREW · 200 ML</text>
      {[[22, 165], [60, 175], [78, 158], [38, 188]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3.2" fill="#fff" opacity=".35" />
      ))}
    </g>
  );
}

export default function CanArt({ theme, name, view = "single", className }: Props) {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label={name} className={className}>
      <defs>
        <radialGradient id={`bg-${view}`} cx="50%" cy="40%" r="70%">
          <stop offset="0" stopColor="#183b60" />
          <stop offset="1" stopColor="#07182b" />
        </radialGradient>
      </defs>
      <rect width="400" height="400" rx="28" fill={`url(#bg-${view})`} />
      <ellipse cx="200" cy="320" rx="145" ry="24" fill="#72bfff" opacity=".10" />
      {view === "single" && <Can x={130} y={70} s={1.4} theme={theme} name={name} />}
      {view === "pack" && (
        <>
          {[0, 1, 2].map((i) => <Can key={`b${i}`} x={40 + i * 105} y={90} s={0.95} theme={theme} name={name} />)}
          {[0, 1, 2].map((i) => <Can key={`f${i}`} x={40 + i * 105} y={195} s={0.95} theme={theme} name={name} />)}
        </>
      )}
      {view === "splash" && (
        <>
          <path d="M110 150 H290 L268 340 Q200 360 132 340 Z" fill="#fff" opacity=".55" stroke="#9fbcc2" strokeWidth="3" />
          <path d="M118 190 H282 L264 336 Q200 354 136 336 Z" fill={theme.liquid} />
          {[[150, 230, 30], [210, 260, 34], [240, 215, 28], [170, 300, 30]].map(([x, y, w], i) => (
            <rect key={i} x={x} y={y} width={w} height={w} rx="7" fill="#fff" opacity=".35" transform={`rotate(${i * 17} ${x} ${y})`} />
          ))}
          <g transform="translate(305 60) rotate(18) scale(.55)"><Can x={0} y={0} s={1} theme={theme} name={name} /></g>
        </>
      )}
    </svg>
  );
}
