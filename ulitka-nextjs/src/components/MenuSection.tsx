"use client";

import { useState } from "react";
import { menuCategories } from "@/data/menu";
import Reveal from "./Reveal";

export default function MenuSection() {
  // По умолчанию открыт раздел «Детское меню» — он заполнен по дизайн-макету.
  const [activeId, setActiveId] = useState(
    menuCategories.find((c) => c.id === "kids")?.id ?? menuCategories[0].id,
  );

  return (
    <section id="menu" className="alt">
      <div className="container">
        <div className="sec-head">
          <Reveal className="kicker">Меню</Reveal>
          <Reveal as="h2">Кухня и бар</Reveal>
          <Reveal as="p">
            Меню разбито на подгруппы — как в печатном макете ресторана. Раздел
            «Детское меню» заполнен для примера по вашему дизайн-макету;
            остальные подгруппы покажут оформление карточек.
          </Reveal>
        </div>

        <Reveal className="tabs">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={activeId === cat.id ? "tab active" : "tab"}
              onClick={() => setActiveId(cat.id)}
            >
              {cat.title}
            </button>
          ))}
        </Reveal>

        {menuCategories.map((cat) => (
          <div
            key={cat.id}
            id={cat.id}
            className={activeId === cat.id ? "menu-panel active" : "menu-panel"}
          >
            <div className="menu-title">
              {cat.title} <b>· {cat.note}</b>
            </div>
            <div className="dishes">
              {cat.dishes.map((dish, i) => (
                <Reveal key={`${cat.id}-${i}`} className="dish">
                  <div className="dish-name">
                    {dish.name}{" "}
                    {dish.weight && <span className="w">/ {dish.weight}</span>}
                  </div>
                  {dish.desc && <div className="dish-desc">{dish.desc}</div>}
                  <div className="dish-price">{dish.price}</div>
                </Reveal>
              ))}
            </div>
            {cat.noteBottom && <div className="menu-note">{cat.noteBottom}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
