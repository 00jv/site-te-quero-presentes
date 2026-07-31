"use client";

import { useState } from "react";
import { Copy, Gift, Sparkles, Trophy, X } from "lucide-react";

interface SpinWheelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRIZES = [
  { id: 1, label: "10% OFF", code: "DESCONTO10", color: "#b71350", description: "10% de desconto em qualquer pedido!" },
  { id: 2, label: "Frete Grátis", code: "FRETEFREE", color: "#8a264d", description: "Entrega gratuita para Aracaju!" },
  { id: 3, label: "Foto Polaroid", code: "POLAROIDGIFT", color: "#e82f73", description: "Uma foto polaroid impressa inclusa!" },
  { id: 4, label: "Doce Bônus", code: "DOCESURPRESA", color: "#6f1839", description: "Um chocolate gourmet extra na sua cesta!" },
  { id: 5, label: "5% OFF", code: "VIP5", color: "#d13b78", description: "5% de desconto imediato!" },
  { id: 6, label: "Cartão Grátis", code: "CARTAOVC", color: "#9c1b48", description: "Cartão de mensagem personalizado grátis!" },
];

export default function SpinWheelModal({ isOpen, onClose }: SpinWheelModalProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotationDegree, setRotationDegree] = useState(0);
  const [wonPrize, setWonPrize] = useState<typeof PRIZES[0] | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  if (!isOpen) return null;

  const handleSpin = () => {
    if (isSpinning || wonPrize) return;

    setIsSpinning(true);
    const prizeIndex = Math.floor(Math.random() * PRIZES.length);
    const sliceDegree = 360 / PRIZES.length;
    const extraSpins = 360 * 6;
    const targetDegree = extraSpins + (360 - (prizeIndex * sliceDegree + sliceDegree / 2));

    setRotationDegree(targetDegree);

    setTimeout(() => {
      setIsSpinning(false);
      setWonPrize(PRIZES[prizeIndex]);
    }, 4500);
  };

  const handleCopyCode = () => {
    if (!wonPrize) return;
    navigator.clipboard.writeText(wonPrize.code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleClaimOnWhatsapp = () => {
    if (!wonPrize) return;
    const message = `Olá! Girei a Roleta Mágica no site e ganhei o prêmio: *${wonPrize.label}* (Código: *${wonPrize.code}*). Gostaria de aplicar no meu pedido!`;
    const url = `https://wa.me/557996328952?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="spin-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" type="button" onClick={onClose} aria-label="Fechar roleta">
          <X size={20} />
        </button>

        <div className="spin-modal-header">
          <span className="eyebrow-small">
            <Sparkles size={14} /> Roleta da Sorte
          </span>
          <h2>Gire & Ganhe um Prêmio Mágico</h2>
          <p>Tente a sorte e receba um cupom exclusivo para o seu presente!</p>
        </div>

        {!wonPrize ? (
          <div className="wheel-container">
            <div className="wheel-pointer">▼</div>
            <div
              className="wheel-disc"
              style={{
                transform: `rotate(${rotationDegree}deg)`,
                transition: isSpinning ? "transform 4.5s cubic-bezier(0.15, 0.9, 0.2, 1)" : "none",
              }}
            >
              {PRIZES.map((prize, index) => {
                const angle = (360 / PRIZES.length) * index;
                return (
                  <div
                    key={prize.id}
                    className="wheel-slice"
                    style={{
                      transform: `rotate(${angle}deg)`,
                      backgroundColor: prize.color,
                    }}
                  >
                    <span>{prize.label}</span>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              className="button button-spin-center"
              onClick={handleSpin}
              disabled={isSpinning}
            >
              {isSpinning ? "Girando..." : "GIRAR!"}
            </button>
          </div>
        ) : (
          <div className="won-prize-box animate-fade-in">
            <div className="won-icon">
              <Trophy size={36} />
            </div>
            <h3>Parabéns! Você ganhou:</h3>
            <strong>{wonPrize.label}</strong>
            <p>{wonPrize.description}</p>

            <div className="coupon-code-badge">
              <span>CÓDIGO:</span>
              <strong>{wonPrize.code}</strong>
              <button type="button" onClick={handleCopyCode} title="Copiar código">
                <Copy size={16} />
                {isCopied ? "Copiado!" : "Copiar"}
              </button>
            </div>

            <button type="button" className="button button-card-primary" onClick={handleClaimOnWhatsapp}>
              Resgatar no WhatsApp <Gift size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
