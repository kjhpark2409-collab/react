import { Link } from 'react-router-dom'

function Brand({ className = '', to = '/', label = '모먼트 커피 홈' }) {
  return (
    <Link className={`brand ${className}`.trim()} to={to} aria-label={label}>
      <span className="brand-mark">M</span>
      <span>모먼트 커피</span>
    </Link>
  )
}

export default Brand
