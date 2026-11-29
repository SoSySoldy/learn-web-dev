export default function Header() {
  return (
    <header className="header">
      <a className="brand" href="#top">
        <span className="brand__mark">С</span>
        <span className="brand__words">
          <span className="brand__name">Север</span>
          <span className="brand__place">барбершоп на Невском</span>
        </span>
      </a>
      <nav className="nav" aria-label="Разделы сайта">
        <a className="nav__link" href="#services">Услуги</a>
        <a className="nav__link" href="#masters">Мастера</a>
        <a className="nav__link" href="#reviews">Отзывы</a>
        <a className="nav__link" href="#contacts">Контакты</a>
      </nav>
      <div className="header__side">
        <a className="header__phone" href="tel:+78125551907">+7 (812) 555-19-07</a>
        <a className="button button--primary" href="#booking">Записаться</a>
      </div>
    </header>
  );
}
