// White glyphs drawn on the coloured squares of the home "pillars" block.
// `bg` is the square colour, used to punch holes into the glyphs.

type IconProps = { bg: string; className?: string };

export function LaptopIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 92 64" className={className} aria-hidden>
      <path
        fill="#fff"
        fillRule="evenodd"
        d="M14 2a6 6 0 0 0-6 6v38h76V8a6 6 0 0 0-6-6H14Zm1 7h62v31H15V9ZM0 50h92v4a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8v-4Zm38 0v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2H38Z"
      />
    </svg>
  );
}

export function SignalIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 86 76" className={className} aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => {
        const h = 18 + i * 14.5;
        return <rect key={i} x={i * 18} y={76 - h} width={12} height={h} rx={3} fill="#fff" />;
      })}
    </svg>
  );
}

function Gear({ cx, cy, r, teeth, bg }: { cx: number; cy: number; r: number; teeth: number; bg: string }) {
  const tooth = (2 * Math.PI * (r + r * 0.18)) / (teeth * 2);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + r * 0.18} fill="none" stroke="#fff" strokeWidth={r * 0.55} strokeDasharray={`${tooth} ${tooth}`} />
      <circle cx={cx} cy={cy} r={r} fill="#fff" />
      <circle cx={cx} cy={cy} r={r * 0.4} fill={bg} />
    </g>
  );
}

export function GearsIcon({ bg, className }: IconProps) {
  return (
    <svg viewBox="0 0 96 70" className={className} aria-hidden>
      <Gear cx={30} cy={36} r={20} teeth={8} bg={bg} />
      <Gear cx={76} cy={16} r={10} teeth={8} bg={bg} />
      <Gear cx={76} cy={54} r={10} teeth={8} bg={bg} />
    </svg>
  );
}

export function MoneyIcon({ bg, className }: IconProps) {
  return (
    <svg viewBox="0 0 96 56" className={className} aria-hidden>
      <rect x={0} y={0} width={96} height={56} rx={4} fill="#fff" />
      <rect x={7} y={7} width={82} height={42} rx={2} fill="none" stroke={bg} strokeWidth={2.5} strokeDasharray="9 46" />
      <circle cx={48} cy={28} r={15} fill={bg} />
      <text x={48} y={35.5} textAnchor="middle" fontSize={21} fontWeight={700} fill="#fff" fontFamily="Arial, sans-serif">
        1
      </text>
    </svg>
  );
}
