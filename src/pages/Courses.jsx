const courses = [
    {
      id: 1,
      icon: "FE",
      toneicon: "tone--blue",
      title: "Front-end Development",
      descr: "HTML, CSS, JavaScript та React. Створюй сучасні інтерактивні вебзастосунки.",
      duration: 6,
      price: 12000,
    },
    {
      id: 2,
      icon: "PY",
      toneicon: "tone--green",
      title: "Python Development",
      descr: "Вивчай Python, основи алгоритмів, роботу з даними та серверну розробку.",
      duration: 5,
      price: 10500,
    },
    {
      id: 3,
      icon: "UI",
      toneicon: "tone--purple",
      title: "UI/UX Design",
      descr: "Проєктуй зручні інтерфейси, створюй прототипи та опановуй Figma.",
      duration: 4,
      price: 9000,
    },
    {
      id: 4,
      icon: "QA",
      toneicon: "tone--orange",
      title: "QA Engineering",
      descr: "Навчись тестувати вебзастосунки, знаходити помилки та писати тест-кейси.",
      duration: 3,
      price: 7500,
    },
    {
      id: 5,
      icon: "FS",
      toneicon: "tone--cyan",
      title: "Full-stack Development",
      descr: "Поєднуй клієнтську та серверну розробку в повноцінних вебпроєктах.",
      duration: 8,
      price: 16000,
    },
    {
      id: 6,
      icon: "DA",
      toneicon: "tone--pink",
      title: "Data Analytics",
      descr: "Працюй з SQL, таблицями та візуалізацією даних для бізнес-завдань.",
      duration: 4,
      price: 9500,
    }
  ]

function Courses() {
  return (
    <main className="page container">
      <div className="page-heading">
        <span className="eyebrow">Навчальні програми</span>
        <h1>Наші курси</h1>
        <p>Обери напрям, який цікавить саме тебе, та зроби перший крок у професію.</p>
      </div>
      <div className="cards-grid">
        {courses.map((course) => (
          <article className="course-card" key={course.id}>
            <div className={`course-card__icon ${course.toneicon}`} aria-hidden="true">{course.icon}</div>
              <h2>{course.title}</h2>
              <p>{course.descr}</p>
          <div className="course-card__meta">
            <div><span>Тривалість</span><strong>{course.duration} місяців</strong></div>
            <div><span>Вартість</span><strong>{course.price} ₴</strong></div>
          </div>
        </article>
        ))}
      </div>
    </main>
  );
}

export default Courses;
