"use client";

import { useEffect, useState } from "react";
import { Gift, Heart, Menu, MessageCircle, Moon, ShoppingBag, Sun, X } from "lucide-react";

interface HeaderProps {
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenBasketBuilder: () => void;
  onOpenCardBuilder?: () => void;
}

export default function Header({
  favoritesCount,
  onOpenFavorites,
  onOpenBasketBuilder,
  onOpenCardBuilder,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [storeStatus, setStoreStatus] = useState("Consultando horário...");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const whatsappUrl =
    "https://wa.me/557996328952?text=Olá!%20Vim%20pelo%20site%20e%20quero%20montar%20um%20presente%20especial.";

  useEffect(() => {
    const saved = localStorage.getItem("te-quero-theme") as "light" | "dark" | null;
    if (saved) {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
      document.documentElement.setAttribute("data-theme", "dark");
    }

    const updateStatus = () => {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);
      const weekday = parts.find((part) => part.type === "weekday")?.value ?? "";
      const hour = Number(parts.find((part) => part.type === "hour")?.value ?? 0);
      const minute = Number(parts.find((part) => part.type === "minute")?.value ?? 0);
      const currentMinutes = hour * 60 + minute;
      const isWorkingDay = !weekday.startsWith("dom");
      const isOpen = isWorkingDay && currentMinutes >= 480 && currentMinutes < 1070;
      setStoreStatus(isOpen ? "Loja aberta agora" : "Loja fechada no momento");
    };

    updateStatus();
    const timer = window.setInterval(updateStatus, 60000);
    return () => window.clearInterval(timer);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("te-quero-theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  return (
    <>
      <div className="announcement">
        <span className={storeStatus.includes("aberta") ? "status-dot open" : "status-dot"} />
        <strong>{storeStatus}</strong>
        <span>•</span>
        <span>Segunda a sábado, 08h às 17h50</span>
        <span className="announcement-hide">• Atendimento em toda Aracaju</span>
      </div>

      <header className="header">
        <a className="brand" href="#inicio" aria-label="Te Quero Presentes">
          <span className="brand-mark">
            <Gift size={22} strokeWidth={2.4} />
          </span>
          <span>
            <strong>Te Quero</strong>
            <small>presentes</small>
          </span>
        </a>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#presentes" onClick={() => setMenuOpen(false)}>
            Catálogo
          </a>
          <a href="#monte-sua-cesta" onClick={() => setMenuOpen(false)}>
            Monte sua Cesta
          </a>
          {onOpenCardBuilder && (
            <button
              type="button"
              className="nav-card-builder-btn"
              onClick={() => {
                setMenuOpen(false);
                onOpenCardBuilder();
              }}
              style={{ background: "none", border: "none", font: "inherit", cursor: "pointer", color: "var(--pink-dark)", fontWeight: 600 }}
            >
              Criar Cartão 💌
            </button>
          )}
          <a href="#como-funciona" onClick={() => setMenuOpen(false)}>
            Como funciona
          </a>
          <a href="#frete" onClick={() => setMenuOpen(false)}>
            Entregas
          </a>
          <a href="#atendimento" onClick={() => setMenuOpen(false)}>
            Atendimento
          </a>
          <a
            className="nav-whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            Pedir no WhatsApp
          </a>
        </nav>

        <div className="header-actions">
          {/* Botão Alternador de Tema Claro / Escuro */}
          <button
            type="button"
            className="header-icon-button theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Alternar para Modo Escuro" : "Alternar para Modo Claro"}
            title={theme === "light" ? "Alternar para Modo Escuro 🌙" : "Alternar para Modo Claro ☀️"}
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <button
            type="button"
            className="header-icon-button"
            onClick={onOpenFavorites}
            aria-label="Ver salvos"
            title="Sua sacola de mimos salvos"
          >
            <Heart size={20} />
            {favoritesCount > 0 && <span className="header-badge">{favoritesCount}</span>}
          </button>

          <button
            type="button"
            className="header-icon-button primary-highlight"
            onClick={onOpenBasketBuilder}
            aria-label="Montar Cesta"
            title="Monte sua Cesta Personalizada"
          >
            <ShoppingBag size={20} />
            <span className="button-tooltip">Montar Cesta</span>
          </button>

          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
