import "./Paper.css";

const LINKS = [
  ["pdf", "PDF"],
  ["arxiv", "arXiv"],
  ["doi", "DOI"],
  ["slide", "Slides"],
  ["poster", "Poster"],
  ["video", "Video"],
];

// Notes worth showing next to the venue; journal metrics and ISBNs stay in the data only.
const SHOWN_NOTE = /^(to appear|oral|invited)/i;

function venueLine(pub) {
  const venue = pub.venueShort || pub.venueList || pub.venue;
  const notes = [
    SHOWN_NOTE.test(pub.venueNote || "") ? pub.venueNote.toLowerCase().replace("ksc", "KSC") : null,
    pub.award,
  ].filter(Boolean);
  return [venue, ...notes].join(", ");
}

// showLinks: list PDF/DOI/... under the paper. Otherwise the title itself is the link.
export default function Paper({ pub, showLinks = false }) {
  const links = LINKS.filter(([key]) => pub.links[key]);
  const titleUrl = !showLinks && (pub.links.pdf || pub.links.doi);

  return (
    <article className="paper">
      <h3 className="paper__title">
        {titleUrl ? (
          <a href={titleUrl} target="_blank" rel="noopener noreferrer">
            {pub.title}
          </a>
        ) : (
          pub.title
        )}
      </h3>
      <p className="paper__authors">
        {pub.authors.map((author, i) => (
          <span key={author}>
            {i > 0 && ", "}
            <span className={author.replace(/\*+$/, "") === "Haein Yeo" ? "paper__me" : undefined}>
              {author}
            </span>
          </span>
        ))}
      </p>
      <p className="paper__venue">{venueLine(pub)}</p>
      {showLinks && links.length > 0 && (
        <div className="paper__links">
          {links.map(([key, label]) => (
            <a
              key={key}
              href={pub.links[key]}
              className="link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
