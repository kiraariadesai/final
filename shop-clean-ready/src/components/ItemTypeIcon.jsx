import { ITEM_TYPES } from '../data/carbonData.js'

function IconBase({ size, className, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      {children}
    </svg>
  )
}

function iconForType(type) {
  const stroke = 'currentColor'
  const sw = 1.55
  const cap = 'round'
  const join = 'round'

  switch (type) {
    case 'Tops':
      return (
        <>
          <path
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap={cap}
            strokeLinejoin={join}
            d="M7 8l2-3h6l2 3v11H7V8z"
          />
          <path stroke={stroke} strokeWidth={sw} strokeLinecap={cap} d="M9 5l-2 3M15 5l2 3" />
        </>
      )
    case 'Bottoms':
      return (
        <path
          stroke={stroke}
          strokeWidth={sw}
          strokeLinecap={cap}
          strokeLinejoin={join}
          d="M9 5h6l1 14h-3l-1-8-1 8H8L9 5z"
        />
      )
    case 'Outerwear':
      return (
        <>
          <path
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap={cap}
            strokeLinejoin={join}
            d="M6 10l3-5h6l3 5v9H6V10z"
          />
          <path stroke={stroke} strokeWidth={sw} strokeLinecap={cap} d="M9 5l-1 2M15 5l1 2" />
        </>
      )
    case 'Dress / Jumpsuit':
      return (
        <path
          stroke={stroke}
          strokeWidth={sw}
          strokeLinecap={cap}
          strokeLinejoin={join}
          d="M9 4h6l2 4-2 2v11H9V10L7 8l2-4z"
        />
      )
    case 'Footwear':
      return (
        <path
          stroke={stroke}
          strokeWidth={sw}
          strokeLinecap={cap}
          strokeLinejoin={join}
          d="M5 16c2-4 6-5 10-3l3 1v3H5v-1z"
        />
      )
    case 'Accessories':
      return (
        <>
          <circle cx="12" cy="10" r="3" stroke={stroke} strokeWidth={sw} />
          <path stroke={stroke} strokeWidth={sw} strokeLinecap={cap} d="M12 13v6M9 19h6" />
        </>
      )
    case 'Other':
    default:
      return (
        <path
          stroke={stroke}
          strokeWidth={sw}
          strokeLinecap={cap}
          strokeLinejoin={join}
          d="M8 6h8M8 6c-1 4 0 8 2 11M16 6c1 4 0 8-2 11M10 17h4"
        />
      )
  }
}

export function normalizeItemType(type) {
  if (type && ITEM_TYPES.includes(type)) return type
  return 'Other'
}

export default function ItemTypeIcon({ type, size = 22, className = '' }) {
  const t = normalizeItemType(type)
  return (
    <IconBase size={size} className={`item-type-icon ${className}`.trim()}>
      {iconForType(t)}
    </IconBase>
  )
}
