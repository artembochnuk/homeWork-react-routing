import { Link } from "react-router";

function Home() {
  return (
    <main className="page page--home">
      <section className="hero container">
        <div className="hero__content">
          <span className="eyebrow"><span className="status-dot"></span> Твій старт у світі технологій</span>
          <h1>Твоє майбутнє<br />починається <span>з IT.</span></h1>
          <p>IT Academy — сучасна школа програмування, дизайну та цифрових технологій. Отримуй практичні знання, створюй власні проєкти та впевнено розпочинай кар'єру.</p>
          <div className="hero__actions">
            <Link to="/courses" className="button button--primary">Переглянути курси <span aria-hidden="true">→</span></Link>
            <Link to="/about" className="button button--outline">Більше про нас</Link>
          </div>
          <div className="hero__features">
            <span>✓ Навчання з нуля</span><span>✓ Практичні заняття</span>
          </div>
        </div>
        <div className="hero__visual">
          <img src="/images/hero.svg" alt="Ілюстрація ноутбука з редактором програмного коду" />
        </div>
      </section>
      <section className="home-strip container" aria-label="Особливості навчання">
        <div>
          <strong>01.</strong>
          <span>Обери свій напрям</span>
          <p>Знайди курс за своїми інтересами.</p>
        </div>
        <div>
          <strong>02.</strong>
          <span>Вчися на практиці</span>
          <p>Працюй над реальними завданнями.</p>
        </div>
        <div>
          <strong>03.</strong>
          <span>Створи портфоліо</span>
          <p>Підготуй власні проєкти для старту.</p>
        </div>
      </section>
    </main>
  );
}

export default Home;
