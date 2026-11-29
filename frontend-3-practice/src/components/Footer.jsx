export default function Footer() {
  return (
    <footer className="footer" id="contacts">
      <div className="footer__columns">
        <div className="footer__brand">
          <p className="footer__name">Север</p>
          <p className="footer__text">
            Мужские стрижки и бороды
            <br />
            без звонка и без ожидания у двери.
          </p>
        </div>
        <nav className="footer__nav" aria-label="Навигация">
          <p className="footer__label">Навигация</p>
          <a className="footer__link" id="services" href="#services">Услуги</a>
          <a className="footer__link" id="masters" href="#masters">Мастера</a>
          <a className="footer__link" id="reviews" href="#reviews">Отзывы</a>
          <a className="footer__link" href="#booking">Запись</a>
        </nav>
        <div className="footer__info">
          <p className="footer__label">Контакты</p>
          <p className="footer__text footer__text--bright">Невский проспект, 48</p>
          <p className="footer__text">метро «Маяковская», 4 минуты</p>
          <p className="footer__text">Ежедневно 10:00–22:00</p>
          <p className="footer__text footer__text--bright">+7 (812) 555-19-07</p>
        </div>
      </div>
      <p className="footer__copy">
        © 2026 Барбершоп «Север». Запись подтверждается сразу после кнопки на сайте.
      </p>
    </footer>
  );
}
