"use client";

import { useRef, useState } from "react";
import { ArrowRight, Eye, Heart, MessageCircle, Sparkles } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onQuickView,
}: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState("");
  const [isHeartPopping, setIsHeartPopping] = useState(false);

  const whatsappProductUrl = `https://wa.me/557996328952?text=${encodeURIComponent(
    `Olá! Gostaria de encomendar / consultar informações sobre o produto: *${product.title}* (${product.price}).`
  )}`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6; // max 6deg tilt
    const rotateY = ((x - centerX) / centerX) * 6;

    setTransformStyle(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`
    );
  };

  const handleMouseLeave = () => {
    setTransformStyle("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
  };

  const handleFavoriteClick = () => {
    setIsHeartPopping(true);
    onToggleFavorite(product);
    setTimeout(() => setIsHeartPopping(false), 600);
  };

  return (
    <article
      ref={cardRef}
      className="product-card grid-card tilt-card-3d"
      style={{ transform: transformStyle }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="product-media-container">
        <img
          src={product.image}
          alt={product.title}
          className="product-card-image"
          loading="lazy"
        />
        <div className="product-badges">
          <span className="badge category-tag">{product.category}</span>
          {product.isReadyDelivery && (
            <span className="badge ready-tag">
              <Sparkles size={12} /> Pronta Entrega
            </span>
          )}
        </div>

        <button
          className={`favorite-btn ${isFavorite ? "active" : ""} ${isHeartPopping ? "heart-burst-anim" : ""}`}
          type="button"
          aria-label={isFavorite ? "Remover dos salvos" : "Salvar presente"}
          onClick={handleFavoriteClick}
        >
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>

        <button
          type="button"
          className="quick-view-overlay-btn"
          onClick={() => onQuickView(product)}
        >
          <Eye size={16} /> Visualizar Detalhes
        </button>
      </div>

      <div className="product-info">
        <div className="product-header">
          <h3>{product.title}</h3>
          <span className="product-price">{product.price}</span>
        </div>
        <p className="product-desc">{product.description}</p>

        {product.itemsIncluded && product.itemsIncluded.length > 0 && (
          <small className="items-summary">
            Includes {product.itemsIncluded.length} itens (ver lista completa)
          </small>
        )}

        <div className="card-actions">
          <button
            type="button"
            className="button button-card-secondary"
            onClick={() => onQuickView(product)}
          >
            Ver detalhes
          </button>
          <a
            href={whatsappProductUrl}
            target="_blank"
            rel="noreferrer"
            className="button button-card-primary"
          >
            Pedir <MessageCircle size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}

