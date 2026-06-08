import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../commons/button/Button'

const navItems = [
  { key: 'about', href: '#hero' },
  { key: 'story', href: '#story' },
  { key: 'skills', href: '#skills' },
  { key: 'experience', href: '#experience' },
  { key: 'contact', href: '#contact' },
]

export default function NavBar() {
  const { t } = useTranslation()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-lg border-b border-gray-800/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-mono text-sm font-medium text-gray-300 hover:text-brand-400 transition-colors"
        >
          <span className="text-brand-400">⟨</span>javi
          <span className="text-accent">.dev</span>
          <span className="text-brand-400">⟩</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Button key={item.key} variant="ghost" size="sm" asChild>
              <a href={item.href}>{t(`nav.${item.key}`)}</a>
            </Button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-800 bg-gray-950/95 backdrop-blur-lg">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="block px-4 py-3 text-gray-400 hover:text-white hover:bg-gray-800/50 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
