import { useRef } from "react";
import { Link } from "react-router-dom";
import profile from "../data/profile";
import publications from "../data/publications";
import Paper from "./Paper";
import "./About.css";

const selectedPublications = profile.selectedPublications
  .map((id) => publications.find((pub) => pub.id === id))
  .filter(Boolean);

// The first paragraph continues the greeting; the rest stand on their own.
const [research, ...directions] = profile.description;

const contacts = [
  ["Email", `mailto:${profile.email}`],
  ["Google Scholar", profile.links.googleScholar],
  ["GitHub", profile.links.github],
  ["LinkedIn", profile.links.linkedin],
  ["CV", profile.links.cv],
];

function External({ href, children }) {
  return (
    <a href={href} className="link" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function NewsText({ text, link, url }) {
  if (!link) return text;
  const [before, after] = text.split(link);
  return (
    <>
      {before}
      <External href={url}>{link}</External>
      {after}
    </>
  );
}

function Conferences({ photos }) {
  const strip = useRef(null);

  const scroll = (direction) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.current.scrollBy({
      left: direction * strip.current.clientWidth * 0.8,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section>
      <div className="about__photos-header">
        <h2 className="about__heading">Conferences</h2>
        <div className="about__arrows">
          <button type="button" aria-label="Previous photos" onClick={() => scroll(-1)}>
            <Arrow path="M12 4l-6 6 6 6" />
          </button>
          <button type="button" aria-label="Next photos" onClick={() => scroll(1)}>
            <Arrow path="M8 4l6 6-6 6" />
          </button>
        </div>
      </div>
      <div className="about__photos" ref={strip} tabIndex={0} role="group" aria-label="Conference photos">
        {photos.map(({ name, place, image, width, height }) => (
          <figure key={image}>
            <img src={image} alt={`${name}, ${place}`} width={width} height={height} />
            <figcaption>
              {name}
              <span>{place}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Arrow({ path }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export default function About() {
  return (
    <div className="about">
      <div className="about__top">
        <aside className="about__side">
          <img
            src={profile.profileImage}
            alt={`Portrait of ${profile.name}`}
            className="about__image"
          />
          <div className="about__contacts">
            {contacts.map(([label, href]) =>
              href.startsWith("mailto:") ? (
                <a key={label} href={href} className="link" title={profile.email}>
                  {label}
                </a>
              ) : (
                <External key={label} href={href}>
                  {label}
                </External>
              )
            )}
          </div>
        </aside>

        <div className="about__main">
          <section className="about__intro">
            <h1 className="about__name">{profile.name}</h1>
            <p>
              Hello! I'm a Ph.D. candidate in the Department of Artificial Intelligence at
              Hanyang University. I am advised by{" "}
              <External href="https://scholar.google.com/citations?user=htyp0xsAAAAJ&hl=ko">
                Prof. Kyungsik Han
              </External>{" "}
              as part of the{" "}
              <External href="https://hcc.hanyang.ac.kr/">Human-Centered Computing Lab</External>.{" "}
              {research}
            </p>
            {directions.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section>
            <h2 className="about__heading">News</h2>
            <ul className="about__news">
              {profile.news.map((item) => (
                <li key={item.date + item.text}>
                  <span className="about__date">{item.date}</span>
                  <p>
                    <NewsText {...item} />
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="about__heading">Selected publications</h2>
            <div className="about__papers">
              {selectedPublications.map((pub) => (
                <Paper key={pub.id} pub={pub} />
              ))}
              <Link to="/publications" className="link about__more">
                All publications
              </Link>
            </div>
          </section>
        </div>
      </div>

      <Conferences photos={profile.conferences} />
    </div>
  );
}
