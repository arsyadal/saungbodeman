import { useEffect, useRef } from 'react'

export default function Hero() {
    const contentRef = useRef(null)

    useEffect(() => {
        // entrance animation
        const el = contentRef.current
        if (el) {
            el.style.opacity = '0'
            el.style.transform = 'translateY(30px)'
            setTimeout(() => {
                el.style.transition = 'opacity 1s ease, transform 1s ease'
                el.style.opacity = '1'
                el.style.transform = 'translateY(0)'
            }, 200)
        }
    }, [])

    const handleReservasi = () => {
        document.getElementById('reservasi')?.scrollIntoView({ behavior: 'smooth' })
    }

    const handleMenu = () => {
        document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section id="home" className="hero">
            <div className="hero-bg" />
            <div className="hero-overlay" />

            <div className="container">
                <div className="hero-content" ref={contentRef}>
                    <div className="hero-badge">
                        📍 Lemahabang, Karawang
                    </div>

                    <h1>
                        Makan di Atas Danau,{' '}
                        <span>Kenangan yang Tak Terlupakan</span>
                    </h1>

                    <p>
                        Nikmati kuliner Sunda autentik di saung bambu di atas danau.
                        Nuansa alam yang sejuk, menu lezat pilihan keluarga, dan
                        fasilitas rekreasi bebek gowes yang disukai anak-anak.
                    </p>

                    <div className="hero-cta">
                        <button className="btn btn-accent" onClick={handleReservasi}>
                            📅 Reservasi Sekarang
                        </button>
                        <button className="btn btn-outline" onClick={handleMenu}>
                            🍽️ Lihat Menu
                        </button>
                    </div>

                    <div className="hero-stats">
                        <div className="hero-stat">
                            <span className="hero-stat-number">500+</span>
                            <span className="hero-stat-label">Pelanggan / Bulan</span>
                        </div>
                        <div className="hero-stat">
                            <span className="hero-stat-number">20+</span>
                            <span className="hero-stat-label">Pilihan Menu</span>
                        </div>
                        <div className="hero-stat">
                            <span className="hero-stat-number">10</span>
                            <span className="hero-stat-label">Saung Tersedia</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero-scroll-hint">
                <div className="scroll-arrow">↓</div>
                <span>Scroll</span>
            </div>
        </section>
    )
}
