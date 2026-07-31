"use client";

import { Check, Heart, MessageCircle, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { Product } from "@/data/products";

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (product: Product) => void;
}

export default function ProductModal({
  product,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite,
}: ProductModalProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!isOpen || !product) return null;

  const currentImage = selectedImage || product.image;
  const whatsappUrl = `https://wa.me/557996328952?text=${encodeURIComponent(
    `Olá! Vi o produto no site e gostaria de encomendar: *${product.title}* (${product.price}).`
  )}`;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" type="button" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="modal-body-grid">
          <div className="modal-gallery">
            <div className="modal-main-image-container">
              <img src={currentImage} alt={product.title} className="modal-main-image" />
              {product.isReadyDelivery && (
                <span className="badge ready-tag modal-badge">
                  <Sparkles size={12} /> Pronta Entrega
                </span>
              )}
            </div>

            {product.gallery && product.gallery.length > 1 && (
              <div className="modal-thumbnails">
                {product.gallery.map((imgUrl, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`thumb-btn ${currentImage === imgUrl ? "active" : ""}`}
                    onClick={() => setSelectedImage(imgUrl)}
                  >
                    <img src={imgUrl} alt={`${product.title} foto ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="modal-details">
            <span className="kicker">{product.category}</span>
            <h2>{product.title}</h2>
            <div className="modal-price-tag">{product.price}</div>
            <p className="modal-description">{product.description}</p>

            {product.itemsIncluded && product.itemsIncluded.length > 0 && (
              <div className="items-included-section">
                <h4>Itens inclusos neste presente:</h4>
                <ul className="items-list">
                  {product.itemsIncluded.map((item, idx) => (
                    <li key={idx}>
                      <Check size={16} className="check-icon" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="tags-cloud">
              {product.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  #{tag}
                </span>
              ))}
            </div>

            <div className="modal-actions-row">
              <button
                type="button"
                className={`favorite-action-btn ${isFavorite ? "active" : ""}`}
                onClick={() => onToggleFavorite(product)}
              >
                <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
                {isFavorite ? "Salvo nos Favoritos" : "Salvar nos Favoritos"}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-primary modal-whatsapp-btn"
              >
                <MessageCircle size={19} />
                Pedir no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
