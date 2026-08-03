"use client";

import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";
import { Product } from "@/data/products";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import ProductCatalog from "@/components/ProductCatalog";
import ProductModal from "@/components/ProductModal";
import BasketBuilder from "@/components/BasketBuilder";
import FavoritesDrawer from "@/components/FavoritesDrawer";
import DeliveryEstimator from "@/components/DeliveryEstimator";
import GiftFinder from "@/components/GiftFinder";
import UrgentBanner from "@/components/UrgentBanner";
import StepsSection from "@/components/StepsSection";
import SocialProof from "@/components/SocialProof";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SpinWheelModal from "@/components/SpinWheelModal";
import CardBuilderModal from "@/components/CardBuilderModal";
import InitialLoader from "@/components/InitialLoader";

export default function Home() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isFavoritesDrawerOpen, setIsFavoritesDrawerOpen] = useState(false);
  const [isBasketBuilderOpen, setIsBasketBuilderOpen] = useState(false);
  const [isSpinWheelOpen, setIsSpinWheelOpen] = useState(false);
  const [isCardBuilderOpen, setIsCardBuilderOpen] = useState(false);

  // Carregar favoritos salvos no localStorage
  useEffect(() => {
    const savedFavs = localStorage.getItem("te-quero-favoritos");
    if (savedFavs) {
      try {
        setFavorites(JSON.parse(savedFavs));
      } catch {
        localStorage.removeItem("te-quero-favoritos");
      }
    }
  }, []);

  function toggleFavorite(product: Product) {
    setFavorites((current) => {
      const updated = current.includes(product.id)
        ? current.filter((id) => id !== product.id)
        : [...current, product.id];
      localStorage.setItem("te-quero-favoritos", JSON.stringify(updated));
      return updated;
    });
  }

  return (
    <>
      <InitialLoader />
      <main>
      {/* Header com Navegação e Ícones de Ação */}
      <Header
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesDrawerOpen(true)}
        onOpenBasketBuilder={() => setIsBasketBuilderOpen(true)}
        onOpenCardBuilder={() => setIsCardBuilderOpen(true)}
      />

      {/* Hero Principal */}
      <Hero onOpenBasketBuilder={() => setIsBasketBuilderOpen(true)} />

      {/* Diferenciais da Loja */}
      <Benefits />

      {/* Catálogo Interativo com Busca e Filtros */}
      <ProductCatalog
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        onQuickView={(product) => setQuickViewProduct(product)}
      />

      {/* Faixa para Pedidos Urgentes */}
      <UrgentBanner />

      {/* Assistente Quiz - Qual Presente Combina */}
      <GiftFinder />

      {/* Passos de Como Funciona */}
      <StepsSection />

      {/* Calculadora de Entregas por Bairro */}
      <DeliveryEstimator />

      {/* Prova Social & Depoimentos */}
      <SocialProof />

      {/* Perguntas Frequentes */}
      <FaqSection />

      {/* Seção de Contato & Informações da Loja */}
      <ContactSection />

      {/* Rodapé e Botão Flutuante */}
      <Footer />

      {/* Botão Flutuante da Roleta da Sorte */}
      <button
        type="button"
        className="floating-spin-btn"
        onClick={() => setIsSpinWheelOpen(true)}
        aria-label="Abrir roleta de cupons"
      >
        <Trophy size={18} />
        <span>Gire a Roleta 🎁</span>
      </button>

      {/* Modal de Detalhes do Produto (Quick View) */}
      <ProductModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        isFavorite={quickViewProduct ? favorites.includes(quickViewProduct.id) : false}
        onToggleFavorite={toggleFavorite}
      />

      {/* Modal do Montador Interativo de Cesta */}
      <BasketBuilder
        isOpen={isBasketBuilderOpen}
        onClose={() => setIsBasketBuilderOpen(false)}
      />

      {/* Drawer de Favoritos e Sacola Salva */}
      <FavoritesDrawer
        isOpen={isFavoritesDrawerOpen}
        onClose={() => setIsFavoritesDrawerOpen(false)}
        favorites={favorites}
        onRemoveFavorite={toggleFavorite}
      />

      {/* Modal da Roleta Mágica de Cupons */}
      <SpinWheelModal
        isOpen={isSpinWheelOpen}
        onClose={() => setIsSpinWheelOpen(false)}
      />

      {/* Modal do Construtor de Cartão de Mensagem */}
      <CardBuilderModal
        isOpen={isCardBuilderOpen}
        onClose={() => setIsCardBuilderOpen(false)}
      />
      </main>
    </>
  );
}
