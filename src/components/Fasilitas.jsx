import useReveal from '../hooks/useReveal'

const facilities = [
    {
        id: 1,
        icon: '🦆',
        title: 'Bebek Gowes di Danau',
        desc: 'Kayuh bebek gowes bersama keluarga di atas danau yang tenang dan indah.',
        img: '/images/bebek-gowes.png',
        large: true,
    },
    {
        id: 2,
        icon: '🏡',
        title: 'Saung Pribadi',
        desc: 'Gazebo bambu atas air, tersedia untuk keluarga atau grup.',
        img: '/images/saung-interior.png',
        large: false,
    },
    {
        id: 3,
        icon: '🐟',
        title: 'Kasih Makan Ikan',
        desc: 'Area khusus kasih makan ikan hias, favorit anak-anak!',
        img: '/images/hero.png',
        large: false,
    },
    {
        id: 4,
        icon: '🎵',
        title: 'Live Music',
        desc: 'Hiburan live musik di akhir pekan untuk menemani santap Anda.',
        img: '/images/saung-interior.png',
        large: false,
    },
    {
        id: 5,
        icon: '🚗',
        title: 'Parkir Luas',
        desc: 'Area parkir luas yang dapat menampung bis dan kendaraan rombongan.',
        img: '/images/hero.png',
        large: false,
    },
]

export default function Fasilitas() {
    const ref = useReveal()

    return (
        <section id="fasilitas" className="fasilitas" ref={ref}>
            <div className="container">
                <p className="section-label reveal">Fasilitas</p>
                <h2 className="section-title reveal reveal-delay-1">
                    Lebih dari Sekadar Makan
                </h2>
                <p className="section-subtitle reveal reveal-delay-2">
                    Nikmati pengalaman rekreasi dan kuliner yang lengkap bersama orang-orang tersayang.
                </p>

                <div className="fasilitas-grid">
                    {facilities.map((f, i) => (
                        <div
                            key={f.id}
                            className={`facility-card reveal reveal-delay-${Math.min(i + 1, 5)}${f.large ? ' large' : ''}`}
                        >
                            <div className="facility-card-img">
                                <img src={f.img} alt={f.title} loading="lazy" />
                            </div>
                            <div className="facility-card-overlay">
                                <div className="facility-icon">{f.icon}</div>
                                <h3>{f.title}</h3>
                                <p>{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
