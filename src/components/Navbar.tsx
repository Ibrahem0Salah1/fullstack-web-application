import { Link, useLocation } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/cart', label: 'Cart' },
  { to: '/checkout', label: 'Checkout' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const itemCount = useCartStore((s) => s.itemCount())

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold tracking-tight text-gray-900">
            STORE
          </Link>

          <div className="hidden sm:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.to
                    ? 'text-gray-900'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {link.label}
                {link.to === '/cart' && itemCount > 0 && (
                  <span className="ml-1.5 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-gray-900 rounded-full">
                    {itemCount}
                  </span>
                )}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="sm:hidden p-2 text-gray-500 hover:text-gray-900"
            onClick={() => {
              const menu = document.getElementById('mobile-menu')
              menu?.classList.toggle('hidden')
            }}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="hidden sm:hidden border-t border-gray-200">
        <div className="px-4 pt-2 pb-4 space-y-1">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => {
                document.getElementById('mobile-menu')?.classList.add('hidden')
              }}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                pathname === link.to
                  ? 'text-gray-900 bg-gray-100'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {link.label}
              {link.to === '/cart' && itemCount > 0 && (
                <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-gray-900 rounded-full">
                  {itemCount}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
