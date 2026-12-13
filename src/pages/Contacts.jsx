import { Link } from 'react-router'

function Contacts() {
  return (
    <main className="page container">
      <div className="page-heading">
        <span className="eyebrow">Зв'язок з нами</span>
        <h1>Контакти</h1>
        <p>Маєш запитання щодо навчання? Будемо раді допомогти.</p>
      </div>
      <div className="contacts-grid">
        <section className="contact-panel">
          <h2>Контактна інформація</h2>
          <address className="contact-list">
            <div className="contact-item">
              <span className="info-card__icon tone--blue" aria-hidden="true">⌖</span>
                <div>
                  <h3>Адреса</h3>
                  <p>м. Дніпро, вул. Навчальна, 10 (умовна)</p>
               </div>
            </div>
            <div className="contact-item">
              <span className="info-card__icon tone--green" aria-hidden="true">☎</span>
                <div>
                  <h3>Телефон</h3>
                  <p>+380 (00) 000-00-00</p>
                </div>
            </div>
            <div className="contact-item">
              <span className="info-card__icon tone--purple" aria-hidden="true">@</span>
              <div>
                <h3>Електронна пошта</h3>
                <a href="mailto:info@itacademy.example">info@itacademy.example</a>
              </div>
            </div>
          </address>
        </section>
        <section className="contact-aside">
          <span className="eyebrow eyebrow--light">Ми на зв'язку</span>
          <h2>Готовий зробити перший крок?</h2>
          <p>Обирай свій напрям навчання та знайомся з нашими програмами.</p>
          <Link to="/courses" className="button button--white">До списку курсів <span aria-hidden="true">→</span></Link>
          <div className="contact-aside__hours"><strong>Графік роботи</strong><span>Пн–Пт: 09:00–18:00</span></div>
        </section>
      </div>
    </main>
  );
}

export default Contacts;
