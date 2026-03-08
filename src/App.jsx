import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Fasilitas from './components/Fasilitas'
import Galeri from './components/Galeri'
import Reservasi from './components/Reservasi'
import Kontak from './components/Kontak'
import Footer from './components/Footer'
import FloatingWA from './components/FloatingWA'

export default function App() {
    return (
        <>
            <Navbar />

            <main>
                <Hero />
                <About />
                <Menu />
                <Fasilitas />
                <Galeri />
                <Reservasi />
                <Kontak />
            </main>

            <Footer />
            <FloatingWA />
        </>
    )
}
