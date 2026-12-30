"use client";

import { useState } from "react";
import { bookingPoints, guestOptions, zoneOptions } from "@/data/content";
import Reveal from "./Reveal";

export default function Booking() {
  const [sent, setSent] = useState(false);

  return (
    <section id="booking">
      <div className="container res-grid">
        <div>
          <div className="sec-head">
            <Reveal className="kicker">Бронирование</Reveal>
            <Reveal as="h2">Забронируйте столик</Reveal>
            <Reveal as="p">
              Форма отправки заявки на бронь. После запуска заявки будут
              приходить на почту и телефон ресторана — на согласовании.
            </Reveal>
          </div>
          <ul className="res-list">
            {bookingPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Reveal>
            <div className="res-phone">+7 (000) 000-00-00</div>
          </Reveal>
        </div>
        <Reveal className="form-card">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            noValidate
          >
            <div className="form-grid">
              <div className="fld">
                <label htmlFor="f-name">Имя</label>
                <input id="f-name" type="text" placeholder="Как к вам обращаться" required />
              </div>
              <div className="fld">
                <label htmlFor="f-phone">Телефон</label>
                <input id="f-phone" type="tel" placeholder="+7 ___ ___-__-__" required />
              </div>
              <div className="fld">
                <label htmlFor="f-date">Дата</label>
                <input id="f-date" type="date" required />
              </div>
              <div className="fld">
                <label htmlFor="f-time">Время</label>
                <input id="f-time" type="time" required />
              </div>
              <div className="fld">
                <label htmlFor="f-guests">Гостей</label>
                <select id="f-guests">
                  {guestOptions.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div className="fld">
                <label htmlFor="f-zone">Зона</label>
                <select id="f-zone">
                  {zoneOptions.map((z) => (
                    <option key={z} value={z}>{z}</option>
                  ))}
                </select>
              </div>
              <div className="fld wide">
                <label htmlFor="f-comment">Комментарий</label>
                <textarea
                  id="f-comment"
                  placeholder="Пожелания: детское кресло, стол у окна, событие"
                />
              </div>
              <div className="fld wide" style={{ alignItems: "center" }}>
                <button className="btn" type="submit" style={{ width: "100%" }}>
                  Отправить заявку
                </button>
              </div>
            </div>
            {sent && (
              <div className="form-ok">
                Заявка отправлена — в демо-версии данные не передаются; после
                запуска заявка придёт ресторану.
              </div>
            )}
            <div className="demo-badge">Демо-версия · для предпросмотра оформления</div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
