import { Navbar }     from './components/Navbar'
import { Hero }       from './components/Hero'
import { Categories } from './components/Categories'
import { MilkShakes } from './components/Milkshakes'
import { Blogs }      from './components/Blogs'
import { Features }   from './components/Features'
import { Stats }      from './components/Stats'
import { DownloadCTA }from './components/DownloadCTA'
import { Footer }     from './components/Footer'

function App() {
  return (
    <div style={{background:'var(--cream)'}} className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <MilkShakes />
        <Blogs />
        <Stats />
        <Features />
        <DownloadCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App