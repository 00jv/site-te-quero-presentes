"use client";

import { ArrowRight, Coffee, Flower2, Gift, Heart, ShoppingBag, Sparkles, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import dynamic from "next/dynamic";
import type { CSSProperties } from "react";

const fallingProducts = [
  { icon: Coffee, color: "#b96a3d", x: "3%", size: 82, duration: 15, delay: -4, drift: "54px", rotate: "28deg", blur: 1.2, opacity: .42 },
  { icon: Flower2, color: "#e82f73", x: "13%", size: 58, duration: 12, delay: -9, drift: "-36px", rotate: "-22deg", blur: 2.2, opacity: .3 },
  { icon: Heart, color: "#d22662", x: "25%", size: 72, duration: 18, delay: -14, drift: "42px", rotate: "34deg", blur: .4, opacity: .31 },
  { icon: Gift, color: "#c88a28", x: "36%", size: 48, duration: 13, delay: -3, drift: "-28px", rotate: "-38deg", blur: 2.8, opacity: .24 },
  { icon: ShoppingBag, color: "#174f3d", x: "47%", size: 68, duration: 16, delay: -11, drift: "60px", rotate: "24deg", blur: 1.4, opacity: .34 },
  { icon: Star, color: "#d79a24", x: "57%", size: 52, duration: 11, delay: -7, drift: "-48px", rotate: "-32deg", blur: 2.4, opacity: .28 },
  { icon: Flower2, color: "#e82f73", x: "68%", size: 86, duration: 19, delay: -16, drift: "36px", rotate: "42deg", blur: .8, opacity: .38 },
  { icon: Coffee, color: "#9b5935", x: "78%", size: 46, duration: 12, delay: -5, drift: "-34px", rotate: "-26deg", blur: 2.8, opacity: .26 },
  { icon: Gift, color: "#c91f5e", x: "88%", size: 74, duration: 17, delay: -13, drift: "48px", rotate: "36deg", blur: 1.3, opacity: .36 },
  { icon: Heart, color: "#d22662", x: "96%", size: 54, duration: 14, delay: -8, drift: "-54px", rotate: "-40deg", blur: 2, opacity: .28 },
] satisfies Array<{ icon: LucideIcon; color: string; x: string; size: number; duration: number; delay: number; drift: string; rotate: string; blur: number; opacity: number }>;

type RainStyle = CSSProperties & Record<`--${string}`, string | number>;

// Dynamic import sem SSR para garantir renderização perfeita no Canvas WebGL
const Gift3DCanvas = dynamic(() => import("./Gift3DCanvas"), {
  ssr: false,
  loading: () => (
    <div className="gift-3d-loading">
      <Sparkles size={24} className="sparkle-spin" />
      <span>Carregando presente 3D...</span>
    </div>
  ),
});

interface HeroProps {
  onOpenBasketBuilder: () => void;
}

export default function Hero({ onOpenBasketBuilder }: HeroProps) {
  return (
    <section className="hero" id="inicio">
      <div className="hero-product-rain" aria-hidden="true">
        {fallingProducts.map((product, index) => {
          const ProductIcon = product.icon;
          return (
            <span
              className="falling-product"
              key={`rain-icon-${index}`}
              style={{
                "--rain-x": product.x,
                "--rain-size": `${product.size}px`,
                "--rain-duration": `${product.duration}s`,
                "--rain-delay": `${product.delay}s`,
                "--rain-drift": product.drift,
                "--rain-rotate": product.rotate,
                "--rain-blur": `${product.blur}px`,
                "--rain-opacity": product.opacity,
                "--rain-color": product.color,
              } as RainStyle}
            >
              <ProductIcon strokeWidth={1.55} />
              <i><Sparkles size={10} /></i>
            </span>
          );
        })}
      </div>
      <div className="hero-copy hero-enter">
        <div className="eyebrow">
          <Sparkles size={16} />
          Presentes que dizem o que o coração sente
        </div>
        <h1>
          Transforme carinho em uma{" "}
          <em className="enamel-painted-text">surpresa inesquecível.</em>
        </h1>
        <p>
          Cestas especiais de café da manhã, flores frescas, pelúcias e personalizados
          escolhidos para celebrar pessoas e momentos inesquecíveis em Aracaju e região.
        </p>

        <div className="hero-actions">
          <button
            type="button"
            className="button button-primary"
            onClick={onOpenBasketBuilder}
          >
            <Gift size={19} />
            Monte sua Cesta Personalizada
          </button>
          <a className="button button-outline" href="#presentes">
            Explorar Catálogo
            <ArrowRight size={19} />
          </a>
        </div>

        <div className="hero-trust">
          <div className="avatars-group" aria-hidden="true">
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80"
              alt="Cliente"
              className="trust-avatar"
            />
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
              alt="Cliente"
              className="trust-avatar"
            />
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
              alt="Cliente"
              className="trust-avatar"
            />
          </div>
          <div>
            <div className="stars" aria-label="Avaliação cinco estrelas">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={15} fill="currentColor" />
              ))}
            </div>
            <small>Mais de 4,8 mil seguidores acompanham nosso trabalho</small>
          </div>
        </div>
      </div>

      <div className="hero-visual-card art-enter">
        <div className="hero-media-wrapper hero-3d-wrapper">
          <Gift3DCanvas />
          <div className="hero-floating-badge badge-top">
            <Sparkles size={16} />
            <span>Feito com amor ♡</span>
          </div>
          <div className="hero-floating-badge badge-bottom">
            <span>🚀 Entregas diárias em Aracaju</span>
          </div>
        </div>
      </div>
    </section>
  );
}
