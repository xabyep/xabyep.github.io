import { useTranslation } from "react-i18next";
import type { Job } from "../model/Job";
import { useScrollReveal } from "../../../../hooks/useScrollReveal";
import { Badge } from "../../../commons/badge/Badge";

export function JobCard({ job, index }: { job: Job; index: number }) {
  const { t } = useTranslation()
  const { ref, isVisible } = useScrollReveal()

  const data = t(`experience.jobs.${job.key}`, { returnObjects: true }) as {
    company: string
    role: string
    period: string
    description: string
    highlights: string[]
  }

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Dot */}
      <div className="absolute left-4 top-6 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-brand-500 bg-gray-950 z-10" />

      <div className="ml-14">
        <div className="glass-card p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
            <div>
              <h3 className="text-xl font-semibold text-white">{data.company}</h3>
              <p className="text-brand-400 text-sm font-medium">{data.role}</p>
            </div>
            <Badge variant="outline" className="text-xs shrink-0">{data.period}</Badge>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">{data.description}</p>
          {data.highlights && data.highlights.length > 0 && (
            <ul className="space-y-1.5">
              {data.highlights.map((highlight, i) => (
                <li key={i} className="text-gray-300 text-sm flex items-start gap-2">
                  <span className="text-amber-400 shrink-0">▸</span>
                  {highlight}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
