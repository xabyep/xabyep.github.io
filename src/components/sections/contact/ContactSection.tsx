import { useTranslation } from 'react-i18next'
import { Button } from '../../commons/button/Button'
import { Mail, MapPin, Download } from 'lucide-react'
import { useScrollReveal } from '../../../hooks/useScrollReveal'
import { GitHubIcon } from '../../commons/githubicon/GitHubIcon'
import { LinkedInIcon } from '../../commons/linkedinicon/LinkedInIcon'

export default function ContactSection() {
  const { t } = useTranslation()
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal()
  const { ref: emailRef, isVisible: emailVisible } = useScrollReveal()
  const { ref: locationRef, isVisible: locationVisible } = useScrollReveal()
  const { ref: socialRef, isVisible: socialVisible } = useScrollReveal()

  return (
    <section id="contact" className="relative pt-16">
      <div className="section-container">
        {/* Title */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t('contact.title')}</h2>
          <p className="text-gray-400 max-w-xl mx-auto">{t('contact.subtitle')}</p>
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          {/* Email card */}
          <div
            ref={emailRef}
            className={`transition-all duration-700 ${
              emailVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="glass-card p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-brand-500/10 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-brand-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-0.5">Email</p>
                <a href="mailto:fdiazizq@gmail.com" className="text-white font-mono text-sm hover:text-brand-400 transition-colors">
                  {t('contact.email')}
                </a>
              </div>
            </div>
          </div>

          {/* Location card */}
          <div
            ref={locationRef}
            className={`transition-all duration-700 delay-100 ${
              locationVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="glass-card p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-0.5">Location</p>
                <p className="text-white text-sm">{t('contact.location')}</p>
              </div>
            </div>
          </div>

          {/* Social + Download */}
          <div
            ref={socialRef}
            className={`transition-all duration-700 delay-200 ${
              socialVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="glass-card p-6">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Button variant="outline" size="sm" asChild>
                  <a href="https://github.com/fdiazizq" target="_blank" rel="noopener noreferrer">
                    <GitHubIcon />
                    GitHub
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://linkedin.com/in/fdiazizq" target="_blank" rel="noopener noreferrer">
                    <LinkedInIcon />
                    LinkedIn
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="mailto:fdiazizq@gmail.com">
                    <Mail className="w-6 h-6" />
                    Email
                  </a>
                </Button>
              </div>

              <Button className="w-full sm:w-auto" asChild>
                <a href="/cv_Javier_Diaz.pdf" download>
                  <Download className="w-4 h-4 mr-2" />
                  {t('contact.cta')}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
