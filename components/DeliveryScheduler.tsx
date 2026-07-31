"use client";

import { useState } from "react";
import { Calendar, Clock, Sparkles } from "lucide-react";

interface DeliverySchedulerProps {
  onScheduleChange?: (date: string, timeSlot: string) => void;
}

const TIME_SLOTS = [
  { id: "morning", label: "Manhã", time: "08:00 - 12:00" },
  { id: "afternoon", label: "Tarde", time: "13:00 - 18:00" },
  { id: "evening", label: "Express / Noite", time: "18:00 - 21:00" },
];

export default function DeliveryScheduler({ onScheduleChange }: DeliverySchedulerProps) {
  const todayStr = new Date().toISOString().split("T")[0];
  const [selectedDateOption, setSelectedDateOption] = useState<"today" | "tomorrow" | "custom">("today");
  const [customDate, setCustomDate] = useState(todayStr);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);

  const handleDateOptionChange = (option: "today" | "tomorrow" | "custom") => {
    setSelectedDateOption(option);
    let targetDate = todayStr;
    if (option === "tomorrow") {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      targetDate = tomorrow.toISOString().split("T")[0];
    } else if (option === "custom") {
      targetDate = customDate;
    }
    if (onScheduleChange) onScheduleChange(targetDate, selectedSlot.time);
  };

  const handleSlotChange = (slot: typeof TIME_SLOTS[0]) => {
    setSelectedSlot(slot);
    let targetDate = todayStr;
    if (selectedDateOption === "tomorrow") {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      targetDate = tomorrow.toISOString().split("T")[0];
    } else if (selectedDateOption === "custom") {
      targetDate = customDate;
    }
    if (onScheduleChange) onScheduleChange(targetDate, slot.time);
  };

  return (
    <div className="delivery-scheduler-box">
      <div className="scheduler-header">
        <Calendar size={18} className="icon-pink" />
        <strong>Agendamento de Entrega Pontual</strong>
      </div>

      <div className="scheduler-options">
        <div className="date-pill-group">
          <button
            type="button"
            className={`date-pill ${selectedDateOption === "today" ? "active" : ""}`}
            onClick={() => handleDateOptionChange("today")}
          >
            ⚡ Hoje
          </button>
          <button
            type="button"
            className={`date-pill ${selectedDateOption === "tomorrow" ? "active" : ""}`}
            onClick={() => handleDateOptionChange("tomorrow")}
          >
            📅 Amanhã
          </button>
          <button
            type="button"
            className={`date-pill ${selectedDateOption === "custom" ? "active" : ""}`}
            onClick={() => handleDateOptionChange("custom")}
          >
            🗓️ Escolher Data
          </button>
        </div>

        {selectedDateOption === "custom" && (
          <input
            type="date"
            min={todayStr}
            value={customDate}
            onChange={(e) => {
              setCustomDate(e.target.value);
              if (onScheduleChange) onScheduleChange(e.target.value, selectedSlot.time);
            }}
            className="custom-date-input"
          />
        )}

        <div className="time-slots-grid">
          {TIME_SLOTS.map((slot) => (
            <button
              key={slot.id}
              type="button"
              className={`slot-card ${selectedSlot.id === slot.id ? "active" : ""}`}
              onClick={() => handleSlotChange(slot)}
            >
              <Clock size={14} />
              <div>
                <strong>{slot.label}</strong>
                <span>{slot.time}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
