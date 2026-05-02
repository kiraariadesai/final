import { Link, NavLink } from 'react-router-dom'

function BrandMark({ className = '' }) {
  return (
    <svg
      className={className}
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="20" cy="20" r="19" stroke="#d4c5a9" strokeWidth="2" />
      <path
        d="M20 8c-4 6-8 10-8 16a8 8 0 0016 0c0-6-4-10-8-16z"
        fill="#d4c5a9"
        opacity="0.35"
      />
      <path
        d="M20 10c-3.5 5.5-7 9.5-7 14.5a7 7 0 1014 0c0-5-3.5-9-7-14.5z"
        stroke="#f5f0e8"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M20 10v6M17 13h6"
        stroke="#f5f0e8"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Header() {
  return (
    <header>
      <Link to="/" className="header-brand">
        <BrandMark className="header-logo" />
        <div className="header-titles">
          <span className="header-title-line">Shop Clean</span>
          <span className="header-title-sub">Save your green</span>
        </div>
      </Link>
      <nav>
        <NavLink to="/" end>HOME</NavLink>
        <NavLink to="/log-item">LOG ITEM</NavLink>
        <NavLink to="/my-closet">MY CLOSET</NavLink>
      </nav>
    </header>
  )
}
