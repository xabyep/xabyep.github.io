import { BugPlay, Cloud, Code2, Database, Kanban, Layers, Map, Sparkles, Wrench } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../../../hooks/useScrollReveal'
import { SkillCard } from './components/SkillCard'
import type { SkillCategory } from './model/SkillCategory'

const skillCategories: SkillCategory[] = [
  {
    key: 'languages',
    icon: <Code2 className="w-8 h-8" />,
    skills: ['Java', 'Spring Boot', 'React', 'TypeScript', 'JavaScript', 'Angular', 'Hibernate', 'C#', '.NET', 'HTML/CSS'],
  },
  {
    key: 'architecture',
    icon: <Layers className="w-8 h-8" />,
    skills: ['Microservices', 'REST APIs', 'Event-Driven', 'Kafka', 'DDD', 'SOLID', 'Clean Code'],
  },
  {
    key: 'databases',
    icon: <Database className="w-8 h-8" />,
    skills: ['PostgreSQL', 'Oracle', 'MongoDB', 'Redis', 'SQL Server'],
  },
  {
    key: 'devops',
    icon: <Cloud className="w-8 h-8" />,
    skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Maven', 'Gradle', 'SonarQube'],
  },
  {
    key: 'testing',
    icon: <BugPlay className="w-8 h-8" />,
    skills: ['JUnit', 'Mockito', 'Vitest', 'TDD', 'Spock'],
  },
  {
    key: 'ai',
    icon: <Sparkles className="w-8 h-8" />,
    skills: ['GitHub Copilot', 'Cursor', 'OpenCode AI', 'Claude', 'MCP', 'Prompt Engineering'],
  },
  {
    key: 'methodologies',
    icon: <Kanban className="w-8 h-8" />,
    skills: ['Agile/Scrum', 'CI/CD', 'Pair Programming', 'Code Review'],
  },
  {
    key: 'devTools',
    icon: <Wrench className="w-8 h-8" />,
    skills: ['Git', 'Eclipse', 'IntelliJ', 'Android Studio', 'Visual Studio', 'VSCode'],
  },
  {
    key: 'geoTools',
    icon: <Map className="w-8 h-8" />,
    skills: ['AutoCAD', 'QGIS'],
  },
]

export default function SkillsSection() {
  const { t } = useTranslation()
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal()

  return (
    <section id="skills" className="relative pt-16">
      <div className="section-container">
        {/* Title */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t('skills.title')}</h2>
          <p className="text-gray-400 max-w-xl mx-auto">{t('skills.subtitle')}</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.key} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
