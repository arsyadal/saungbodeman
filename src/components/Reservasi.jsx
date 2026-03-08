import { useState } from 'react'
import useReveal from '../hooks/useReveal'

export default function Reservasi() {
    const ref = useReveal()
    const [form, setForm] = useState({
        nama: '',
        telepon: '',
        tanggal: '',
        jam: '',
        jumlah: '',
        paket: '',
        catatan: '',
    })

    const handleChange = (e) => {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const msg = `Halo Saung Bodeman! 🌿

*RESERVASI BARU*
👤 Nama: ${form.nama}
📞 Telepon: ${form.telepon}
📅 Tanggal: ${form.tanggal}
🕐 Jam: ${form.jam}
👥 Jumlah: ${form.jumlah} orang
🍽️ Paket: ${form.paket}
📝 Catatan: ${form.catatan || '-'}

Mohon konfirmasi ketersediaan saung. Terima kasih! 🙏`

        window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(msg)}`, '_blank')
    }

    return (
        <section id="reservasi" className="reservasi" ref={ref}>
            <div className="container">
                <div className="reservasi-grid">
                    {/* Left info */}
                    <div>
                        <p className="section-label">Reservasi</p>
                        <h2 className="section-title reveal">
                            Pesan Saung Anda Sekarang
                        </h2>
                        <p className="section-subtitle reveal reveal-delay-1">
                            Isi formulir atau hubungi kami langsung via WhatsApp. Reservasi disarankan terutama untuk
                            akhir pekan, acara keluarga, dan gathering grup.
                        </p>

                        <div className="reservasi-info">
                            <div className="reservasi-info-item reveal reveal-delay-2">
                                <div className="reservasi-info-icon">📍</div>
                                <span>Jl. Raya Lemahabang, Karawang, Jawa Barat</span>
                            </div>
                            <div className="reservasi-info-item reveal reveal-delay-3">
                                <div className="reservasi-info-icon">⏰</div>
                                <span>Senin – Jumat: 10.00 – 21.00 | Sabtu – Minggu: 08.00 – 22.00</span>
                            </div>
                            <div className="reservasi-info-item reveal reveal-delay-4">
                                <div className="reservasi-info-icon">🏡</div>
                                <span>10 Saung Tersedia | Kapasitas hingga 200 orang</span>
                            </div>
                        </div>

                        <a
                            href="https://wa.me/6281234567890?text=Halo%20Saung%20Bodeman%2C%20saya%20ingin%20reservasi%20tempat!"
                            target="_blank"
                            rel="noreferrer"
                            className="wa-quick-btn reveal reveal-delay-5"
                        >
                            <span className="wa-icon">💬</span>
                            Chat Langsung via WhatsApp
                        </a>
                    </div>

                    {/* Right form */}
                    <div className="booking-form reveal reveal-delay-2">
                        <h3>📋 Form Reservasi Grup & Acara</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="res-nama">Nama Lengkap *</label>
                                    <input
                                        id="res-nama"
                                        name="nama"
                                        type="text"
                                        placeholder="Nama Anda"
                                        value={form.nama}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="res-telepon">No. WhatsApp *</label>
                                    <input
                                        id="res-telepon"
                                        name="telepon"
                                        type="tel"
                                        placeholder="0812-xxxx-xxxx"
                                        value={form.telepon}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="res-tanggal">Tanggal *</label>
                                    <input
                                        id="res-tanggal"
                                        name="tanggal"
                                        type="date"
                                        value={form.tanggal}
                                        onChange={handleChange}
                                        required
                                        min={new Date().toISOString().split('T')[0]}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="res-jam">Jam Kedatangan *</label>
                                    <input
                                        id="res-jam"
                                        name="jam"
                                        type="time"
                                        value={form.jam}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="res-jumlah">Jumlah Tamu *</label>
                                    <select
                                        id="res-jumlah"
                                        name="jumlah"
                                        value={form.jumlah}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Pilih jumlah</option>
                                        <option>1 – 5 orang</option>
                                        <option>6 – 10 orang</option>
                                        <option>11 – 20 orang</option>
                                        <option>21 – 50 orang</option>
                                        <option>50+ orang</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="res-paket">Pilih Paket</label>
                                    <select
                                        id="res-paket"
                                        name="paket"
                                        value={form.paket}
                                        onChange={handleChange}
                                    >
                                        <option value="">Pilih paket</option>
                                        <option>Paket Bakakak Ayam</option>
                                        <option>Paket Gurame</option>
                                        <option>Paket Keluarga 8 Orang</option>
                                        <option>Paket Gathering 20 Orang</option>
                                        <option>Belum tahu / Mau diskusi</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="res-catatan">Catatan Khusus</label>
                                <textarea
                                    id="res-catatan"
                                    name="catatan"
                                    placeholder="Misal: ada anak kecil, butuh saung khusus, tema ulah tahun, dll."
                                    value={form.catatan}
                                    onChange={handleChange}
                                />
                            </div>

                            <button type="submit" className="form-submit">
                                📨 Kirim via WhatsApp
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
