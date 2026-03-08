import useReveal from '../hooks/useReveal'

const uspItems = [
    {
        icon: '🌊',
        title: 'Saung di Atas Danau',
        desc: 'Makan sambil menikmati pemandangan danau yang tenang dari gazebo bambu yang nyaman.',
    },
    {
        icon: '🦆',
        title: 'Bebek Gowes & Area Ikan',
        desc: 'Fasilitas rekreasi bebek gowes di danau dan kasih makan ikan hias yang disukai anak-anak.',
    },
    {
        icon: '🍗',
        title: 'Kuliner Sunda Autentik',
        desc: 'Bakakak Ayam, Gurame Bakar, Nasi Liwet — diolah dengan bumbu tradisional Sunda.',
    },
]

export default function About() {
    const ref = useReveal()

    return (
        <section id="about" className="about" ref={ref}>
            <div className="container">
                <div className="about-grid">
                    <div className="about-image-stack reveal">
                        <div className="about-img-main">
                            <img src="/images/saung-interior.png" alt="Interior Saung Bodeman" />
                        </div>
                        <div className="about-img-float">
                            <img src="/images/bebek-gowes.png" alt="Bebek Gowes" />
                        </div>
                        <div className="about-badge-floating">
                            ⭐ Rating 4.9<br />
                            <span style={{ fontSize: '0.7rem', fontWeight: 400, opacity: 0.85 }}>Google Maps</span>
                        </div>
                    </div>

                    <div>
                        <p className="section-label">Tentang Kami</p>
                        <h2 className="section-title reveal">
                            Restoran Sunda Pertama di Atas Danau Alami
                        </h2>
                        <p className="section-subtitle reveal reveal-delay-1">
                            Sejak 2018, Saung Bodeman hadir sebagai destinasi kuliner dan rekreasi keluarga
                            andalah di Karawang. Kami menyajikan cita rasa Sunda yang autentik dalam suasana
                            alam yang menyegarkan — jauh dari hiruk-pikuk kota.
                        </p>

                        <ul className="usp-list">
                            {uspItems.map((item, i) => (
                                <li
                                    key={item.title}
                                    className={`usp-item reveal reveal-delay-${i + 2}`}
                                >
                                    <div className="usp-icon">{item.icon}</div>
                                    <div className="usp-text">
                                        <h4>{item.title}</h4>
                                        <p>{item.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
