"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, Gift, MessageCircle, RotateCcw, ShoppingBag, Sparkles, X } from "lucide-react";
import {
  BasketOption,
  basketBases,
  basketDrinks,
  basketExtras,
  basketGourmet,
} from "@/data/basketItems";

import Basket3DCanvas from "./Basket3DCanvas";

interface BasketBuilderProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BasketBuilder({ isOpen, onClose }: BasketBuilderProps) {
  const [selectedBase, setSelectedBase] = useState<BasketOption | null>(basketBases[0]);
  const [selectedGourmet, setSelectedGourmet] = useState<string[]>([]);
  const [selectedDrinks, setSelectedDrinks] = useState<string[]>([]);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [cardMessage, setCardMessage] = useState("");
  const [isBouncing, setIsBouncing] = useState(false);

  const totalPrice = useMemo(() => {
    let total = selectedBase ? selectedBase.price : 0;
    basketGourmet.forEach((item) => {
      if (selectedGourmet.includes(item.id)) total += item.price;
    });
    basketDrinks.forEach((item) => {
      if (selectedDrinks.includes(item.id)) total += item.price;
    });
    basketExtras.forEach((item) => {
      if (selectedExtras.includes(item.id)) total += item.price;
    });
    return total;
  }, [selectedBase, selectedGourmet, selectedDrinks, selectedExtras]);

  if (!isOpen) return null;

  function triggerBounce() {
    setIsBouncing(true);
    setTimeout(() => setIsBouncing(false), 500);
  }

  function toggleItem(id: string, list: string[], setList: (items: string[]) => void) {
    triggerBounce();
    if (list.includes(id)) {
      setList(list.filter((item) => item !== id));
    } else {
      setList([...list, id]);
    }
  }

  function handleSendToWhatsapp() {
    const gourmetNames = basketGourmet
      .filter((i) => selectedGourmet.includes(i.id))
      .map((i) => i.name);
    const drinkNames = basketDrinks
      .filter((i) => selectedDrinks.includes(i.id))
      .map((i) => i.name);
    const extraNames = basketExtras
      .filter((i) => selectedExtras.includes(i.id))
      .map((i) => i.name);

    let messageText = `Olá! Montei minha cesta personalizada no site:\n\n`;
    messageText += `🧺 *Base:* ${selectedBase?.name || "A definir"}\n`;

    if (gourmetNames.length > 0) {
      messageText += `🥐 *Gourmet & Delícias:* ${gourmetNames.join(", ")}\n`;
    }
    if (drinkNames.length > 0) {
      messageText += `🥤 *Bebidas:* ${drinkNames.join(", ")}\n`;
    }
    if (extraNames.length > 0) {
      messageText += `✨ *Mimos & Extras:* ${extraNames.join(", ")}\n`;
    }
    if (cardMessage.trim()) {
      messageText += `✍️ *Cartão:* "${cardMessage}"\n`;
    }
    messageText += `\n💰 *Valor Total Estimado:* R$ ${totalPrice.toFixed(2).replace(".", ",")}\n\nPodem me confirmar a montagem e taxa de entrega?`;

    const waUrl = `https://wa.me/557996328952?text=${encodeURIComponent(messageText)}`;
    window.open(waUrl, "_blank");
  }

  function handleReset() {
    setSelectedBase(basketBases[0]);
    setSelectedGourmet([]);
    setSelectedDrinks([]);
    setSelectedExtras([]);
    setCardMessage("");
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="basket-builder-modal" onClick={(e) => e.stopPropagation()}>
        <div className="basket-builder-header">
          <div>
            <span className="eyebrow-small">
              <Sparkles size={14} /> Assistente 3D Interativo
            </span>
            <h2>Monte sua Cesta Personalizada</h2>
          </div>
          <button className="modal-close-btn" type="button" onClick={onClose} aria-label="Fechar montador de cesta">
            <X size={20} />
          </button>
        </div>

        <div className="basket-builder-content">
          <div className="basket-builder-grid">
            {/* Coluna de Seleção dos Itens */}
            <div className="basket-builder-steps">
              {/* Passo 1: Escolher a Base */}
              <div className="builder-step-box">
                <h3>
                  <span className="step-num">1</span> Escolha a Embalagem ou Base
                </h3>
                <div className="builder-options-grid">
                  {basketBases.map((base) => (
                    <button
                      key={base.id}
                      type="button"
                      className={`builder-option-card ${selectedBase?.id === base.id ? "active" : ""}`}
                      onClick={() => setSelectedBase(base)}
                    >
                      <div className="option-info">
                        <strong>{base.name}</strong>
                        <span>+ R$ {base.price.toFixed(2).replace(".", ",")}</span>
                      </div>
                      {selectedBase?.id === base.id && <Check size={18} className="active-check" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Passo 2: Delícias & Gourmet */}
              <div className="builder-step-box">
                <h3>
                  <span className="step-num">2</span> Escolha os Itens Gourmet (Pães, Frios, Chocolates)
                </h3>
                <div className="builder-options-grid">
                  {basketGourmet.map((item) => {
                    const isSelected = selectedGourmet.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`builder-option-card ${isSelected ? "active" : ""}`}
                        onClick={() => toggleItem(item.id, selectedGourmet, setSelectedGourmet)}
                      >
                        <div className="option-info">
                          <strong>{item.name}</strong>
                          <span>+ R$ {item.price.toFixed(2).replace(".", ",")}</span>
                        </div>
                        {isSelected && <Check size={18} className="active-check" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Passo 3: Bebidas */}
              <div className="builder-step-box">
                <h3>
                  <span className="step-num">3</span> Escolha as Bebidas
                </h3>
                <div className="builder-options-grid">
                  {basketDrinks.map((item) => {
                    const isSelected = selectedDrinks.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`builder-option-card ${isSelected ? "active" : ""}`}
                        onClick={() => toggleItem(item.id, selectedDrinks, setSelectedDrinks)}
                      >
                        <div className="option-info">
                          <strong>{item.name}</strong>
                          <span>+ R$ {item.price.toFixed(2).replace(".", ",")}</span>
                        </div>
                        {isSelected && <Check size={18} className="active-check" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Passo 4: Mimos & Cartão */}
              <div className="builder-step-box">
                <h3>
                  <span className="step-num">4</span> Adicione Mimos & Flores
                </h3>
                <div className="builder-options-grid">
                  {basketExtras.map((item) => {
                    const isSelected = selectedExtras.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`builder-option-card ${isSelected ? "active" : ""}`}
                        onClick={() => toggleItem(item.id, selectedExtras, setSelectedExtras)}
                      >
                        <div className="option-info">
                          <strong>{item.name}</strong>
                          <span>+ R$ {item.price.toFixed(2).replace(".", ",")}</span>
                        </div>
                        {isSelected && <Check size={18} className="active-check" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mensagem do Cartão */}
              <div className="builder-step-box">
                <h3>
                  <span className="step-num">5</span> Mensagem do Cartão (Opcional)
                </h3>
                <textarea
                  className="card-message-input"
                  rows={3}
                  placeholder="Escreva aqui a mensagem que deseja que a gente coloque no cartão de presente..."
                  value={cardMessage}
                  onChange={(e) => setCardMessage(e.target.value)}
                />
              </div>
            </div>

            {/* Coluna de Preview 3D Sticky */}
            <div className="basket-builder-preview-col">
              <div className="preview-sticky-wrapper">
                <Basket3DCanvas
                  selectedBase={selectedBase}
                  selectedGourmet={selectedGourmet}
                  selectedDrinks={selectedDrinks}
                  selectedExtras={selectedExtras}
                  hasCard={cardMessage.trim().length > 0}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Rodapé Fixo do Montador */}
        <div className="basket-builder-footer">
          <div className="summary-total">
            <small>Valor Estimado</small>
            <strong>R$ {totalPrice.toFixed(2).replace(".", ",")}</strong>
          </div>

          <div className="builder-footer-actions">
            <button type="button" className="button button-outline" onClick={handleReset}>
              <RotateCcw size={16} /> Limpar
            </button>
            <button
              type="button"
              className="button button-primary"
              onClick={handleSendToWhatsapp}
            >
              <MessageCircle size={18} />
              Enviar Cesta para o WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
