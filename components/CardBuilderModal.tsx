"use client";

import { useState } from "react";
import { Camera, Heart, Music, Send, Sparkles, Type, X } from "lucide-react";

interface CardBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FONTS = [
  { id: "handwritten", name: "Manuscrita Chic", fontFamily: "cursive" },
  { id: "romantic", name: "Romântica Clássica", fontFamily: "serif" },
  { id: "modern", name: "Moderna Minimalista", fontFamily: "sans-serif" },
];

const THEMES = [
  { id: "romantic", name: "Amor & Paixão", bg: "linear-gradient(135deg, #fff0f5 0%, #ffd1dc 100%)", border: "#f48fb1" },
  { id: "flowers", name: "Jardim Encantado", bg: "linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)", border: "#ce93d8" },
  { id: "festive", name: "Aniversário & Festa", bg: "linear-gradient(135deg, #fffde7 0%, #fff9c4 100%)", border: "#fff59d" },
  { id: "gold", name: "Elegância Dourada", bg: "linear-gradient(135deg, #fff8e1 0%, #ffe082 100%)", border: "#ffd54f" },
];

export default function CardBuilderModal({ isOpen, onClose }: CardBuilderModalProps) {
  const [message, setMessage] = useState("Com todo o meu amor e carinho para você neste dia inesquecível! 💖");
  const [selectedFont, setSelectedFont] = useState(FONTS[0]);
  const [selectedTheme, setSelectedTheme] = useState(THEMES[0]);
  const [spotifyLink, setSpotifyLink] = useState("");
  const [polaroidCaption, setPolaroidCaption] = useState("");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  if (!isOpen) return null;

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setPhotoUrl(url);
    }
  };

  const handleSendToWhatsapp = () => {
    let cardSummary = `Olá! Gostaria de incluir um Cartão Personalizado Exclusivo no meu pedido:\n\n`;
    cardSummary += `✍️ *Mensagem:* "${message}"\n`;
    cardSummary += `🎨 *Tema do Cartão:* ${selectedTheme.name}\n`;
    cardSummary += `🔤 *Estilo de Fonte:* ${selectedFont.name}\n`;
    if (spotifyLink.trim()) {
      cardSummary += `🎵 *Música do Spotify:* ${spotifyLink}\n`;
    }
    if (polaroidCaption.trim()) {
      cardSummary += `📸 *Legenda da Foto Polaroid:* "${polaroidCaption}"\n`;
    }
    cardSummary += `\nPodem confirmar a inclusão do cartão?`;

    const url = `https://wa.me/557996328952?text=${encodeURIComponent(cardSummary)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card-builder-modal" onClick={(e) => e.stopPropagation()}>
        <div className="card-builder-header">
          <div>
            <span className="eyebrow-small">
              <Sparkles size={14} /> Personalização Afetiva
            </span>
            <h2>Gerador de Cartão de Mensagem</h2>
            <p>Crie um cartão único impresso com selo de cera, foto polaroid e música do casal!</p>
          </div>
          <button className="modal-close-btn" type="button" onClick={onClose} aria-label="Fechar gerador de cartão">
            <X size={20} />
          </button>
        </div>

        <div className="card-builder-grid">
          {/* Formulário de Configuração */}
          <div className="card-form">
            <div className="form-group">
              <label htmlFor="card-text">
                <Heart size={16} /> Sua Mensagem do Coração
              </label>
              <textarea
                id="card-text"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escreva a mensagem que vai dentro do cartão..."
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
              <label>🎨 Tema Visual do Papel</label>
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
                <Music size={16} /> Música ou Playlist no Spotify (QR Code)
              </label>
              <input
                id="spotify-url"
                type="text"
                value={spotifyLink}
                onChange={(e) => setSpotifyLink(e.target.value)}
                placeholder="Ex: https://open.spotify.com/track/... ou Nome da Música"
              />
            </div>

            <div className="form-group">
              <label htmlFor="photo-upload">
                <Camera size={16} /> Anexar Foto para Polaroid Impressa
              </label>
              <input id="photo-upload" type="file" accept="image/*" onChange={handlePhotoChange} />
              {photoUrl && (
                <input
                  type="text"
                  placeholder="Legenda para a foto polaroid (ex: Nossa Viagem 2025 💕)..."
                  value={polaroidCaption}
                  onChange={(e) => setPolaroidCaption(e.target.value)}
                  className="mt-2"
                />
              )}
            </div>
          </div>

          {/* Prévia Realista do Cartão */}
          <div className="card-preview-container">
            <span className="preview-label">Prévia do Cartão Impresso</span>
            <div
              className="card-paper-preview"
              style={{
                background: selectedTheme.bg,
                borderColor: selectedTheme.border,
                fontFamily: selectedFont.fontFamily,
              }}
            >
              <div className="wax-seal-badge">💌</div>
              <p className="card-message-text">"{message}"</p>

              {spotifyLink && (
                <div className="spotify-qr-preview">
                  <Music size={16} />
                  <div>
                    <strong>Tocar Música no Spotify</strong>
                    <span>QR Code Impresso no verso</span>
                  </div>
                </div>
              )}

              {photoUrl && (
                <div className="polaroid-frame-preview">
                  <img src={photoUrl} alt="Foto Polaroid" />
                  <span>{polaroidCaption || "Momento Inesquecível ❤️"}</span>
                </div>
              )}
            </div>

            <button type="button" className="button button-card-primary full-width mt-4" onClick={handleSendToWhatsapp}>
              Confirmar Cartão no Pedido <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
