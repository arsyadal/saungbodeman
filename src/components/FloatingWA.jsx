export default function FloatingWA() {
    return (
        <div className="wa-float">
            <span className="wa-float-tooltip">Reservasi via WhatsApp</span>
            <a
                href="https://wa.me/6281234567890?text=Halo%20Saung%20Bodeman!%20Saya%20ingin%20reservasi%20tempat."
                target="_blank"
                rel="noreferrer"
                className="wa-float-btn"
                aria-label="Chat WhatsApp Saung Bodeman"
                title="Hubungi kami via WhatsApp"
            >
                💬
            </a>
        </div>
    )
}
