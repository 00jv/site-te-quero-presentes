"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { categories } from "@/data/categories";

interface CategoryCarouselProps {
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export default function CategoryCarousel({
  activeCategory,
  onSelectCategory,
}: CategoryCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(direction: number) {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: direction * 320, behavior: "smooth" });
    }
  }

  return (
    <div className="catalog-carousel-wrap">
      <button
        className="carousel-arrow arrow-left"
        type="button"
        aria-label="Ver categorias anteriores"
        onClick={() => scroll(-1)}
      >
        <ChevronLeft size={20} />
      </button>

      <div className="category-carousel" ref={scrollRef}>
        <button
          type="button"
          className={`round-category ${activeCategory === "todos" ? "active" : ""}`}
          onClick={() => onSelectCategory("todos")}
        >
          <span className="round-category-art category-all">
            <span>✨</span>
          </span>
          <strong>Ver Todos</strong>
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`round-category ${activeCategory === category.id ? "active" : ""}`}
            onClick={() => onSelectCategory(category.id)}
          >
            <span className={`round-category-art ${category.colorClass}`}>
              <span>{category.emoji}</span>
            </span>
            <strong>{category.title}</strong>
          </button>
        ))}
      </div>

      <button
        className="carousel-arrow arrow-right"
        type="button"
        aria-label="Ver próximas categorias"
        onClick={() => scroll(1)}
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
