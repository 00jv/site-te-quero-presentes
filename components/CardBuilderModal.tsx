"use client";

import { useState } from "react";
import { Camera, Check, Heart, Music, Send, Sparkles, Type, X } from "lucide-react";

interface CardBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FONTS = [
  {
    id: "handwritten",
    name: "Manuscrita Chic",
    fontFamily: "var(--font-handwriting), 'Dancing Script', cursive",
    fontSize: "1.5rem",
    lineHeight: "1.5",
  },
  {
    id: "romantic",
    name: "Romântica Clássica",
    fontFamily: "var(--font-display), 'Playfair Display', serif",
    fontSize: "1.25rem",
    lineHeight: "1.6",
    fontStyle: "italic",
  },
  {
    id: "modern",
    name: "Moderna Minimalista",
    fontFamily: "var(--font-sans), sans-serif",
    fontSize: "1.05rem",
    lineHeight: "1.6",
  },
];

const THEMES = [
  {
    id: "romantic",
    name: "Amor & Paixão",
    bg: "linear-gradient(135deg, #fff0f5 0%, #ffd1dc 100%)",
    border: "2px solid #f48fb1",
    textColor: "#4a1228",
    sealBg: "#b71350",
    sealText: "💖",
    badgeLabel: "Edição Romântica",
  },
  {
    id: "flowers",
    name: "Jardim Encantado",
    bg: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
    border: "2px solid #86efac",
    textColor: "#14532d",
    sealBg: "#166534",
    sealText: "🌸",
    badgeLabel: "Coleção Botânica",
  },
  {
    id: "festive",
    name: "Aniversário & Festa",
    bg: "linear-gradient(135deg, #fefce8 0%, #fef08a 100%)",
    border: "2px solid #fde047",
    textColor: "#713f12",
    sealBg: "#ca8a04",
    sealText: "🎂",
    badgeLabel: "Festas & Mimos",
  },
  {
    id: "gold",
    name: "Elegância Dourada",
    bg: "linear-gradient(135deg, #1c1917 0%, #292524 100%)",
    border: "2px solid #eab308",
    textColor: "#fef08a",
    sealBg: "#ca8a04",
    sealText: "👑",
    badgeLabel: "Edição Luxo Dourado",
  },
];

const PRESETS = [
  "Com todo o meu amor e carinho para você neste dia inesquecível! 💖",
  "Você é a razão do meu sorriso todos os dias. Te amo infinitamente! 🌹",
  "Que seu dia seja tão doce e especial quanto você é para mim! 🎂✨",
  "Para a pessoa mais incrível do mundo, um mimo feito de coração. 🥰",
];

export default function CardBuilderModal({ isOpen, onClose }: CardBuilderModalProps) {
  const [message, setMessage] = useState(PRESETS[0]);
  const [selectedFont, setSelectedFont] = useState(FONTS[0]);
  const [selectedTheme, setSelectedTheme] = useState(THEMES[0]);
  const [spotifyLink, setSpotifyLink] = useState("");
  const [polaroidCaption, setPolaroidCaption] = useState("");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  if (!isOpen) return null;

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setPhotoUrl(url);
    }
  };

  const handleSendToWhatsapp = () => {
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);

    let cardSummary = `Olá! Gostaria de incluir este Cartão Impresso Exclusivo no meu pedido:\n\n`;
    cardSummary += `✍️ *Mensagem do Cartão:* "${message}"\n`;
    cardSummary += `🎨 *Tema do Papel:* ${selectedTheme.name}\n`;
    cardSummary += `🔤 *Tipografia:* ${selectedFont.name}\n`;
    if (spotifyLink.trim()) {
      cardSummary += `🎵 *Música do Spotify:* ${spotifyLink}\n`;
    }
    if (photoUrl) {
      cardSummary += `📸 *Foto Polaroid Anexa:* Sim (${polaroidCaption || "Sem legenda"})\n`;
    }
    cardSummary += `\nPodem confirmar a inclusão no meu presente?`;

    const url = `https://wa.me/557996328952?text=${encodeURIComponent(cardSummary)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card-builder-modal animate-scale-up" onClick={(e) => e.stopPropagation()}>
        <div className="card-builder-header">
          <div>
            <span className="eyebrow-small">
              <Sparkles size={14} /> Personalização Afetiva & Exclusiva
            </span>
            <h2>Gerador de Cartão de Mensagem</h2>
            <p>Crie um cartão único impresso em alta gramatura com selo de cera, foto polaroid e QR Code de música!</p>
          </div>
          <button className="modal-close-btn" type="button" onClick={onClose} aria-label="Fechar gerador de cartão">
            <X size={20} />
          </button>
        </div>

        <div className="card-builder-grid">
          {/* Formulário de Configuração */}
          <div className="card-form">
            <div className="form-group">
              <div className="flex-between">
                <label htmlFor="card-text">
                  <Heart size={16} /> Sua Mensagem do Coração
                </label>
                <span className="char-count">{message.length}/250</span>
              </div>

              {/* Frases Prontas (Quick Presets) */}
              <div className="presets-row mb-2">
                <span className="preset-label">Sugestões rápidas:</span>
                <div className="presets-chips">
                  {PRESETS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="preset-chip-btn"
                      onClick={() => setMessage(preset)}
                      title="Usar esta frase"
                    >
                      Opção {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                id="card-text"
                rows={4}
                maxLength={250}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escreva a mensagem que será impressa no cartão..."
              />
            </div>

            <div className="form-group">
              <label>
                <Type size={16} /> Estilo de Tipografia
              </label>
              <div className="options-pill-grid">
                {FONTS.map((font) => (
                  <button
                    key={font.id}
                    type="button"
                    className={`pill-btn ${selectedFont.id === font.id ? "active" : ""}`}
                    onClick={() => setSelectedFont(font)}
                  >
                    {font.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>🎨 Tema Visual do Papel Especial</label>
              <div className="options-pill-grid">
                {THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    className={`pill-btn ${selectedTheme.id === theme.id ? "active" : ""}`}
                    onClick={() => setSelectedTheme(theme)}
                  >
                    {theme.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="spotify-url">
                <Music size={16} /> Música ou Playlist do Casal no Spotify
              </label>
              <input
                id="spotify-url"
                type="text"
                value={spotifyLink}
                onChange={(e) => setSpotifyLink(e.target.value)}
                placeholder="Ex: https://open.spotify.com/track/... ou Nome da Música"
              />
              <small className="help-text">Imprimiremos o QR Code escaneável do Spotify no cartão!</small>
            </div>

            <div className="form-group">
              <label htmlFor="photo-upload">
                <Camera size={16} /> Anexar Foto para Polaroid Impressa
              </label>
              <input id="photo-upload" type="file" accept="image/*" onChange={handlePhotoChange} />
              {photoUrl && (
                <input
                  type="text"
                  placeholder="Legenda para a foto polaroid (ex: Nosso Aniversário 2025 💕)..."
                  value={polaroidCaption}
                  onChange={(e) => setPolaroidCaption(e.target.value)}
                  className="mt-2"
                />
              )}
            </div>
          </div>

          {/* Prévia Realista do Cartão Impresso */}
          <div className="card-preview-container">
            <div className="preview-header-bar">
              <span className="preview-label">✨ Prévia em Tempo Real</span>
              <span className="badge-theme-label">{selectedTheme.badgeLabel}</span>
            </div>

            <div
              className="card-paper-preview shadow-luxury"
              style={{
                background: selectedTheme.bg,
                border: selectedTheme.border,
                color: selectedTheme.textColor,
              }}
            >
              {/* Selo de Cera Autêntico */}
              <div
                className="wax-seal-badge"
                style={{ background: selectedTheme.sealBg }}
                title="Selo de Cera Impresso"
              >
                <span>{selectedTheme.sealText}</span>
              </div>

              {/* Mensagem Principal */}
              <p
                className="card-message-text"
                style={{
                  fontFamily: selectedFont.fontFamily,
                  fontSize: selectedFont.fontSize,
                  lineHeight: selectedFont.lineHeight,
                  fontStyle: selectedFont.fontStyle || "normal",
                  color: selectedTheme.textColor,
                }}
              >
                "{message || "Sua mensagem aparecerá aqui..."}"
              </p>

              {/* Spotify Player Waveform & QR Preview */}
              {spotifyLink.trim() && (
                <div className="spotify-qr-preview">
                  <div className="spotify-icon-box">
                    <Music size={18} />
                  </div>
                  <div className="spotify-info">
                    <strong>Tocar Música no Spotify</strong>
                    <span>{spotifyLink.includes("http") ? "QR Code Escaneável Impresso 🎵" : `"${spotifyLink}"`}</span>
                  </div>
                  <div className="spotify-wave-bars">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              )}

              {/* Moldura Polaroid com Foto */}
              {photoUrl && (
                <div className="polaroid-frame-preview">
                  <div className="polaroid-tape" />
                  <img src={photoUrl} alt="Foto Polaroid Anexa" />
                  <span className="polaroid-caption">{polaroidCaption || "Momento Inesquecível ❤️"}</span>
                </div>
              )}
            </div>

            <button
              type="button"
              className="button button-card-primary full-width mt-4 confirm-card-btn"
              onClick={handleSendToWhatsapp}
            >
              {isCopied ? (
                <>
                  <Check size={18} /> Cartão Confirmado!
                </>
              ) : (
                <>
                  Confirmar Cartão no Pedido <Send size={16} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
