"use client";

import { useState } from "react";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="header-in">
        <a className="logo" href="#top" aria-label="Улитка — наверх" onClick={close}>
          <Logo />
          <b>УЛИТКА</b>
        </a>
        <nav className={open ? "nav open" : "nav"} id="nav">
          <a href="#menu" onClick={close}>Меню</a>
          <a href="#events" onClick={close}>Мероприятия</a>
          <a href="#gallery" onClick={close}>Атмосфера</a>
          <a href="#contacts" onClick={close}>Контакты</a>
          <a className="btn" href="#booking" onClick={close}>Забронировать</a>
        </nav>
        <button
          className={open ? "burger open" : "burger"}
          aria-label="Меню"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
