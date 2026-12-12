// Original conceptual diagrams of each project's backend work. They are labelled as
// illustrations wherever they appear and are not screenshots of production systems.

const sports = ['NFL', 'NHL', 'MLB', 'NASCAR', 'NCAAF', 'NCAAB', 'GOLF']

function BettorFantasy() {
  return (
    <>
      {sports.map((sport, index) => {
        const angle = Math.PI + (index / (sports.length - 1)) * Math.PI
        const x = 200 + Math.cos(angle) * 150
        const y = 150 + Math.sin(angle) * 105
        const highlight = sport === 'NASCAR'
        return (
          <g key={sport}>
            <line x1="200" y1="150" x2={x} y2={y} className={highlight ? 'ill-flow' : 'ill-line'} />
            <rect
              x={x - 26}
              y={y - 12}
              width="52"
              height="24"
              rx="6"
              className={highlight ? 'ill-node-accent' : 'ill-node'}
            />
            <text x={x} y={y + 4} className={highlight ? 'ill-label-accent' : 'ill-label'}>
              {sport}
            </text>
          </g>
        )
      })}
      <polygon points="200,122 224,136 224,164 200,178 176,164 176,136" className="ill-core" />
      <text x="200" y="154" className="ill-label-accent">
        API
      </text>
      <line x1="200" y1="178" x2="200" y2="200" className="ill-flow" />
      <rect x="120" y="200" width="72" height="26" rx="13" className="ill-node" />
      <text x="156" y="217" className="ill-label">
        CASH
      </text>
      <rect x="208" y="200" width="72" height="26" rx="13" className="ill-node" />
      <text x="244" y="217" className="ill-label">
        COIN
      </text>
    </>
  )
}

function TaTracker() {
  return (
    <>
      <rect x="22" y="86" width="70" height="70" rx="10" className="ill-node" />
      <path d="M57 86v70M47 100h20M47 112h20M47 124h20" className="ill-line" />
      <text x="57" y="176" className="ill-label">
        ZIP
      </text>
      {[0, 1, 2].map((index) => (
        <g key={index}>
          <path
            d={`M92 121 C 115 121, 112 ${70 + index * 50}, 130 ${70 + index * 50}`}
            className="ill-flow"
          />
          <rect x="130" y={56 + index * 50} width="30" height="38" rx="4" className="ill-node" />
          <text x="145" y={80 + index * 50} className="ill-label-small">
            PDF
          </text>
          <path
            d={`M160 ${75 + index * 50} C 178 ${75 + index * 50}, 178 121, 196 121`}
            className="ill-line"
          />
        </g>
      ))}
      <rect x="196" y="98" width="70" height="46" rx="10" className="ill-node-accent" />
      <text x="231" y="118" className="ill-label-accent">
        PARSER
      </text>
      <text x="231" y="133" className="ill-label-small">
        3rd-party API
      </text>
      <line x1="266" y1="121" x2="292" y2="121" className="ill-flow" />
      <rect x="292" y="66" width="92" height="110" rx="10" className="ill-node" />
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          <circle cx="308" cy={88 + row * 24} r="6" className="ill-dot" />
          <rect
            x="320"
            y={84 + row * 24}
            width={50 - row * 6}
            height="8"
            rx="4"
            className="ill-bar"
          />
        </g>
      ))}
      <text x="338" y="194" className="ill-label">
        CANDIDATES
      </text>
    </>
  )
}

function Table({ x, y, title, rows, accent }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width="132"
        height={34 + rows.length * 22}
        rx="10"
        className={accent ? 'ill-node-accent' : 'ill-node'}
      />
      <text x={x + 66} y={y + 22} className={accent ? 'ill-label-accent' : 'ill-label'}>
        {title}
      </text>
      <line x1={x} y1={y + 32} x2={x + 132} y2={y + 32} className="ill-line" />
      {rows.map((row, index) => (
        <text key={row} x={x + 14} y={y + 50 + index * 22} className="ill-code">
          {row}
        </text>
      ))}
    </g>
  )
}

function SoulGreen() {
  return (
    <>
      <Table x={30} y={20} title="products" rows={['id', 'name', 'price', 'stock']} />
      <Table
        x={238}
        y={20}
        title="orders"
        rows={['id', 'product_id', 'quantity', 'status']}
        accent
      />
      <path d="M162 84 C 200 84, 200 106, 238 106" className="ill-flow" />
      {['placed', 'processing', 'shipped'].map((step, index) => (
        <g key={step}>
          <circle
            cx={110 + index * 90}
            cy="182"
            r="7"
            className={index === 1 ? 'ill-dot' : 'ill-node'}
          />
          {index < 2 && (
            <line
              x1={117 + index * 90}
              y1="182"
              x2={193 + index * 90}
              y2="182"
              className="ill-line"
            />
          )}
          <text x={110 + index * 90} y="202" className="ill-label-small">
            {step}
          </text>
        </g>
      ))}
    </>
  )
}

function EmployeeManagement() {
  return (
    <>
      <rect x="28" y="36" width="168" height="168" rx="12" className="ill-node" />
      {Array.from({ length: 20 }, (_, index) => {
        const col = index % 5
        const row = Math.floor(index / 5)
        const state = [2, 7, 13].includes(index)
          ? 'ill-cell-accent'
          : index === 16
            ? 'ill-cell-leave'
            : 'ill-cell'
        return (
          <rect
            key={index}
            x={42 + col * 29}
            y={66 + row * 32}
            width="22"
            height="22"
            rx="5"
            className={state}
          />
        )
      })}
      <text x="112" y="56" className="ill-label">
        ATTENDANCE
      </text>
      {[
        ['LEAVE', 'requested → approved', 70],
        ['PAYROLL', 'tracked monthly', 130],
      ].map(([title, detail, y]) => (
        <g key={title}>
          <rect x="220" y={y} width="152" height="48" rx="10" className="ill-node" />
          <text x="236" y={y + 21} className="ill-label-left">
            {title}
          </text>
          <text x="236" y={y + 37} className="ill-code">
            {detail}
          </text>
          <path d={`M196 ${y + 24} H220`} className="ill-flow" />
        </g>
      ))}
    </>
  )
}

function Oncofix() {
  return (
    <>
      <text x="200" y="30" className="ill-label">
        CANCER-TYPE CONFIGURATIONS
      </text>
      {Array.from({ length: 10 }, (_, index) => {
        const col = index % 5
        const row = Math.floor(index / 5)
        return (
          <g key={index} className="ill-tile" style={{ '--tile-delay': `${index * 0.08}s` }}>
            <rect
              x={60 + col * 58}
              y={50 + row * 58}
              width="44"
              height="44"
              rx="10"
              className={index === 0 ? 'ill-node' : 'ill-node-accent'}
            />
            <text
              x={82 + col * 58}
              y={77 + row * 58}
              className={index === 0 ? 'ill-label' : 'ill-label-accent'}
            >
              {index + 1}
            </text>
          </g>
        )
      })}
      <text x="200" y="192" className="ill-code-center">
        calculation logic replicated per configuration
      </text>
    </>
  )
}

function Rrct() {
  return (
    <>
      <rect x="28" y="40" width="210" height="160" rx="12" className="ill-node" />
      {[46, 82, 64, 110, 92, 126].map((height, index) => (
        <rect
          key={index}
          x={50 + index * 30}
          y={180 - height}
          width="18"
          height={height}
          rx="4"
          className={index === 5 ? 'ill-bar-accent' : 'ill-bar'}
        />
      ))}
      <text x="133" y="62" className="ill-label">
        REPORT
      </text>
      <rect x="262" y="58" width="112" height="56" rx="10" className="ill-node-accent" />
      <text x="318" y="82" className="ill-label-accent">
        Σ CALC
      </text>
      <text x="318" y="100" className="ill-code-center">
        corrected
      </text>
      <path d="M238 120 C 256 120, 252 86, 262 86" className="ill-flow" />
      <circle cx="318" cy="158" r="18" className="ill-node" />
      <path d="M309 158l6 6 12-12" className="ill-check" />
    </>
  )
}

const illustrations = {
  'bettor-fantasy': BettorFantasy,
  tatracker: TaTracker,
  soulgreen: SoulGreen,
  'employee-management': EmployeeManagement,
  oncofix: Oncofix,
  rrct: Rrct,
}

export function ProjectIllustration({ id, className }) {
  const Illustration = illustrations[id]
  return (
    <svg viewBox="0 0 400 240" className={className} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`dots-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgb(148 163 184 / 0.12)" />
        </pattern>
      </defs>
      <rect width="400" height="240" fill={`url(#dots-${id})`} />
      <Illustration />
    </svg>
  )
}
