"use client";

import { ArrowRight, Heart, MessageCircle, Trash2, X } from "lucide-react";
import { Product, products } from "@/data/products";

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: string[];
  onRemoveFavorite: (product: Product) => void;
}

export default function FavoritesDrawer({
  isOpen,
  onClose,
  favorites,
  onRemoveFavorite,
}: FavoritesDrawerProps) {
  if (!isOpen) return null;

  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  function handleSendFavoritesToWhatsapp() {
    const titles = favoriteProducts.map((p) => `• ${p.title} (${p.price})`).join("\n");
    const message = `Olá! Salvei estes itens no site e gostaria de saber disponibilidade:\n\n${titles}`;
    const url = `https://wa.me/557996328952?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  }

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-content" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-title">
            <Heart size={20} className="heart-icon-active" fill="currentColor" />
            <h2>Sua Lista de Salvos ({favoriteProducts.length})</h2>
          </div>
          <button className="modal-close-btn" type="button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {favoriteProducts.length > 0 ? (
          <>
            <div className="drawer-body">
              {favoriteProducts.map((product) => (
                <div key={product.id} className="drawer-item-card">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="drawer-item-image"
                  />
                  <div className="drawer-item-info">
                    <h4>{product.title}</h4>
                    <span className="drawer-item-price">{product.price}</span>
                  </div>
                  <button
                    type="button"
                    className="drawer-remove-btn"
                    onClick={() => onRemoveFavorite(product)}
                    title="Remover"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="drawer-footer">
              <button
                type="button"
                className="button button-primary drawer-whatsapp-btn"
                onClick={handleSendFavoritesToWhatsapp}
              >
                <MessageCircle size={18} />
                Consultar Lista no WhatsApp
              </button>
            </div>
          </>
        ) : (
          <div className="drawer-empty">
            <span>♡</span>
            <h3>Sua lista está vazia</h3>
            <p>Clique no ícone de coração dos produtos do catálogo para salvar suas escolhas.</p>
          </div>
        )}
      </div>
    </div>
  );
}
