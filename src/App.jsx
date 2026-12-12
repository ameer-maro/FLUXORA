import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Footer from './components/Footer.jsx'
import Technology from './components/Technology.jsx'
import Editorial from './components/Editorial.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        {window.location.pathname === '/' ? <><Hero /><Technology /></> : <Editorial />}
      </main>
      <Footer />
    </>
  )
}

