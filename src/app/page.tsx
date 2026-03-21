import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Search from '../components/Search'

export default function Home() {
  return (
    <main style={{background:'#0c0f14',minHeight:'100vh',color:'#eef0f5'}}>
      <Navbar />
      <Hero />
      <Search />
    </main>
  )
}
