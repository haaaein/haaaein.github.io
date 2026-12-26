import { Link } from "react-router-dom";
import profile from "../data/profile";
import publications from "../data/publications";
import Paper from "./Paper";
import "./Publications.css";

const visible = publications.filter((pub) => !pub.hidden);
const years = [...new Set(visible.map((pub) => pub.year))].sort((a, b) => b - a);

export default function Publications() {
  return (
    <div className="publications">
      <header className="publications__row publications__header">
        <Link to="/" className="link publications__label">
          {profile.name}
        </Link>
        <h1 className="publications__title">Publications</h1>
      </header>

      {years.map((year) => (
        <section key={year} className="publications__row">
          <h2 className="publications__label publications__year">{year}</h2>
          <div className="publications__list">
            {visible
              .filter((pub) => pub.year === year)
              .map((pub) => (
                <Paper key={pub.id} pub={pub} showLinks />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
