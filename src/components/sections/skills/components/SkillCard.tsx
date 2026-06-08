
import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../../../../hooks/useScrollReveal'
import { Badge } from '../../../commons/badge/Badge'
import type { SkillCategory } from '../model/SkillCategory'

export function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const { t } = useTranslation()
  const { ref, isVisible } = useScrollReveal()

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="glass-card p-6 h-full">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-brand-400">{category.icon}</span>
          <h3 className="text-lg font-semibold text-white">
            {t(`skills.categories.${category.key}`)}
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  )
}