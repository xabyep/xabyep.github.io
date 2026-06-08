import { useTranslation } from 'react-i18next'
import { Button } from '../../commons/button/Button'
import { ArrowRight, Mail } from 'lucide-react'
import { GitHubIcon } from '../../commons/githubicon/GitHubIcon'
import { LinkedInIcon } from '../../commons/linkedinicon/LinkedInIcon'

export default function HeroSection() {
  const { t } = useTranslation()

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-900/20 via-gray-950 to-gray-950" />

      {/* Topographic grid pattern SVG */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="topo" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M0 50 Q25 10 50 50 Q75 90 100 50" fill="none" stroke="white" strokeWidth="0.5" />
              <path d="M0 25 Q25 -15 50 25 Q75 65 100 25" fill="none" stroke="white" strokeWidth="0.3" />
              <path d="M0 75 Q25 35 50 75 Q75 115 100 75" fill="none" stroke="white" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#topo)" />
        </svg>
      </div>

      {/* Decorative orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl animate-glow-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-brand-600/10 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '4s' }} />

      {/* Content */}
      <div className="section-container relative z-10 w-full">
        <div className="max-w-3xl">
         

          {/* Name */}
          <h1 className="animate-slide-up opacity-0 font-extrabold text-white mb-4 flex flex-wrap items-baseline gap-x-3" style={{ animationDelay: '0.2s' }}>
            <span className="text-xl sm:text-2xl lg:text-3xl">{t('hero.greeting')}</span>
            <span className="text-3xl sm:text-4xl lg:text-5xl">
              <span className="text-brand-400">Javier</span>{' '}
              <span>Díaz</span>
            </span>
          </h1>

          {/* Title */}
          <p className="animate-slide-up opacity-0 gradient-text text-2xl sm:text-3xl lg:text-4xl font-bold mb-6" style={{ animationDelay: '0.3s' }}>
            {t('hero.title')}
          </p>

          {/* Quote */}
          <p className="animate-slide-up opacity-0 text-lg text-gray-400 italic mb-8" style={{ animationDelay: '0.4s' }}>
            &ldquo;{t('hero.subtitle')}&rdquo;
          </p>

          {/* CTA Buttons */}
          <div className="animate-slide-up opacity-0 flex flex-wrap gap-4 mb-12" style={{ animationDelay: '0.5s' }}>
            <Button size="lg" asChild>
              <a href="#story">
                {t('hero.cta_story')}
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#contact">
                <Mail className="mr-2 w-5 h-5" />
                {t('hero.cta_contact')}
              </a>
            </Button>
          </div>

          {/* Social Icons */}
          <div className="animate-slide-up opacity-0 flex items-center gap-4" style={{ animationDelay: '0.7s' }}>
            <a href="https://github.com/fdiazizq" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href="https://linkedin.com/in/fdiazizq" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="mailto:fdiazizq@gmail.com" className="text-gray-400 hover:text-white transition-colors" aria-label="Email">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
