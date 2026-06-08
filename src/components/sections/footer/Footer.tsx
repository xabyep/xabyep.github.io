import { useTranslation } from 'react-i18next'
import { Button } from '../../commons/button/Button'
import { Languages, ArrowUp } from 'lucide-react'
import i18n from '../../../i18n/config'

export default function Footer() {
  const { t } = useTranslation()

  const toggleLanguage = () => {
    const next = i18n.language === 'en' ? 'es' : 'en'
    i18n.changeLanguage(next)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Language switch */}
          <Button variant="ghost" size="sm" onClick={toggleLanguage}>
            <Languages className="w-4 h-4 mr-2" />
            {t('footer.language_switch')}
          </Button>

          {/* Copyright */}
          <p className="text-sm text-gray-500 text-center order-first sm:order-none">
            {t('footer.copyright')}
          </p>

          {/* Back to top */}
          <Button variant="ghost" size="sm" onClick={scrollToTop}>
            <ArrowUp className="w-4 h-4 mr-2" />
            Top
          </Button>
        </div>
      </div>
    </footer>
  )
}
