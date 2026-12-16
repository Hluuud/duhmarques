import { Enxame } from "@/components/enxame"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { Hero } from "@/components/hero"
import { Nav } from "@/components/nav"
import { Projects } from "@/components/projects"
import { Skills } from "@/components/skills"

export default function Portfolio() {
  return (
    <>
      <Nav />
      <main className="overflow-x-clip">
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
      <Enxame />
    </>
  )
}
