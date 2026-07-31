import { Instagram, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export default function SocialProof() {
  return (
    <section className="section social-proof-section">
      <div className="section-heading">
        <div>
          <span className="kicker">Amor em Depoimentos</span>
          <h2>Quem já presenteou com a gente aprova</h2>
        </div>
        <p>Mais de 4,8 mil pessoas acompanham nossas criações no Instagram.</p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item) => (
          <div key={item.id} className="testimonial-card float-hover-card">
            <div className="testimonial-header">
              <img src={item.avatar} alt={item.name} className="testimonial-avatar" />
              <div>
                <strong>{item.name}</strong>
                <small>{item.location}</small>
              </div>
            </div>

            <div className="stars">
              {[...Array(item.rating)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" style={{ animation: "floatSmooth 3s ease-in-out infinite", animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>

            <p>"{item.text}"</p>
            <span className="testimonial-date">{item.date}</span>
          </div>
        ))}
      </div>

      <div className="instagram-cta-box">
        <Instagram size={28} />
        <div>
          <strong>Siga a @tequeropresentes_ no Instagram</strong>
          <p>Acompanhe novidades, cestas do dia e bastidores das entregas.</p>
        </div>
        <a
          href="https://www.instagram.com/tequeropresentes_/"
          target="_blank"
          rel="noreferrer"
          className="button button-outline"
        >
          Ver Instagram
        </a>
      </div>
    </section>
  );
}
