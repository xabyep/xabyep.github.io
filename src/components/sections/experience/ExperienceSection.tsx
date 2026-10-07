import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../../../hooks/useScrollReveal'
import type { Job } from './model/Job'
import { JobCard } from './components/JobCard'

const jobs: Job[] = [
  { key: 'alvatross' },
  { key: 'iriusrisk' },
  { key: 'plexus' },
  { key: 'indra' },
  { key: 'ibermatica' },
]

export default function ExperienceSection() {
  const { t } = useTranslation()
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal()

  return (
    <section id="experience" className="relative pt-16">
      <div className="section-container">
        {/* Title */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t('experience.title')}</h2>
          <p className="text-gray-400 max-w-xl mx-auto">{t('experience.subtitle')}</p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-500/50 via-brand-600/30 to-brand-700/10" />

          <div className="space-y-12">
            {jobs.map((job, index) => (
              <JobCard key={job.key} job={job} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
