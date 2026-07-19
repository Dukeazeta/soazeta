import { expertiseItems } from '../data/portfolio'

export function BrandMark() {
  return <span aria-hidden="true" className="mark">SO</span>
}

export function ExpertiseIcon({
  type,
}: {
  type: (typeof expertiseItems)[number]['icon']
}) {
  if (type === 'growth') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M6 23 14 15l5 5 8-10" />
        <path d="M21 10h6v6" />
      </svg>
    )
  }

  if (type === 'global') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="11" />
        <path d="M5 16h22M16 5c4 4 4 18 0 22M16 5c-4 4-4 18 0 22" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="11" cy="16" r="6" />
      <circle cx="21" cy="16" r="6" />
    </svg>
  )
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 6l4 4-4 4" />
    </svg>
  )
}

export function UpArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 16V5M6 9l4-4 4 4" />
    </svg>
  )
}
