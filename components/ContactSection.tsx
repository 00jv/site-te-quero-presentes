import { Clock3, MapPin, MessageCircle, ShoppingBag } from "lucide-react";
import Store3DCanvas from "./Store3DCanvas";

export default function ContactSection() {
  const whatsappUrl =
    "https://wa.me/557996328952?text=Olá!%20Vim%20pelo%20site%20e%20quero%20montar%20um%20presente%20especial.";

  return (
    <section className="contact" id="atendimento">
      <div className="contact-copy">
        <span className="kicker light">Estamos por perto</span>
        <h2>Vamos criar um presente cheio de significado?</h2>
        <p>
          Fale com a Te Quero Presentes. Será um enorme prazer ajudar você a surpreender quem você ama.
        </p>
        <a
          className="button button-light"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={19} />
          Chamar no WhatsApp
        </a>
      </div>

      <div className="contact-card">
        {/* Maquete 3D Interativa da Loja Física */}
        <Store3DCanvas />

        <div className="contact-info-row mt-4">
          <Clock3 size={24} />
          <span>
            <small>Atendimento</small>
            <strong>Segunda a Sábado</strong>
            <p>das 08h às 17h50</p>
          </span>
        </div>

        <div className="contact-info-row">
          <MapPin size={24} />
          <span>
            <small>Região Atendida</small>
            <strong>Toda Aracaju & Barra</strong>
            <p>Entregas com hora marcada</p>
          </span>
        </div>

        <div className="contact-info-row">
          <ShoppingBag size={24} />
          <span>
            <small>Loja Física</small>
            <strong>Av. Gen. Antônio Sebastião Basílio Pirro, 557</strong>
            <p>Centro, Barra dos Coqueiros - SE</p>
          </span>
        </div>
      </div>
    </section>
  );
}
