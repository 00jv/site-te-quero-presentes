import { faqs } from "@/data/faqs";

export default function FaqSection() {
  return (
    <section className="section faq-section" id="faq">
      <div className="faq-heading">
        <span className="kicker">Dúvidas Frequentes</span>
        <h2>Tudo o que você precisa saber antes de pedir</h2>
        <p>Se tiver qualquer outra dúvida, nossa equipe está online no WhatsApp para ajudar.</p>
      </div>

      <div className="faq-list">
        {faqs.map((faq) => (
          <details key={faq.question} className="faq-item">
            <summary className="faq-summary">
              <strong>{faq.question}</strong>
              <span className="faq-toggle-icon">+</span>
            </summary>
            <p className="faq-answer">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
