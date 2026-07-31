"use client";

import { useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";

const giftOccasions = ["Aniversário", "Romântico", "Agradecimento", "Data especial"];
const giftStyles = ["Delicado", "Divertido", "Elegante", "Personalizado"];
const giftBudgets = ["Até R$ 100", "R$ 100–200", "Acima de R$ 200", "Quero sugestões"];

export default function GiftFinder() {
  const [selectedOccasion, setSelectedOccasion] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("");
  const [selectedBudget, setSelectedBudget] = useState("");

  const finderMessage = `https://wa.me/557996328952?text=${encodeURIComponent(
    `Olá! Usei o assistente do site para encontrar um presente. Ocasião: ${selectedOccasion || "a definir"}. Estilo: ${selectedStyle || "a definir"}. Orçamento: ${selectedBudget || "a definir"}. Podem me mostrar opções recomendadas?`
  )}`;

  return (
    <section className="gift-finder" id="encontre">
      <div className="finder-intro">
        <span className="kicker light">Ajuda para escolher</span>
        <h2>Qual presente combina com esse momento?</h2>
        <p>
          Responda a 3 perguntas rápidas e envie suas preferências direto para nossa equipe no WhatsApp.
        </p>
        <div className="finder-badge">
          <Sparkles size={18} />
          Leva menos de 1 minuto
        </div>
      </div>

      <div className="finder-panel flip-card-container">
        <div className="finder-step animate-flip-in">
          <span className="finder-number">1</span>
          <div>
            <h3>Qual é a ocasião?</h3>
            <div className="choice-grid">
              {giftOccasions.map((item) => (
                <button
                  key={item}
                  className={selectedOccasion === item ? "choice active" : "choice"}
                  type="button"
                  onClick={() => setSelectedOccasion(item)}
                >
                  {item}
                  {selectedOccasion === item && <Check size={15} />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="finder-step animate-flip-in" style={{ animationDelay: "0.15s" }}>
          <span className="finder-number">2</span>
          <div>
            <h3>Qual estilo você procura?</h3>
            <div className="choice-grid">
              {giftStyles.map((item) => (
                <button
                  key={item}
                  className={selectedStyle === item ? "choice active" : "choice"}
                  type="button"
                  onClick={() => setSelectedStyle(item)}
                >
                  {item}
                  {selectedStyle === item && <Check size={15} />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="finder-step animate-flip-in" style={{ animationDelay: "0.3s" }}>
          <span className="finder-number">3</span>
          <div>
            <h3>Qual faixa de valor combina com você?</h3>
            <div className="choice-grid">
              {giftBudgets.map((item) => (
                <button
                  key={item}
                  className={selectedBudget === item ? "choice active" : "choice"}
                  type="button"
                  onClick={() => setSelectedBudget(item)}
                >
                  {item}
                  {selectedBudget === item && <Check size={15} />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <a
          className={`button finder-button ${
            selectedOccasion && selectedStyle && selectedBudget ? "ready shimmer-animated" : ""
          }`}
          href={finderMessage}
          target="_blank"
          rel="noreferrer"
        >
          Ver sugestões perfeitas no WhatsApp
          <ArrowRight size={19} />
        </a>
      </div>
    </section>
  );
}
