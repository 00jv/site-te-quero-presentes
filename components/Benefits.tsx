import { Heart, MapPin, Palette, Zap } from "lucide-react";

export default function Benefits() {
  return (
    <section className="benefits benefits-enter" aria-label="Diferenciais da loja">
      <div className="benefit-item float-hover-card">
        <div className="benefit-icon"><Heart size={24} /></div>
        <span>
          <strong>Curadoria Afetiva</strong>
          Cada item é selecionado para emocionar e surpreender quem recebe.
        </span>
      </div>

      <div className="benefit-item float-hover-card">
        <div className="benefit-icon"><Palette size={24} /></div>
        <span>
          <strong>100% Personalizável</strong>
          Escolha os chocolates, flores e mensagens do seu próprio jeito.
        </span>
      </div>

      <div className="benefit-item float-hover-card">
        <div className="benefit-icon"><Zap size={24} /></div>
        <span>
          <strong>Opções Pronta Entrega</strong>
          Precisa para hoje? Montamos e enviamos seu presente com agilidade.
        </span>
      </div>

      <div className="benefit-item float-hover-card">
        <div className="benefit-icon"><MapPin size={24} /></div>
        <span>
          <strong>Atendimento Local</strong>
          Entregas seguras em Aracaju e Barra dos Coqueiros.
        </span>
      </div>
    </section>
  );
}
