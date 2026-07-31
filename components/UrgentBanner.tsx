import { ArrowRight, Zap } from "lucide-react";

export default function UrgentBanner() {
  return (
    <section className="urgent-strip shimmer-animated">
      <div className="urgent-icon">
        <Zap fill="currentColor" size={24} />
      </div>
      <div>
        <span>Precisa de um presente para hoje?</span>
        <strong>Consulte as opções disponíveis para pronta entrega imediata.</strong>
      </div>
      <a
        href="https://wa.me/557996328952?text=Olá!%20Preciso%20de%20um%20presente%20para%20hoje.%20Quais%20opções%20estão%20disponíveis%20em%20pronta%20entrega?"
        target="_blank"
        rel="noreferrer"
        className="button button-urgent"
      >
        Consultar Pronta Entrega <ArrowRight size={17} />
      </a>
    </section>
  );
}
