type EntityVisualProps = {
  label?: string;
};

const nodes: Array<[number, number, string]> = [
  [116, 420, "#7cf9ff"],
  [228, 188, "#ff55dd"],
  [358, 92, "#ffc35f"],
  [511, 174, "#6effad"],
  [607, 405, "#7cf9ff"],
  [426, 540, "#ff55dd"],
  [241, 508, "#ffc35f"],
];

const particles: Array<[number, number]> = [
  [80, 180],
  [128, 112],
  [180, 548],
  [314, 35],
  [578, 98],
  [664, 254],
  [636, 520],
  [492, 580],
  [66, 486],
];

export function EntityVisual({
  label = "Abstract luminous digital entity visualization",
}: EntityVisualProps) {
  return (
    <div className="entity-visual" role="img" aria-labelledby="entity-title">
      <span id="entity-title" className="sr-only">
        {label}
      </span>
      <svg viewBox="0 0 720 620" aria-hidden="true">
        <defs>
          <linearGradient id="beam-a" x1="70" x2="650" y1="130" y2="520">
            <stop offset="0" stopColor="#7cf9ff" />
            <stop offset="0.44" stopColor="#a986ff" />
            <stop offset="0.75" stopColor="#6effad" />
            <stop offset="1" stopColor="#ffc35f" />
          </linearGradient>
          <linearGradient id="beam-b" x1="610" x2="110" y1="90" y2="580">
            <stop offset="0" stopColor="#ff55dd" />
            <stop offset="0.5" stopColor="#66f0ff" />
            <stop offset="1" stopColor="#93ff8f" />
          </linearGradient>
          <filter id="entity-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="0 0 0 0 0.3 0 0 0 0 0.9 0 0 0 0 1 0 0 0 .55 0"
            />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g className="entity-rings" fill="none" stroke="url(#beam-a)">
          <ellipse cx="360" cy="310" rx="252" ry="88" strokeWidth="1.2" />
          <ellipse
            cx="360"
            cy="310"
            rx="210"
            ry="252"
            strokeWidth="1.2"
            transform="rotate(47 360 310)"
          />
          <ellipse
            cx="360"
            cy="310"
            rx="270"
            ry="108"
            strokeWidth="0.8"
            transform="rotate(-24 360 310)"
          />
        </g>
        <g className="entity-lattice" filter="url(#entity-glow)">
          <path
            d="M116 420 228 188 358 92 511 174 607 405 426 540 241 508Z"
            fill="#0d1020"
            fillOpacity=".78"
            stroke="url(#beam-a)"
            strokeWidth="3"
          />
          <path
            d="M228 188 426 540M358 92 241 508M116 420 511 174M607 405 228 188M241 508 511 174"
            fill="none"
            stroke="url(#beam-b)"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <path
            d="M270 318c34-66 93-95 166-86 33 61 21 118-37 171-67 8-113-19-129-85Z"
            fill="#101728"
            stroke="#f8fdff"
            strokeOpacity=".72"
            strokeWidth="1.4"
          />
          {nodes.map(([cx, cy, fill]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="8"
              fill={fill}
              className="entity-node"
            />
          ))}
        </g>
        <g className="entity-particles" fill="#dffbff">
          {particles.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.8" />
          ))}
        </g>
      </svg>
    </div>
  );
}
