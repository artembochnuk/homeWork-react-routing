const teachers = [
  {
    id: 1,
    src: "/images/teacher-1.svg",
    name: "Олександр Коваль",
    role: "Front-end Developer",
    skills: "JavaScript · React"
  },
  {
    id: 2,
    src: "/images/teacher-2.svg",
    name: "Марія Шевченко",
    role: "UI/UX Designer",
    skills: "Figma · Product Design"
  },
  {
    id: 3,
    src: "/images/teacher-3.svg",
    name: "Дмитро Мельник",
    role: "Python Developer",
    skills: "Python · Back-end"
  },
]

function Teachers() {
  return (
    <main className="page container">
      <div className="page-heading">
        <span className="eyebrow">Команда академії</span>
        <h1>Наші викладачі</h1>
        <p>Знайомся з менторами, які допоможуть перетворити знання на практичні навички.</p>
      </div>
      <div className="cards-grid">
        {teachers.map((teacher) => (
          <article className="teacher-card" key={teacher.id}>
          <img className="teacher-card__photo" src={teacher.src} alt={`Ілюстративний портрет: ${teacher.name}`} />
          <div className="teacher-card__body">
            <h2>{teacher.name}</h2>
            <p className="teacher-card__role">{teacher.role}</p>
            <p className="teacher-card__skills">{teacher.skills}</p>
          </div>
        </article>
        ))}
      </div>
    </main>
  );
}

export default Teachers;
