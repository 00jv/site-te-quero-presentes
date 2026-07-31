"use client";

import { useMemo, useState } from "react";
import { Clock, MapPin, Search, Truck } from "lucide-react";
import { neighborhoods } from "@/data/neighborhoods";

export default function DeliveryEstimator() {
  const [selectedCity, setSelectedCity] = useState<"Aracaju" | "Barra dos Coqueiros">("Aracaju");
  const [searchFilter, setSearchFilter] = useState("");

  const filteredNeighborhoods = useMemo(() => {
    return neighborhoods.filter((n) => {
      const matchesCity = n.city === selectedCity;
      const matchesSearch =
        searchFilter.trim() === "" ||
        n.name.toLowerCase().includes(searchFilter.toLowerCase());
      return matchesCity && matchesSearch;
    });
  }, [selectedCity, searchFilter]);

  return (
    <section className="section delivery-section" id="frete">
      <div className="section-heading">
        <div>
          <span className="kicker">Entregas Rápidas</span>
          <h2>Consulte a entrega para seu bairro</h2>
        </div>
        <p>
          Realizamos entregas diárias em Aracaju e Barra dos Coqueiros com todo o cuidado para que seu presente chegue impecável.
        </p>
      </div>

      <div className="delivery-card-box">
        <div className="city-toggle-buttons">
          <button
            type="button"
            className={`city-btn ${selectedCity === "Aracaju" ? "active" : ""}`}
            onClick={() => setSelectedCity("Aracaju")}
          >
            Aracaju
          </button>
          <button
            type="button"
            className={`city-btn ${selectedCity === "Barra dos Coqueiros" ? "active" : ""}`}
            onClick={() => setSelectedCity("Barra dos Coqueiros")}
          >
            Barra dos Coqueiros
          </button>
        </div>

        <div className="delivery-search-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder={`Buscar bairro em ${selectedCity}...`}
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Dynamic Delivery Track Animation */}
        <div style={{ position: "relative", overflow: "hidden", height: "32px", margin: "14px 0 8px", display: "flex", alignItems: "center" }}>
          <div style={{ width: "100%", height: "2px", borderBottom: "2px dashed rgba(183, 19, 80, 0.25)" }} />
          <div className="truck-animating" style={{ position: "absolute", left: 0, color: "var(--pink-dark)", display: "flex", alignItems: "center", gap: "4px" }}>
            <Truck size={20} />
            <span style={{ fontSize: "10px", fontWeight: 800, textTransform: "uppercase", letterSpacing: ".1em" }}>Entrega Expressa</span>
          </div>
        </div>

        <div className="neighborhoods-list-grid">
          {filteredNeighborhoods.length > 0 ? (
            filteredNeighborhoods.map((item) => (
              <div key={item.name} className="neighborhood-item">
                <div className="item-name">
                  <MapPin size={16} />
                  <strong>{item.name}</strong>
                </div>
                <div className="item-details">
                  <span className="fee-badge">{item.fee}</span>
                  <span className="time-badge">
                    <Clock size={12} /> {item.timeEstimate}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="no-neighborhood-found">
              <span>📍</span>
              <p>Não encontrou seu bairro? Não se preocupe! Entregamos em toda a região metropolitana.</p>
              <a
                href="https://wa.me/557996328952?text=Olá!%20Gostaria%20de%20consultar%20a%20taxa%20e%20prazo%20de%20entrega%20para%20o%20meu%20bairro."
                target="_blank"
                rel="noreferrer"
                className="button button-outline"
              >
                Consultar via WhatsApp
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
