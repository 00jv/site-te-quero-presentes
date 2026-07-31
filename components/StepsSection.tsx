import { Gift, MessageCircle, Sparkles } from "lucide-react";

export default function StepsSection() {
  return (
    <section className="section steps" id="como-funciona">
      <div className="center-heading">
        <span className="kicker">Simples e prático</span>
        <h2>Você imagina. A gente ajuda a realizar.</h2>
      </div>

      <div className="steps-grid" style={{ position: "relative" }}>
        <div className="step-card float-hover-card">
          <span className="step-badge step-line-active">01</span>
          <MessageCircle size={28} className="step-icon" />
          <h3>Escolha ou monte seu presente</h3>
          <p>Navegue pelo catálogo ou use nosso assistente para personalizar cada item.</p>
        </div>

        <div className="step-card float-hover-card">
          <span className="step-badge step-line-active" style={{ animationDelay: "0.8s" }}>02</span>
          <Sparkles size={28} className="step-icon" />
          <h3>Confirme no WhatsApp</h3>
          <p>Envie o resumo do pedido. Nossa equipe confirma o cartão e os detalhes de entrega.</p>
        </div>

        <div className="step-card float-hover-card">
          <span className="step-badge step-line-active" style={{ animationDelay: "1.6s" }}>03</span>
          <Gift size={28} className="step-icon" />
          <h3>Encante e surpreenda!</h3>
          <p>Entregamos com carinho no endereço combinado em Aracaju e região.</p>
        </div>
      </div>
    </section>
  );
}
