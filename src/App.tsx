import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Credentials } from './sections/Credentials'
import { Expertise } from './sections/Expertise'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Impact } from './sections/Impact'
import { Perspective } from './sections/Perspective'

function App() {
  return (
    <main>
      <Hero />
      <Expertise />
      <Impact />
      <Perspective />
      <About />
      <Credentials />
      <Contact />
      <Footer />
    </main>
  )
}

export default App
