/** Shared schema.org entities. Pages refer to them by @id. */
export const SITE_URL = "https://www.kdchang.com";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "KD Chang 張凱迪",
  alternateName: ["KD Chang", "張凱迪", "kdchang"],
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/img/avatar.jpg`,
  description:
    "軟體工程師、PM 產品專案經理與工程主管，《從零開始學 ReactJS》作者，CoderBridge、TechBridge Weekly 與 HackNTU 臺大黑客松創辦人。",
  jobTitle: ["軟體工程師", "產品專案經理", "工程主管"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "國立臺灣大學" },
  knowsAbout: ["軟體開發", "產品管理", "專案管理", "敏捷開發", "生成式 AI", "職涯發展", "閱讀筆記"],
  sameAs: [
    "https://github.com/kdchang",
    "https://twitter.com/kaidichang",
    "https://www.facebook.com/kdchang.life",
    "https://www.instagram.com/kdchang.life",
    "https://www.threads.com/@kdchang.life",
    "https://kdchang.substack.com/",
    "https://www.slideshare.net/KaiDiChang/",
    "https://tech.kdchang.com",
    "https://labs.kdchang.com",
    "https://comics.kdchang.com/",
    "https://games.kdchang.com/",
  ],
};

export const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "KD Chang 張凱迪",
  alternateName: ["KD Chang", "kdchang.com"],
  inLanguage: "zh-TW",
  publisher: { "@id": PERSON_ID },
};

export const personEn = {
  ...person,
  url: `${SITE_URL}/en/about`,
  description:
    "Software engineer, product and project manager, and engineering manager. Author of a Chinese-language introduction to ReactJS, and founder of CoderBridge, TechBridge Weekly and HackNTU.",
  jobTitle: ["Software Engineer", "Product Manager", "Engineering Manager"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "National Taiwan University" },
  knowsAbout: ["Software development", "Product management", "Project management", "Agile", "Generative AI", "Career development"],
};
