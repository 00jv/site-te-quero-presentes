import { Gift, Instagram, MessageCircle } from "lucide-react";

export default function Footer() {
  const whatsappUrl =
    "https://wa.me/557996328952?text=Olá!%20Vim%20pelo%20site%20e%20quero%20montar%20um%20presente%20especial.";

  return (
    <>
      <footer>
        <a className="brand brand-footer" href="#inicio">
          <span className="brand-mark">
            <Gift size={22} />
          </span>
          <span>
            <strong>Te Quero</strong>
            <small>presentes</small>
          </span>
        </a>
        <p>Presentes especiais para pessoas inesquecíveis em Aracaju e região.</p>
        <div className="footer-links">
          <a
            href="https://www.instagram.com/tequeropresentes_/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
          >
            <MessageCircle size={20} />
          </a>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com a Te Quero Presentes no WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </>
  );
}
