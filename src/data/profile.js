const profile = {
  name: "Haein Yeo",
  nameKo: "여해인",
  role: "AI Researcher",
  affiliation: "Department of Artificial Intelligence, Hanyang University",
  degree: "Ph.D. Candidate",
  advisor: "Advisor: Kyungsik Han",
  email: "haeinyeo@hanyang.ac.kr",
  description: [
    "My research lies at the intersection of Natural Language Processing (NLP) and Human-Computer Interaction (HCI). I am interested in responsible human-AI interaction, and I approach this work through theoretical lenses from the social and behavioral sciences.",
    "My work follows three directions: (1) examining the risks that arise in interactions between people and large language models (LLMs), and their effects on individuals and society; (2) evaluating and improving how AI systems understand and align with users' values; and (3) developing agent-based simulations that reflect how people think and behave, to study human-AI interaction at a scale that is difficult to reach with user studies alone.",
  ],
  researchInterests: [
    "Human-Computer Interaction",
    "AI Safety",
    "AI Ethics",
    "Socio-technical Alignment",
  ],
  links: {
    googleScholar: "https://scholar.google.com/citations?user=ORZoZv4AAAAJ&hl=en",
    github: "https://github.com/haaaein",
    linkedin: "https://www.linkedin.com/in/haein-yeo-7b875a255/",
    cv: "/cv.pdf",
  },
  profileImage: "/images/profile-2026.jpg",
  // Shown on the home page, in this order (publication ids)
  selectedPublications: [14, 15, 13, 1],
  // Newest first. Text in `link` is linked to `url` wherever it appears in `text`.
  news: [
    { date: "2026.12", text: "Two of my papers have been accepted to CHI 2027!" },
    {
      date: "2026.10",
      text: "I presented our work at EMNLP 2026 in Budapest, Hungary.",
      link: "our work",
      url: "/papers/2026_EMNLP_TIGRIS.pdf",
    },
    {
      date: "2026.09",
      text: "I have been selected for the NRF Korea Ph.D. Fellowship (2026–2028)!",
    },
    {
      date: "2026.08",
      text: "Our paper TIGRIS has been accepted to Findings of EMNLP 2026.",
      link: "TIGRIS",
      url: "/papers/2026_EMNLP_TIGRIS.pdf",
    },
    {
      date: "2026.04",
      text: "I presented our work at CHI 2026 in Barcelona, Spain.",
      link: "our work",
      url: "https://dl.acm.org/doi/10.1145/3772318.3791188",
    },
  ],
  // Newest first. width and height are the image file's own size in pixels.
  conferences: [
    { name: "EMNLP 2026", place: "Budapest", image: "/images/emnlp-budapest-2.jpg", width: 1200, height: 821 },
    { name: "EMNLP 2026", place: "Budapest", image: "/images/emnlp-budapest-1.jpg", width: 900, height: 1200 },
    { name: "CHI 2026", place: "Barcelona", image: "/images/chi-barcelona-2.jpg", width: 1200, height: 900 },
    { name: "CHI 2026", place: "Barcelona", image: "/images/chi-barcelona-1.jpg", width: 1200, height: 821 },
    { name: "AAAI 2026", place: "Singapore", image: "/images/aaai-singapore-3.jpg", width: 1200, height: 800 },
    { name: "AAAI 2026", place: "Singapore", image: "/images/aaai-singapore-1.jpg", width: 1200, height: 800 },
    { name: "AAAI 2026", place: "Singapore", image: "/images/aaai-singapore-2.jpg", width: 1200, height: 800 },
    { name: "EMNLP 2024", place: "Miami", image: "/images/emnlp-miami-2.jpg", width: 1200, height: 672 },
    { name: "EMNLP 2024", place: "Miami", image: "/images/emnlp-miami-1.jpg", width: 1200, height: 672 },
    { name: "CHI 2024", place: "Hawaii", image: "/images/chi-hawaii-1.jpg", width: 1200, height: 900 },
    { name: "CHI 2024", place: "Hawaii", image: "/images/chi-hawaii-2.jpg", width: 1200, height: 900 },
  ],
};

export default profile;
