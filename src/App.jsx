import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import { exposurePath, notFoundTitle, pages } from './data/navigation.js'
import About from './pages/About.jsx'
import BiologicalHazards from './pages/BiologicalHazards.jsx'
import Checklist from './pages/Checklist.jsx'
import Home from './pages/Home.jsx'
import PlaceholderPage from './pages/PlaceholderPage.jsx'
import PostExposure from './pages/PostExposure.jsx'
import PreventionGuide from './pages/PreventionGuide.jsx'
import Quiz from './pages/Quiz.jsx'

const pageComponents = {
  '/': Home,
  '/biological-hazards': BiologicalHazards,
  '/prevention-guide': PreventionGuide,
  [exposurePath]: PostExposure,
  '/checklist': Checklist,
  '/quiz': Quiz,
  '/about': About,
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {pages.map(({ path, title }) => {
            const Page = pageComponents[path] ?? PlaceholderPage
            return <Route key={path} path={path} element={<Page title={title} />} />
          })}
          <Route path="*" element={<PlaceholderPage title={notFoundTitle} />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
