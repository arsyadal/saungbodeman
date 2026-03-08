export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                            <div className="logo-icon">🌿</div>
                            <span className="logo-name">Saung Bodeman</span>
                        </div>
                        <p className="footer-desc">
                            Destinasi kuliner Sunda dan rekreasi keluarga di atas danau, Lemahabang Karawang.
                            Nikmati suasana alam dan cita rasa autentik bersama orang-orang tercinta.
                        </p>
                        <div className="footer-socials">
                            <a
                                href="https://instagram.com/saungbodeman"
                                target="_blank"
                                rel="noreferrer"
                                className="footer-social-btn"
                                title="Instagram"
                                aria-label="Instagram Saung Bodeman"
                            >
                                📸
                            </a>
                            <a
                                href="https://tiktok.com/@saungbodeman"
                                target="_blank"
                                rel="noreferrer"
                                className="footer-social-btn"
                                title="TikTok"
                                aria-label="TikTok Saung Bodeman"
                            >
                                🎵
                            </a>
                            <a
                                href="https://wa.me/6281234567890"
                                target="_blank"
                                rel="noreferrer"
                                className="footer-social-btn"
                                title="WhatsApp"
                                aria-label="WhatsApp Saung Bodeman"
                            >
                                💬
                            </a>
                            <a
                                href="https://tr.ee/saungbodeman"
                                target="_blank"
                                rel="noreferrer"
                                className="footer-social-btn"
                                title="Linktree"
                                aria-label="Semua link Saung Bodeman"
                            >
                                🌳
                            </a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h5>Navigasi</h5>
                        <ul className="footer-links">
                            {[
                                { href: '#home', label: 'Beranda' },
                                { href: '#menu', label: 'Menu & Harga' },
                                { href: '#fasilitas', label: 'Fasilitas' },
                                { href: '#galeri', label: 'Galeri' },
                                { href: '#reservasi', label: 'Reservasi' },
                                { href: '#kontak', label: 'Kontak & Lokasi' },
                            ].map(l => (
                                <li key={l.href}>
                                    <a
                                        href={l.href}
                                        onClick={(e) => {
                                            e.preventDefault()
                                            document.getElementById(l.href.slice(1))?.scrollIntoView({ behavior: 'smooth' })
                                        }}
                                    >
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h5>Informasi</h5>
                        <ul className="footer-links">
                            <li><a href="#kontak" onClick={(e) => { e.preventDefault(); document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' }) }}>📍 Jl. Raya Lemahabang, Karawang</a></li>
                            <li><a href="tel:+6281234567890">📞 0812-3456-7890</a></li>
                            <li><a href="#kontak" onClick={(e) => { e.preventDefault(); document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' }) }}>⏰ Buka: 10.00 – 21.00</a></li>
                            <li><a href="#reservasi" onClick={(e) => { e.preventDefault(); document.getElementById('reservasi')?.scrollIntoView({ behavior: 'smooth' }) }}>📅 Reservasi Online</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© {year} Saung Bodeman. All rights reserved.</span>
                    <span>
                        🌿 Dibuat dengan ❤️ untuk keluarga Indonesia
                    </span>
                </div>
            </div>
        </footer>
    )
}
