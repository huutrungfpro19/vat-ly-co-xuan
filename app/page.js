import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Courses from './components/Courses'
import Leaderboard from './components/Leaderboard'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Courses />
      <Leaderboard />
      <About />
      <Testimonials />
      <Footer />
    </main>
  )
}
