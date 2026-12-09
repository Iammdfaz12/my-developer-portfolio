import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { Contact } from '../sections/Contact'
import { Experience } from '../sections/Experience'
import { Hero } from '../sections/Hero'
import { Process } from '../sections/Process'
import { Projects } from '../sections/Projects'
import { Skills } from '../sections/Skills'

export function HomePage() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Process />
      <Contact />
    </>
  )
}
