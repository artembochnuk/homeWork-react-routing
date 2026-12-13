function About() {
  return (
    <main className="page container">
      <div className="page-heading">
        <span className="eyebrow">Хто ми</span>
        <h1>Про IT Academy</h1>
        <p>Освіта, яка допомагає впевнено рухатися до нової професії.</p>
      </div>
      <section className="about-panel">
        <div>
          <span className="eyebrow eyebrow--light">Наша місія</span>
          <h2>Зробити IT-освіту доступною.</h2>
          <p>Ми створили академію для тих, хто хоче опанувати сучасні технології незалежно від попереднього досвіду. Поєднуємо теорію, практику та підтримку менторів, щоб кожен студент міг розвиватися у власному темпі.</p>
        </div>
        <div className="about-panel__graphic" aria-hidden="true">&lt;/&gt;</div>
      </section>
      <section className="benefits">
        <h2 className="section-title">Чому обирають нас?</h2>
        <div className="cards-grid">
          <article className="info-card">
            <span className="info-card__icon tone--blue">01</span>
            <h3>Практичний підхід</h3>
            <p>Закріплюємо теорію завданнями та власними проєктами.</p>
          </article>
          <article className="info-card">
            <span className="info-card__icon tone--green">02</span>
            <h3>Підтримка менторів</h3>
            <p>Отримуй зворотний зв'язок та допомогу під час навчання.</p>
          </article>
          <article className="info-card">
            <span className="info-card__icon tone--purple">03</span>
            <h3>Актуальні програми</h3>
            <p>Вивчай технології, потрібні для старту в IT.</p></article>
        </div>
      </section>
    </main>
  );
}

export default About;
