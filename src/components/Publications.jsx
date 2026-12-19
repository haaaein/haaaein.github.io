import { useState, useEffect, useRef } from "react";
import publications from "../data/publications";
import "./Publications.css";

// Filter tabs, in the style of a segmented control.
const FILTERS = [
  { label: "All", test: () => true },
  {
    label: "First Author",
    test: (pub) => pub.authors[0]?.replace(/\*+$/, "") === "Haein Yeo",
  },
  { label: "Conference", test: (pub) => pub.type === "Conference" },
  { label: "Journal", test: (pub) => pub.type === "Journal" },
  { label: "Report", test: (pub) => pub.type === "Report/Book" },
];

// PDF is the primary link (the only one kept on mobile).
const LINKS = [
  ["pdf", "PDF"],
  ["arxiv", "arXiv"],
  ["doi", "DOI"],
  ["slide", "Slides"],
  ["poster", "Poster"],
  ["video", "Video"],
];

const isHighlightNote = (note) => /^oral/i.test(note || "");

export default function Publications() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const controlRef = useRef(null);
  const [slider, setSlider] = useState({ left: 2, width: 0 });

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
  }, [active]);

  // Move the white slider under the active button.
  useEffect(() => {
    const place = () => {
      const button = controlRef.current?.querySelectorAll(".segmented-button")[active];
      if (button) setSlider({ left: button.offsetLeft, width: button.offsetWidth });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  const visible = publications.filter((pub) => !pub.hidden);
  const filtered = visible.filter(FILTERS[active].test);
  const years = [...new Set(filtered.map((pub) => pub.year))].sort((a, b) => b - a);

  const renderAuthor = (name) =>
    name.replace(/\*+$/, "") === "Haein Yeo" ? (
      <span className="highlight_author">{name}</span>
    ) : (
      name
    );

  return (
    <section className="publications" ref={sectionRef}>
      <h1 className="publications__sr-title">Publications</h1>

      <div className="selection fade-in" style={{ "--delay": "0s" }}>
        <div className="segmented-control" ref={controlRef}>
          <div
            className="slider"
            style={{ left: `${slider.left}px`, width: `${slider.width}px` }}
          />
          {FILTERS.map((filter, i) => (
            <button
              key={filter.label}
              className={`segmented-button ${i === active ? "active" : ""}`}
              onClick={() => setActive(i)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="publicationlist">
        {years.map((year) => (
          <div key={`${active}-${year}`} className="fade-in" style={{ "--delay": "0.1s" }}>
            <div className="year">{year}</div>
            {filtered
              .filter((pub) => pub.year === year)
              .map((pub) => {
                const links = LINKS.filter(([key]) => pub.links[key]);
                return (
                  <div key={pub.id} className="publication">
                    <div className="title">{pub.title}</div>
                    <div className="authors">
                      {pub.authors.map((author, i) => (
                        <span key={i}>
                          {renderAuthor(author)}
                          {i < pub.authors.length - 1 ? ", " : ""}
                        </span>
                      ))}
                    </div>
                    <div className="venue-links">
                      <span className="venue-text">
                        {pub.venueShort || pub.venueList || pub.venue}
                      </span>
                      {pub.venueNote &&
                        (isHighlightNote(pub.venueNote) ? (
                          <span className="award">{pub.venueNote}</span>
                        ) : (
                          <span className="venue-note">{pub.venueNote}</span>
                        ))}
                      {pub.award && <span className="award">{pub.award}</span>}
                      {links.map(([key, label], i) => (
                        <span
                          key={key}
                          className={`venue-link-wrap ${i === 0 ? "venue-link-wrap--primary" : ""}`}
                        >
                          {i > 0 && <span className="separator"> • </span>}
                          <a
                            href={pub.links[key]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`venue-link ${i === 0 ? "venue-link--primary" : ""}`}
                          >
                            {label}
                          </a>
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        ))}
      </div>
    </section>
  );
}
