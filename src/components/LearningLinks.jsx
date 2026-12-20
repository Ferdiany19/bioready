import { Link } from 'react-router-dom'
import { exposurePath, pages } from '../data/navigation.js'

const checklistRecommendations = {
  '/biological-hazards': 'Pelajari menu Biological Hazards.',
  '/prevention-guide': 'Pelajari Prevention Guide.',
  [exposurePath]: 'Pelajari Post-Exposure Response.',
  [`${exposurePath}#pelaporan-insiden`]: 'Pelajari alur pelaporan di fasilitas.',
}

export default function LearningLinks({ modules, checklist = false }) {
  return (
    <ul className="space-y-2">
      {modules.map((path) => {
        const title = checklist
          ? checklistRecommendations[path]
          : pages.find((page) => page.path === path)?.title

        return (
          <li key={path}>
            <Link
              to={path}
              className="inline-flex min-h-11 items-center rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 font-semibold text-blue-800 underline underline-offset-4 hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
            >
              {title}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
