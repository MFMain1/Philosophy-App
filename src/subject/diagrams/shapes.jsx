/**
 * Small diagrams for the Idea sheet. Each one is a 120 x 72 SVG that shows what its entry says as
 * a picture. Build them from the engine's primitives, then register each one in ./index.js.
 */
import { C, Frame, Label, Arrow } from '../../components/diagrams/primitives.jsx'

const PAPER = '#f4e8d0'

/* ---------------- Module 1: The first philosophers ---------------- */

export function ClaimReason() {
  return (
    <Frame label="A reason with an arrow up to the claim it supports">
      <rect x={24} y={8} width={72} height={20} rx={5} fill="none" stroke={C.pink} strokeWidth={1.8} />
      <Label x={60} y={21.5} anchor="middle" size={10} color={PAPER}>
        claim
      </Label>
      <Arrow x1={60} y1={44} x2={60} y2={30} color={C.amber} />
      <Label x={67} y={40} color={C.amber}>
        because
      </Label>
      <rect x={24} y={45} width={72} height={20} rx={5} fill="none" stroke={C.cyan} strokeWidth={1.8} />
      <Label x={60} y={58.5} anchor="middle" size={10} color={PAPER}>
        reason
      </Label>
    </Frame>
  )
}

export function OneStuff() {
  const block = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [11 + (i % 3) * 8, 34 + Math.floor(i / 3) * 8])
  const pool = [[47, 50], [55, 49], [63, 50], [71, 49], [51, 43], [59, 42], [67, 43], [75, 43], [44, 43]]
  const cloud = [[91, 14], [104, 10], [112, 22], [96, 26], [107, 34], [89, 39], [100, 46], [113, 48], [92, 52]]
  const dots = (list, color) => list.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill={color} />)
  return (
    <Frame label="The same nine dots as a solid block, a pool and a cloud">
      {dots(block, PAPER)}
      {dots(pool, C.cyan)}
      {dots(cloud, C.violet)}
      <Label x={19} y={67} anchor="middle">
        ice
      </Label>
      <Label x={60} y={67} anchor="middle">
        water
      </Label>
      <Label x={102} y={67} anchor="middle">
        steam
      </Label>
    </Frame>
  )
}

export function Supports() {
  return (
    <Frame label="The Earth on a stack of supports with a question mark under the last one">
      <circle cx={60} cy={12} r={8} fill={C.amber} />
      {[C.cyan, C.lime, C.violet].map((c, i) => (
        <rect key={c} x={36 - i * 5} y={21 + i * 11} width={48 + i * 10} height={9.5} rx={2.5} fill={c} fillOpacity={0.85} />
      ))}
      <line x1={14} y1={55} x2={106} y2={55} stroke={C.axis} strokeWidth={1.2} strokeDasharray="3 3" />
      <Label x={60} y={68} anchor="middle" size={12} color={C.pink}>
        ?
      </Label>
    </Frame>
  )
}

export function Centered() {
  return (
    <Frame label="The Earth in the middle of a circle, the same distance from every side">
      <circle cx={60} cy={36} r={31} fill="none" stroke={C.axis} strokeWidth={1.8} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
        const a = (k * Math.PI) / 4
        return <line key={k} x1={60 + 10 * Math.cos(a)} y1={36 + 10 * Math.sin(a)} x2={60 + 29 * Math.cos(a)} y2={36 + 29 * Math.sin(a)} stroke={C.lime} strokeWidth={1.4} />
      })}
      <circle cx={60} cy={36} r={8} fill={C.amber} />
    </Frame>
  )
}

export function River() {
  const row = (y, color) => <path d={`M4 ${y} q9 -6 18 0 t18 0 t18 0 t18 0 t18 0`} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
  return (
    <Frame label="Water moving between two banks that stay where they are">
      <line x1={2} y1={14} x2={118} y2={14} stroke={C.lime} strokeWidth={2.6} />
      <line x1={2} y1={56} x2={118} y2={56} stroke={C.lime} strokeWidth={2.6} />
      {row(26, C.cyan)}
      {row(36, C.pink)}
      {row(46, C.cyan)}
      <Arrow x1={98} y1={36} x2={114} y2={36} color={C.pink} />
      <Label x={4} y={68} color={C.lime}>
        same banks
      </Label>
      <Label x={116} y={68} anchor="end" color={C.pink}>
        new water
      </Label>
    </Frame>
  )
}

export function FromNothing() {
  return (
    <Frame label="An arrow from an empty circle to a full one, crossed out">
      <circle cx={26} cy={34} r={15} fill="none" stroke={C.axis} strokeWidth={1.6} strokeDasharray="4 3" />
      <Arrow x1={46} y1={34} x2={74} y2={34} color={C.text} />
      <path d="M53 27 L67 41 M67 27 L53 41" stroke={C.pink} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={94} cy={34} r={15} fill={C.amber} />
      <Label x={26} y={64} anchor="middle">
        nothing
      </Label>
      <Label x={94} y={64} anchor="middle">
        something
      </Label>
    </Frame>
  )
}

export function Unchanging() {
  return (
    <Frame label="The same full circle at three moments, with nothing different between them">
      {[24, 60, 96].map((x) => (
        <circle key={x} cx={x} cy={30} r={14} fill={C.cyan} fillOpacity={0.9} />
      ))}
      <Label x={42} y={33.5} anchor="middle" size={11} color={PAPER}>
        =
      </Label>
      <Label x={78} y={33.5} anchor="middle" size={11} color={PAPER}>
        =
      </Label>
      <Arrow x1={8} y1={54} x2={112} y2={54} color={C.axis} width={1} />
      <Label x={112} y={65} anchor="end">
        time
      </Label>
    </Frame>
  )
}

export function Halves() {
  const X = (v) => 8 + v * 100
  const parts = [C.cyan, C.amber, C.lime, C.violet]
  return (
    <Frame label="A track cut into a half, a quarter, an eighth and so on">
      {parts.map((c, i) => (
        <line key={c} x1={X(1 - 0.5 ** i)} y1={34} x2={X(1 - 0.5 ** (i + 1))} y2={34} stroke={c} strokeWidth={5} />
      ))}
      <line x1={X(15 / 16)} y1={34} x2={X(1)} y2={34} stroke={C.axis} strokeWidth={1.6} strokeDasharray="2 2" />
      <path d={`M${X(1)} 34 V12 H${X(1) + 9} V19 H${X(1)}`} fill={C.pink} stroke={C.pink} strokeWidth={1.4} />
      <Label x={X(0.25)} y={50} anchor="middle" color={C.cyan}>
        1/2
      </Label>
      <Label x={X(0.625)} y={50} anchor="middle" color={C.amber}>
        1/4
      </Label>
      <Label x={X(0.8125)} y={50} anchor="middle" color={C.lime} size={7}>
        1/8
      </Label>
    </Frame>
  )
}

export function EndlessSum() {
  return (
    <Frame label="A square filled by a half, a quarter, an eighth and ever smaller pieces">
      <g stroke="#17100a" strokeWidth={1}>
        <rect x={30} y={6} width={30} height={60} fill={C.cyan} />
        <rect x={60} y={6} width={30} height={30} fill={C.amber} />
        <rect x={75} y={36} width={15} height={30} fill={C.lime} />
        <rect x={60} y={36} width={15} height={15} fill={C.violet} />
        <rect x={60} y={51} width={7.5} height={15} fill={C.pink} />
        <rect x={67.5} y={58.5} width={7.5} height={7.5} fill={C.cyan} />
      </g>
      <rect x={30} y={6} width={60} height={60} fill="none" stroke={PAPER} strokeWidth={1.6} />
      <Label x={45} y={39} anchor="middle" color="#17100a">
        1/2
      </Label>
      <Label x={75} y={24} anchor="middle" color="#17100a">
        1/4
      </Label>
      <Label x={98} y={39}>
        = 1
      </Label>
    </Frame>
  )
}

export function Atoms() {
  const word = (letters, y) =>
    letters.map(([ch, c], i) => (
      <g key={ch}>
        <circle cx={34 + i * 26} cy={y} r={10} fill={c} />
        <Label x={34 + i * 26} y={y + 3.8} anchor="middle" size={11} color="#17100a">
          {ch}
        </Label>
      </g>
    ))
  const T = ['T', C.cyan]
  const E = ['E', C.amber]
  const A = ['A', C.lime]
  return (
    <Frame label="The letters of TEA put in another order to spell EAT">
      {word([T, E, A], 17)}
      {word([E, A, T], 55)}
      <Arrow x1={100} y1={22} x2={100} y2={50} color={C.pink} />
    </Frame>
  )
}
