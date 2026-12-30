import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <svg className="hero-bg" viewBox="0 0 220 220" fill="none" aria-hidden="true">
        <g className="slow" stroke="#C99A5B" strokeWidth="1.2" strokeLinecap="round" opacity=".8">
          <path d="M110,110 a9,9 0 0 1 -18,0 a18,18 0 0 1 36,0 a27,27 0 0 1 -54,0 a36,36 0 0 1 72,0 a45,45 0 0 1 -90,0 a54,54 0 0 1 108,0" />
        </g>
      </svg>
      <div className="container">
        <Reveal className="chip">
          <i className="dot" />
          Ресторан · Пермь · демо-версия
        </Reveal>
        <Reveal as="h1">УЛИТКА</Reveal>
        <Reveal>
          <div className="hero-rule" />
        </Reveal>
        <Reveal as="p" className="hero-sub">
          Тёплая кухня, неспешный сервис и место, где хочется остаться. Здесь
          появится короткий слоган ресторана — пара строк о концепции и
          атмосфере.
        </Reveal>
        <Reveal>
          <div className="hero-cta">
            <a className="btn" href="#booking">Забронировать столик</a>
            <a className="btn ghost" href="#menu">Смотреть меню</a>
          </div>
        </Reveal>
        <Reveal>
          <div className="hero-meta">
            <span>
              <i />
              г. Пермь, адрес — на согласовании
            </span>
            <span>
              <i />
              Часы работы — на согласовании
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
