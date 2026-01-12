import { mulberry32 } from "./utils"

interface FlagOptions {
  primary: string
  secondary: string
  emblem?: string
  seed: number
}

function escapeAttr(value: unknown): string {
  return String(value).replace(/"/g, "&quot;")
}


function renderEmblem(type: string): string {
  switch (type) {
    case "sun":
      return `
        <g>
          <circle cx="50" cy="50" r="12" fill="#fff" opacity="0.95"/>
          ${Array.from({ length: 12 }, (_, i) =>
        `<rect x="49" y="30" width="2" height="10" rx="1" fill="#fff" opacity="0.9" transform="rotate(${i * 30} 50 50)"/>`
      ).join("")}
        </g>
      `
    case "star":
      return `<polygon points="50,32 54,44 67,44 56,51 60,63 50,56 40,63 44,51 33,44 46,44" fill="#fff" opacity="0.95"/>`
    case "tower":
      return `
        <g>
          <rect x="43" y="36" width="14" height="28" fill="#fff" opacity="0.95"/>
          <rect x="41" y="34" width="18" height="4" fill="#fff" opacity="0.95"/>
          <rect x="46" y="44" width="2" height="4" fill="#000" opacity="0.25"/>
          <rect x="52" y="44" width="2" height="4" fill="#000" opacity="0.25"/>
          <rect x="49" y="52" width="2" height="4" fill="#000" opacity="0.25"/>
        </g>
      `
    case "eagle":
      return `
        <g>
          <path d="M50 35 L42 50 L50 45 L58 50 Z" fill="#fff" opacity="0.95"/>
          <path d="M35 45 L50 50 L65 45 L50 55 Z" fill="#fff" opacity="0.9"/>
          <circle cx="50" cy="40" r="3" fill="#fff" opacity="0.95"/>
        </g>
      `
    case "dragon":
      return `
        <g>
          <path d="M40 60 Q45 50 50 55 Q55 50 60 60 L55 55 Q50 60 45 55 Z" fill="#fff" opacity="0.95"/>
          <path d="M42 48 Q45 40 50 42 Q55 40 58 48 L50 45 Z" fill="#fff" opacity="0.95"/>
          <circle cx="46" cy="44" r="1.5" fill="#000" opacity="0.3"/>
          <circle cx="54" cy="44" r="1.5" fill="#000" opacity="0.3"/>
        </g>
      `
    case "anchor":
      return `
        <g>
          <rect x="48" y="35" width="4" height="25" fill="#fff" opacity="0.95" rx="1"/>
          <rect x="40" y="35" width="20" height="4" fill="#fff" opacity="0.95" rx="1"/>
          <path d="M38 60 Q50 70 62 60" fill="none" stroke="#fff" stroke-width="3" opacity="0.95"/>
          <circle cx="50" cy="33" r="4" fill="none" stroke="#fff" stroke-width="2" opacity="0.95"/>
        </g>
      `
    case "crown":
      return `
        <g>
          <path d="M35 55 L40 40 L45 50 L50 35 L55 50 L60 40 L65 55 Z" fill="#fff" opacity="0.95"/>
          <rect x="35" y="55" width="30" height="8" fill="#fff" opacity="0.95" rx="1"/>
          <circle cx="40" cy="42" r="2" fill="#FFD700" opacity="0.8"/>
          <circle cx="50" cy="37" r="2" fill="#FFD700" opacity="0.8"/>
          <circle cx="60" cy="42" r="2" fill="#FFD700" opacity="0.8"/>
        </g>
      `
    case "lion":
    default:
      return `<path d="M40 58c4-10 16-10 20 0c-2 4-6 8-10 10c-4-2-8-6-10-10Z M43 44c2-6 12-6 14 0c-2 4-4 6-7 8c-3-2-5-4-7-8Z" fill="#fff" opacity="0.95"/>`
  }
}

function renderBase(layout: number, primary: string, secondary: string): string {
  if (layout === 0) {
    // horizontal stripes
    return `
      <rect x="0" y="0" width="100" height="33.4" fill="${escapeAttr(primary)}"/>
      <rect x="0" y="33.3" width="100" height="33.4" fill="${escapeAttr(secondary)}"/>
      <rect x="0" y="66.6" width="100" height="33.4" fill="${escapeAttr(primary)}"/>
    `
  }
  if (layout === 1) {
    // canton
    return `
      <rect x="0" y="0" width="100" height="100" fill="${escapeAttr(primary)}"/>
      <rect x="0" y="0" width="46" height="46" fill="${escapeAttr(secondary)}" opacity="0.92"/>
      <rect x="0" y="52" width="100" height="10" fill="${escapeAttr(secondary)}" opacity="0.9"/>
    `
  }
  if (layout === 2) {
    // diagonal
    return `
      <rect x="0" y="0" width="100" height="100" fill="${escapeAttr(primary)}"/>
      <polygon points="0,100 100,0 100,28 28,100" fill="${escapeAttr(secondary)}" opacity="0.92"/>
    `
  }
  if (layout === 3) {
    // cross
    return `
      <rect x="0" y="0" width="100" height="100" fill="${escapeAttr(primary)}"/>
      <rect x="40" y="0" width="20" height="100" fill="${escapeAttr(secondary)}" opacity="0.95"/>
      <rect x="0" y="40" width="100" height="20" fill="${escapeAttr(secondary)}" opacity="0.95"/>
    `
  }
  // vertical stripes
  return `
    <rect x="0" y="0" width="33.4" height="100" fill="${escapeAttr(primary)}"/>
    <rect x="33.3" y="0" width="33.4" height="100" fill="${escapeAttr(secondary)}"/>
    <rect x="66.6" y="0" width="33.4" height="100" fill="${escapeAttr(primary)}"/>
  `
}

export function makeFlagSvg({ primary, secondary, emblem, seed }: FlagOptions): string {
  const rnd = mulberry32(seed)
  const layout = Math.floor(rnd() * 5)
  const emblemTypes = ["sun", "star", "tower", "lion", "eagle", "dragon", "anchor", "crown"]
  const emblemType = emblem || emblemTypes[Math.floor(rnd() * emblemTypes.length)]

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      ${renderBase(layout, primary, secondary)}
      <g>${renderEmblem(emblemType)}</g>
      <rect x="1" y="1" width="98" height="98" fill="none" stroke="#000" opacity="0.18"/>
    </svg>
  `.trim()

  const encoded = encodeURIComponent(svg)
    .replace(/%0A/g, "")
    .replace(/%20/g, " ")
    .replace(/%3D/g, "=")
    .replace(/%22/g, "'")

  return `data:image/svg+xml;charset=utf-8,${encoded}`
}
