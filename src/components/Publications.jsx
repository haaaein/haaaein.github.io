import { useState, useEffect, useRef } from "react";
import publications from "../data/publications";
import "./Publications.css";

const CATEGORIES = ["All", "Conference", "Journal", "Report/Book"];

const LINKS = [
  ["pdf", "PDF"],
  ["slide", "Slides"],
  ["poster", "Poster"],
  ["video", "Video"],
  ["doi", "DOI"],
  ["arxiv", "arXiv"],
];

export default function Publications() {
  const [activeCategory, setActiveCategory] = useState("Conference");
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in--visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".fade-in");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeCategory]);

  const visible = publications.filter((pub) => !pub.hidden);
  const filtered =
    activeCategory === "All"
      ? visible
      : visible.filter((pub) => pub.type === activeCategory);
  const years = [...new Set(filtered.map((pub) => pub.year))].sort((a, b) => b - a);

  const highlightName = (name) => {
    if (name.replace(/\*+$/, "") === "Haein Yeo") {
      return (
        <span key={name} className="pub__author--highlight">
          {name}
        </span>
      );
    }
    return name;
  };

  return (
    <section className="publications" ref={sectionRef}>
      <h1 className="publications__title fade-in" style={{ "--delay": "0s" }}>
        Publications
      </h1>

      <div className="publications__categories fade-in" style={{ "--delay": "0.1s" }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`publications__category ${activeCategory === cat ? "publications__category--active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="publications__list">
        {years.map((year) => {
          const yearPubs = filtered.filter((pub) => pub.year === year);
          return (
            <div key={year} className="pub-year fade-in" style={{ "--delay": "0.15s" }}>
              <h2 className="pub-year__label">
                {year}
                <span className="pub-year__count">{yearPubs.length}</span>
              </h2>
              {yearPubs.map((pub) => {
                const links = LINKS.filter(([key]) => pub.links[key]);
                return (
                  <div key={pub.id} className="pub">
                    <h3 className="pub__title">{pub.title}</h3>
                    <p className="pub__authors">
                      {pub.authors.map((author, i) => (
                        <span key={i}>
                          {highlightName(author)}
                          {i < pub.authors.length - 1 ? ", " : ""}
                        </span>
                      ))}
                      {pub.authorsNote && (
                        <span className="pub__authors-note"> ({pub.authorsNote})</span>
                      )}
                    </p>
                    <div className="pub__meta">
                      <span className="pub__venue-short" title={pub.venue}>
                        {pub.venueShort || pub.venue}
                      </span>
                      {pub.venueNote && (
                        <span className="pub__venue-note">{pub.venueNote}</span>
                      )}
                      {pub.award && <span className="pub__award">{pub.award}</span>}
                      {links.map(([key, label]) => (
                        <a
                          key={key}
                          href={pub.links[key]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pub__link"
                        >
                          {label}
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}
