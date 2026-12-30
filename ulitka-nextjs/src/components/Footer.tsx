import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer" id="contacts">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="logo">
              <Logo />
              <b>УЛИТКА</b>
            </div>
            <p>
              Ресторан «Улитка» — Пермь. Демо-версия сайта для предпросмотра;
              контакты, адрес и ссылки появятся после согласования.
            </p>
          </div>
          <div>
            <h4>Контакты</h4>
            <ul>
              <li>Адрес: г. Пермь, [адрес]</li>
              <li>Телефон: +7 (000) 000-00-00</li>
              <li>Почта: [e-mail]</li>
              <li>Часы работы: [00:00 — 00:00]</li>
            </ul>
          </div>
          <div>
            <h4>Разделы</h4>
            <ul>
              <li><a href="#menu">Меню</a></li>
              <li><a href="#events">Мероприятия</a></li>
              <li><a href="#gallery">Атмосфера</a></li>
              <li><a href="#booking">Бронирование</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-line">
          <span>© 2026 Улитка · демо-версия для предпросмотра</span>
          <span>Соцсети: [VK · Telegram] — на согласовании</span>
        </div>
      </div>
    </footer>
  );
}
