import { Link } from "react-router";

function NotFound() {
  return (
    <main className="page container not-found">
      <div className="not-found__code" aria-hidden="true">404<span>.</span></div>
      <h1>Сторінку не знайдено</h1>
      <p>Можливо, адресу введено неправильно або сторінка більше не існує.</p>
      <Link to="/" className="button button--primary">← На головну</Link>
    </main>
  );
}

export default NotFound;
