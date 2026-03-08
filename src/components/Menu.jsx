import { useState } from 'react'
import useReveal from '../hooks/useReveal'

const menuData = {
    ayam: [
        {
            name: 'Bakakak Ayam Kampung',
            desc: 'Ayam kampung utuh bakar bumbu khas Sunda, disajikan dengan sambal dan lalapan',
            price: 'Rp 85.000',
            tag: 'Paket Ayam',
            img: '/images/food-bakakak.png',
        },
        {
            name: 'Ayam Goreng Kremes',
            desc: 'Ayam goreng renyah dengan taburan kremes gurih, nasi & lalapan',
            price: 'Rp 38.000',
            tag: 'Paket Ayam',
            img: '/images/food-bakakak.png',
        },
        {
            name: 'Ayam Bakar Kecap',
            desc: 'Ayam bakar dengan bumbu kecap manis khas Sunda yang legit dan harum',
            price: 'Rp 40.000',
            tag: 'Paket Ayam',
            img: '/images/food-bakakak.png',
        },
    ],
    ikan: [
        {
            name: 'Gurame Bakar Kecap',
            desc: 'Ikan gurame segar bakar dengan bumbu kecap, sambal matah dan nasi liwet',
            price: 'Rp 65.000',
            tag: 'Paket Ikan',
            img: '/images/food-gurame.png',
        },
        {
            name: 'Gurame Goreng Crispy',
            desc: 'Gurame goreng kering sempurna, renyah di luar lembut di dalam',
            price: 'Rp 60.000',
            tag: 'Paket Ikan',
            img: '/images/food-gurame.png',
        },
        {
            name: 'Nila Bakar Sambal',
            desc: 'Ikan nila segar bakar dengan sambal terasi pedas dan lalapan segar',
            price: 'Rp 45.000',
            tag: 'Paket Ikan',
            img: '/images/food-gurame.png',
        },
    ],
    paket: [
        {
            name: 'Paket Keluarga 8 Orang',
            desc: 'Nasi liwet, 1 bakakak, 2 gurame, 8 minuman es, lalapan dan sambal lengkap',
            price: 'Rp 380.000',
            tag: 'Paket Spesial',
            img: '/images/food-paket.png',
        },
        {
            name: 'Paket Gathering 20 Orang',
            desc: 'Nasi liwet, ayam/ikan pilihan, minuman, saung eksklusif + bebek gowes gratis',
            price: 'Rp 850.000',
            tag: 'Paket Spesial',
            img: '/images/food-paket.png',
        },
        {
            name: 'Nasi Liwet Bambu',
            desc: 'Nasi liwet khas Sunda dimasak dalam bambu, harum dan pulen untuk 4 orang',
            price: 'Rp 75.000',
            tag: 'Nasi Spesial',
            img: '/images/food-paket.png',
        },
    ],
}

const tabs = [
    { id: 'ayam', label: '🍗 Paket Ayam' },
    { id: 'ikan', label: '🐟 Paket Ikan' },
    { id: 'paket', label: '🍱 Paket Spesial' },
]

export default function Menu() {
    const [activeTab, setActiveTab] = useState('ayam')
    const ref = useReveal()
    const items = menuData[activeTab]

    const waOrder = (item) => {
        const msg = `Halo Saung Bodeman, saya mau pesan *${item.name}* (${item.price})`
        window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(msg)}`, '_blank')
    }

    return (
        <section id="menu" className="menu" ref={ref}>
            <div className="container">
                <div className="menu-header">
                    <div>
                        <p className="section-label">Menu & Harga</p>
                        <h2 className="section-title reveal">
                            Cita Rasa Sunda yang Menggoda
                        </h2>
                        <p className="section-subtitle reveal reveal-delay-1">
                            Setiap hidangan dimasak segar dengan bumbu rempah pilihan, disajikan hangat di saung Anda.
                        </p>
                    </div>
                    <div className="menu-tabs">
                        {tabs.map(t => (
                            <button
                                key={t.id}
                                className={`menu-tab${activeTab === t.id ? ' active' : ''}`}
                                onClick={() => setActiveTab(t.id)}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="menu-grid">
                    {items.map((item, i) => (
                        <div
                            key={item.name}
                            className={`menu-card reveal reveal-delay-${i + 1}`}
                        >
                            <div className="menu-card-img">
                                <img src={item.img} alt={item.name} loading="lazy" />
                            </div>
                            <div className="menu-card-body">
                                <span className="menu-card-tag">{item.tag}</span>
                                <h3>{item.name}</h3>
                                <p>{item.desc}</p>
                                <div className="menu-card-footer">
                                    <div className="menu-price">
                                        {item.price}
                                        {item.servings && <small> / {item.servings}</small>}
                                    </div>
                                    <button
                                        className="menu-order-btn"
                                        onClick={() => waOrder(item)}
                                        title="Pesan via WhatsApp"
                                        aria-label={`Pesan ${item.name}`}
                                    >
                                        ➕
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="paket-banner reveal">
                    <div className="paket-emoji">🎉</div>
                    <div className="paket-info">
                        <h3>Acara Gathering / Bukber / Ulang Tahun?</h3>
                        <p>Kami menyediakan paket khusus untuk grup &gt;10 orang dengan saung eksklusif dan harga spesial!</p>
                    </div>
                    <a
                        href="https://wa.me/6281234567890?text=Halo%2C%20saya%20ingin%20informasi%20paket%20gathering%20di%20Saung%20Bodeman"
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-accent"
                    >
                        Hubungi Kami
                    </a>
                </div>
            </div>
        </section>
    )
}
