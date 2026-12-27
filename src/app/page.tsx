import { getDict } from '@/lib/i18n'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Paths from '../components/Paths'
import Lab from '../components/Lab'
import Search from '../components/Search'
import Tools from '../components/Tools'
import Projects from '../components/Projects'
import Footer from '../components/Footer'

export default function Home() {
  const t = getDict('ar').home
  return (
    <>
      <Navbar t={t.nav} />
      <main>
        <Hero t={t} />
        <Paths t={t.paths} />
        <Lab t={t.lab} />
        <Search t={t.lessons} />
        <Tools t={t.tools} />
        <Projects t={t.projects} />
      </main>
      <Footer t={t.footer} brand={t.nav.brand} />
    </>
  )
}
