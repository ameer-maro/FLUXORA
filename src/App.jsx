import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Footer from './components/Footer.jsx'
import Technology from './components/Technology.jsx'
import Editorial from './components/Editorial.jsx'
import Explore from './components/Explore.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        {window.location.pathname === '/' ? <><Hero /><Technology /></> : window.location.pathname === '/explore' ? <Explore /> : <Editorial />}
      </main>
      <Footer />
    </>
  )
}

