import { useState } from 'react'
import useReveal from '../hooks/useReveal'

const images = [
    { src: '/images/hero.png', alt: 'Saung Bodeman dari atas danau' },
    { src: '/images/saung-interior.png', alt: 'Interior saung bambu' },
    { src: '/images/bebek-gowes.png', alt: 'Keluarga bebek gowes' },
    { src: '/images/food-bakakak.png', alt: 'Bakakak Ayam Kampung' },
    { src: '/images/food-gurame.png', alt: 'Gurame Bakar Kecap' },
    { src: '/images/food-paket.png', alt: 'Paket keluarga Sunda' },
]

export default function Galeri() {
    const [lightbox, setLightbox] = useState(null)
    const ref = useReveal()

    return (
        <section id="galeri" className="galeri" ref={ref}>
            <div className="container">
                <div className="galeri-header">
                    <p className="section-label">Galeri</p>
                    <h2 className="section-title reveal">Momen Bersama di Saung Bodeman</h2>
                    <p className="section-subtitle reveal reveal-delay-1">
                        Setiap kunjungan adalah pengalaman yang layak diabadikan.
                    </p>
                </div>

                <div className="galeri-grid">
                    {images.map((img, i) => (
                        <div
                            key={i}
                            className={`galeri-item reveal reveal-delay-${Math.min(i + 1, 5)}`}
                            onClick={() => setLightbox(img)}
                            role="button"
                            tabIndex={0}
                            aria-label={`Perbesar foto: ${img.alt}`}
                            onKeyDown={(e) => e.key === 'Enter' && setLightbox(img)}
                        >
                            <img src={img.src} alt={img.alt} loading="lazy" />
                            <div className="galeri-item-overlay">🔍</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {lightbox && (
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(0,0,0,0.9)',
                        zIndex: 2000,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '2rem',
                        cursor: 'zoom-out',
                    }}
                    onClick={() => setLightbox(null)}
                >
                    <button
                        style={{
                            position: 'absolute',
                            top: '1.5rem',
                            right: '1.5rem',
                            background: 'rgba(255,255,255,0.15)',
                            border: 'none',
                            color: 'white',
                            fontSize: '1.5rem',
                            width: '44px',
                            height: '44px',
                            borderRadius: '50%',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                        onClick={() => setLightbox(null)}
                        aria-label="Tutup"
                    >
                        ✕
                    </button>
                    <img
                        src={lightbox.src}
                        alt={lightbox.alt}
                        style={{
                            maxWidth: '90vw',
                            maxHeight: '85vh',
                            objectFit: 'contain',
                            borderRadius: '12px',
                            boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
                        }}
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </section>
    )
}
