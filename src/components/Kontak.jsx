import useReveal from '../hooks/useReveal'

export default function Kontak() {
    const ref = useReveal()

    return (
        <section id="kontak" className="kontak" ref={ref}>
            <div className="container">
                <p className="section-label reveal">Kontak & Lokasi</p>
                <h2 className="section-title reveal reveal-delay-1">Temukan Kami</h2>
                <p className="section-subtitle reveal reveal-delay-2">
                    Kami terbuka setiap hari. Datang langsung atau hubungi kami terlebih dahulu untuk memastikan ketersediaan saung.
                </p>

                <div className="kontak-grid">
                    <div className="kontak-info">
                        <div className="kontak-card reveal reveal-delay-1">
                            <div className="kontak-card-icon">📍</div>
                            <div>
                                <h4>Alamat</h4>
                                <p>Jl. Raya Lemahabang No. 88,<br />Lemahabang, Karawang,<br />Jawa Barat 41382</p>
                            </div>
                        </div>

                        <div className="kontak-card reveal reveal-delay-2">
                            <div className="kontak-card-icon">📞</div>
                            <div>
                                <h4>WhatsApp / Telepon</h4>
                                <p>
                                    <a
                                        href="https://wa.me/6281234567890"
                                        target="_blank"
                                        rel="noreferrer"
                                        style={{ color: '#25D366', fontWeight: 600 }}
                                    >
                                        0812-3456-7890
                                    </a>
                                </p>
                            </div>
                        </div>

                        <div className="kontak-card reveal reveal-delay-3">
                            <div className="kontak-card-icon">📱</div>
                            <div>
                                <h4>Media Sosial</h4>
                                <p>
                                    Instagram:{' '}
                                    <a
                                        href="https://instagram.com/saungbodeman"
                                        target="_blank"
                                        rel="noreferrer"
                                        style={{ color: '#C8943A', fontWeight: 600 }}
                                    >
                                        @saungbodeman
                                    </a>
                                    <br />
                                    TikTok:{' '}
                                    <a
                                        href="https://tiktok.com/@saungbodeman"
                                        target="_blank"
                                        rel="noreferrer"
                                        style={{ color: '#C8943A', fontWeight: 600 }}
                                    >
                                        @saungbodeman
                                    </a>
                                </p>
                            </div>
                        </div>

                        <div className="jam-operasional reveal reveal-delay-4">
                            <h4>🕐 Jam Operasional</h4>
                            <div className="jam-row">
                                <strong>Senin – Jumat</strong>
                                <span>10.00 – 21.00 WIB</span>
                            </div>
                            <div className="jam-row">
                                <strong>Sabtu – Minggu</strong>
                                <span>08.00 – 22.00 WIB</span>
                            </div>
                            <div className="jam-row">
                                <strong>Hari Libur Nasional</strong>
                                <span>08.00 – 22.00 WIB</span>
                            </div>
                            <div className="jam-row">
                                <strong>Status Hari Ini</strong>
                                <span style={{ color: '#4A7C59', fontWeight: 600 }}>🟢 Buka</span>
                            </div>
                        </div>
                    </div>

                    <div className="map-container reveal reveal-delay-2">
                        <iframe
                            title="Lokasi Saung Bodeman di Google Maps"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.1!2d107.3!3d-6.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6984!2sSaung+Bodeman+Karawang!5e0!3m2!1sid!2sid!4v1!5m2!1sid!2sid"
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
