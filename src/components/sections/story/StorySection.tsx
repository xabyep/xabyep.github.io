import { useTranslation } from 'react-i18next'
import { Mountain, Music, Code2, Award } from 'lucide-react'
import { Badge } from '../../commons/badge/Badge'
import { cn } from '../../../lib/utils'
import { useScrollReveal } from '../../../hooks/useScrollReveal'
import type { Milestone } from './model/Milestone'
import cave1 from '../../../assets/DSC00287.jpg'
import cave2 from '../../../assets/DSC00462.jpg'
import kodama from '../../../assets/IMG_2928.jpg'
import surveyorImg from '../../../assets/GEDC3488.jpg'
import musicianImg from '../../../assets/IMG_2664.jpg'
import developerImg from '../../../assets/IMG_5738.jpg'

const milestones: Milestone[] = [
  { key: 'surveyor', icon: <Mountain className="w-6 h-6" />, image: surveyorImg },
  { key: 'musician', icon: <Music className="w-6 h-6" />, image: musicianImg },
  { key: 'developer', icon: <Code2 className="w-6 h-6" />, image: developerImg },
]

function MilestoneCard({ item, index }: { item: Milestone; index: number }) {
  const { t } = useTranslation()
  const { ref, isVisible } = useScrollReveal()

  const phase = t(`story.phases.${item.key}`, { returnObjects: true }) as Record<string, string>

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className={cn(
        'ml-14 md:ml-0',
        index % 2 === 0
          ? 'md:w-1/2 md:pr-12'
          : 'md:w-1/2 md:pl-12 md:ml-auto'
      )}>
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-brand-400">{item.icon}</span>
            <h3 className="text-xl font-semibold text-white">{phase.title}</h3>
          </div>
          <Badge variant="outline" className="mb-3 text-xs">{phase.period}</Badge>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">{phase.description}</p>
          <div className="flex items-center gap-2">
            <Badge variant="accent" className="text-xs whitespace-nowrap">Lesson Learned</Badge>
            <span className="text-xs text-amber-300/80 italic">{phase.lesson}</span>
          </div>
        </div>
      </div>
      {/* Image on opposite side */}
      <div className={cn(
        'hidden md:block absolute top-0 w-1/2',
        index % 2 === 0
          ? 'right-0 pl-12'
          : 'left-0 pr-12'
      )}>
        <div className="relative overflow-hidden rounded-xl aspect-[4/3]">
          <img
            src={item.image}
            alt={phase.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      </div>
    </div>
  )
}

function StorySection() {
  const { t } = useTranslation()
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal()
  const { ref: bridgeRef, isVisible: bridgeVisible } = useScrollReveal()

  return (
    <section id="story" className="relative pt-16">
      <div className="section-container">
        {/* Title */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t('story.title')}</h2>
          <p className="text-gray-400 max-w-xl mx-auto">{t('story.subtitle')}</p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-500 via-amber-500 to-brand-600" />

          <div className="space-y-16">
            {milestones.map((item, index) => (
              <div key={item.key} className="relative">
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-brand-500 bg-gray-950 z-10 mt-6" />

                <MilestoneCard item={item} index={index} />
              </div>
            ))}
          </div>
        </div>

        {/* Bridge quote */}
        <div
          ref={bridgeRef}
          className={`max-w-2xl mx-auto mt-20 text-center transition-all duration-700 delay-300 ${
            bridgeVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative">
            <span className="absolute -top-6 -left-2 text-5xl text-brand-500/20 font-serif leading-none">&ldquo;</span>
            <p className="text-lg text-gray-300 italic leading-relaxed px-8">{t('story.bridge')}</p>
            <span className="absolute -bottom-10 -right-2 text-5xl text-brand-500/20 font-serif leading-none">&rdquo;</span>
          </div>
        </div>

        {/* Photo gallery */}
        <div className="max-w-4xl mx-auto mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative group overflow-hidden rounded-xl aspect-[4/3]">
            <img
              src={cave1}
              alt={t('story.gallery.cave1')}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute bottom-4 left-4 text-sm text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">{t('story.gallery.cave1')}</span>
          </div>
          <div className="relative group overflow-hidden rounded-xl aspect-[4/3]">
            <img
              src={kodama}
              alt={t('story.gallery.developer')}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute bottom-4 left-4 text-sm text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">{t('story.gallery.developer')}</span>
          </div>
          <div className="relative group overflow-hidden rounded-xl aspect-[4/3]">
            <img
              src={cave2}
              alt={t('story.gallery.cave2')}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute bottom-4 left-4 text-sm text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">{t('story.gallery.cave2')}</span>
          </div>
        </div>

        {/* Achievements */}
        <div className="max-w-2xl mx-auto mt-16">
          <div className="glass-card p-6 sm:p-8 border-brand-500/20">
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-6 h-6 text-accent" />
              <h3 className="text-xl font-semibold text-white">{t('story.achievements.title')}</h3>
            </div>
            <ul className="space-y-3">
              {(t('story.achievements.items', { returnObjects: true }) as string[]).map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                  <span className="text-accent shrink-0 mt-0.5">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StorySection
