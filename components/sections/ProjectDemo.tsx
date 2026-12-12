"use client";

import { useState } from "react";
import { Bell, Check, MapPin, Utensils } from "lucide-react";

export function RestaurantDemo({ tr }: { tr: boolean }) {
  const [choice, setChoice] = useState(0);
  const dishes = tr ? ["Pizza", "Kebap", "Tatlı"] : ["Pizza", "Kebab", "Dessert"];
  const places = ["Via Napoli", "Ocakbaşı", "Patisserie"];
  return (
    <div className="demo restaurant">
      <div className="demo-window">
        <div className="demo-top"><Utensils size={19} /> Gurme</div>
        <p>{tr ? "Bugün ne yesek?" : "What are you craving?"}</p>
        <div className="demo-options">
          {dishes.map((dish, index) => (
            <button key={dish} aria-pressed={choice === index} onClick={() => setChoice(index)}>{dish}</button>
          ))}
        </div>
        <div className="demo-result" aria-live="polite">
          <MapPin size={22} />
          <div>
            <small>{tr ? "Örnek öneri" : "Sample match"}</small>
            <strong>{places[choice]}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ReminderDemo({ tr }: { tr: boolean }) {
  const [day, setDay] = useState(18);
  const month = tr ? "Mayıs" : "May";
  return (
    <div className="demo reminder">
      <div className="demo-window">
        <div className="demo-top"><Check size={20} /> Todo Pay</div>
        <label htmlFor="demo-date">{tr ? "Örnek son ödeme tarihi" : "Sample due date"}</label>
        <strong>{day} {month}</strong>
        <input
          type="range" min={8} max={31} value={day} id="demo-date"
          aria-valuetext={`${day} ${month}`}
          onChange={(event) => setDay(Number(event.target.value))}
        />
        <div className="demo-dates" aria-live="polite">
          {[7, 3, 1].map((offset) => (
            <span key={offset}><Bell size={15} /> {day - offset} {month}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
