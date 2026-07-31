"use client";

import { useMemo, useState } from "react";
import { Search, Sparkles, SlidersHorizontal } from "lucide-react";
import { Product, products } from "@/data/products";
import CategoryCarousel from "./CategoryCarousel";
import ProductCard from "./ProductCard";

interface ProductCatalogProps {
  favorites: string[];
  onToggleFavorite: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductCatalog({
  favorites,
  onToggleFavorite,
  onQuickView,
}: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState("todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyReadyDelivery, setOnlyReadyDelivery] = useState(false);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesCategory =
          selectedCategory === "todos" || p.categoryId === selectedCategory;
        const matchesSearch =
          searchQuery.trim() === "" ||
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesReady = !onlyReadyDelivery || p.isReadyDelivery;

        return matchesCategory && matchesSearch && matchesReady;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.priceNum - b.priceNum;
        if (sortBy === "price-desc") return b.priceNum - a.priceNum;
        return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      });
  }, [selectedCategory, searchQuery, onlyReadyDelivery, sortBy]);

  return (
    <section className="section catalog-section" id="presentes">
      <div className="section-heading">
        <div>
          <span className="kicker">Catálogo Exclusivo</span>
          <h2>Encontre o presente perfeito</h2>
        </div>
        <p>
          Escolha uma inspiração ou filtre por categoria para solicitar disponibilidade imediata.
        </p>
      </div>

      {/* Categorias estilo histórias / círculos */}
      <CategoryCarousel
        activeCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Pílulas de Filtro Rápido por Destinatário */}
      <div className="target-recipient-pills">
        <button
          type="button"
          className={`recipient-pill ${selectedCategory === "todos" ? "active" : ""}`}
          onClick={() => setSelectedCategory("todos")}
        >
          ✨ Todos os Presentes
        </button>
        <button
          type="button"
          className={`recipient-pill ${selectedCategory === "namorados" ? "active" : ""}`}
          onClick={() => setSelectedCategory("namorados")}
        >
          💖 Para o Meu Amor
        </button>
        <button
          type="button"
          className={`recipient-pill ${selectedCategory === "aniversario" ? "active" : ""}`}
          onClick={() => setSelectedCategory("aniversario")}
        >
          🎂 Aniversário
        </button>
        <button
          type="button"
          className={`recipient-pill ${selectedCategory === "flores" ? "active" : ""}`}
          onClick={() => setSelectedCategory("flores")}
        >
          🌹 Buquês & Flores
        </button>
        <button
          type="button"
          className={`recipient-pill ${selectedCategory === "canecas" ? "active" : ""}`}
          onClick={() => setSelectedCategory("canecas")}
        >
          ☕ Canecas & Mimos
        </button>
      </div>

      {/* Barra de Busca & Filtros */}
      <div className="catalog-filters-bar">
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Buscar por flores, cestas, ursos, canecas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearchQuery("")}
            >
              ×
            </button>
          )}
        </div>

        <div className="filter-options-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={onlyReadyDelivery}
              onChange={(e) => setOnlyReadyDelivery(e.target.checked)}
            />
            <Sparkles size={14} /> Pronta Entrega
          </label>

          <div className="sort-select-wrapper">
            <SlidersHorizontal size={15} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="sort-select"
            >
              <option value="featured">Mais Populares</option>
              <option value="price-asc">Menor Preço</option>
              <option value="price-desc">Maior Preço</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Produtos em Grid */}
      {filteredProducts.length > 0 ? (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      ) : (
        <div className="empty-catalog">
          <span>🔍</span>
          <h3>Nenhum presente encontrado</h3>
          <p>Tente alterar o termo de busca ou selecione outra categoria.</p>
          <button
            type="button"
            className="button button-outline"
            onClick={() => {
              setSelectedCategory("todos");
              setSearchQuery("");
              setOnlyReadyDelivery(false);
            }}
          >
            Limpar Filtros
          </button>
        </div>
      )}
    </section>
  );
}
