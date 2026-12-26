import type { ReactNode } from "react";
import Head from "@docusaurus/Head";
import Layout from "@theme/Layout";
import { t, useIsEnglish } from "@site/src/i18n";
import { SITE_URL, person, personEn } from "@site/seo/siteSchema";
import {
  Bot,
  Briefcase,
  Globe,
  GraduationCap,
  Laptop,
  Library,
  Send,
  Sparkles,
  Star,
  User,
  Wrench,
} from "lucide-react";
import styles from "./about.module.css";

const experiences = [
  {
    role: t("Section Manager (Engineering Manager) — 車聯網架構組工程主管"),
    company: t("FOXTRON 鴻華先進"),
  },
  {
    role: t("Senior Software Engineer — 資深軟體工程師"),
    company: t("鴻海科技集團 Foxconn - 鴻華先進"),
  },
  {
    role: t("Technical Project Manager — 技術專案經理 (TPM)"),
    company: t("104.com.tw 一零四資訊科技"),
  },
  {
    role: "Software Engineer & Product Owner",
    company: t("MOXIATEK 墨俠科技"),
  },
  {
    role: "Senior Software Engineer & Scrum Master",
    company: t("Appier 沛星互動科技"),
  },
  {
    role: t("Software Engineer — 軟體工程師"),
    company: t("Delta Electronics 台達電"),
  },
  {
    role: t("Intern Software Engineer — 實習工程師"),
    company: t("Mozilla Firefox 美商謀智"),
  },
];

const education = [
  {
    school: t("國立臺灣大學"),
    degree: t("資訊管理學系研究所 碩士"),
  },
  {
    school: t("國立臺灣大學"),
    degree: t("經濟學系 學士 | 創意創業學程"),
  },
  {
    school: t("國立台中第一高級中學 (TCFSH)"),
    degree: t("高中"),
  },
];

const highlights = [
  {
    icon: Laptop,
    text: "Interdisciplinary background in Computer Science and Social Science",
  },
  {
    icon: Star,
    text: "Open source contributor — 4,000+ GitHub stars",
  },
  {
    icon: Library,
    text: "Technical writer, educator, and hackathon organizer",
  },
  {
    icon: GraduationCap,
    text: "Mentor to 3,000+ students learning to code",
  },
  {
    icon: Bot,
    text: "Pepper Robotics App Challenge — First Prize Winner (5-person team lead)",
  },
  {
    icon: Globe,
    text: "Experienced in Web, IoT, and AI/Robotics innovative applications",
  },
];

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "LLM / AI",
  "RAG",
  "LangChain",
  "Product Management",
  "Scrum / Agile",
  "Technical Project Management",
  "System Architecture",
  "Team Leadership",
  "Public Speaking",
  "Technical Writing",
];

const contacts = [
  {
    label: "E-Mail",
    value: "kdchang.com@gmail.com",
    href: "mailto:kdchang.com@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/kdchang",
    href: "https://github.com/kdchang",
  },
  {
    label: "Personal Website",
    value: "kdchang.com",
    href: "https://www.kdchang.com",
  },
  {
    label: "Slides",
    value: "slides.com/kd-chang",
    href: "http://slides.com/kd-chang",
  },
];

const kdSites = [
  {
    label: t("KD Tech 技術部落格"),
    desc: t("用圖解動畫和動手做，把軟體開發與雲端技術講成白話"),
    value: "tech.kdchang.com",
    href: "https://tech.kdchang.com",
  },
  {
    label: t("KD LABs 產品實驗室"),
    desc: t("打造解決人們工作和生活問題的產品"),
    value: "labs.kdchang.com",
    href: "https://labs.kdchang.com",
  },
  {
    label: t("KD Comics 漫畫工作室"),
    desc: t("用漫畫，說職場、關係、旅行與人生的故事"),
    value: "comics.kdchang.com",
    href: "https://comics.kdchang.com/",
  },
  {
    label: t("KD Games 遊戲"),
    desc: t("免安裝、打開就能玩的原創瀏覽器遊戲"),
    value: "games.kdchang.com",
    href: "https://games.kdchang.com/",
  },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/kdchang" },
  { label: "Twitter / X", href: "https://twitter.com/kaidichang" },
  {
    label: "SlideShare",
    href: "http://www.slideshare.net/KaiDiChang/",
  },
  { label: "Substack", href: "https://kdchang.substack.com/" },
];

function BioChinese() {
  return (
    <>
      <p>
        KD Chang
        張凱迪，台灣大學主修經濟學、臺大資管所碩士，擁有社會科學和電腦科學背景，具備豐富的跨領域學習經驗。是一個{" "}
        <span className={styles.highlight}>軟體工程師</span>，也是一位{" "}
        <span className={styles.highlight}>PM 產品專案經理</span> 和
        <span className={styles.highlight}> 工程主管</span>。
      </p>
      <p>
        曾服務過上市科技公司、上市網路軟體公司、台灣 AI
        人工智慧新創獨角獸公司和全球前三大瀏覽器製造外商，也曾參與數個新創組織的創辦和嘗試過多個網路產品服務的開發和擔任{" "}
        <a
          href="https://youth.taichung.gov.tw/CommitteeManage/Detail/4cec65cc-626b-4d42-a970-b2d09ba45727"
          target="_blank"
          rel="noopener noreferrer"
        >
          台中市政府青年諮詢委員
        </a>
        ，累積了豐富的軟體開發、產品管理、專案管理和團隊領導經驗。是一個熱愛獨立開發和打造人們喜愛的產品的
        Builder、Indie Hacker & Solo Developer。
      </p>
      <p>
        同時也是{" "}
        <a
          href="https://www.facebook.com/CoderBridgeTW"
          target="_blank"
          rel="noopener noreferrer"
        >
          CoderBridge 開發者技術內容創作分享與職涯發展平台
        </a>{" "}
        創辦人、
        <a
          href="http://blog.techbridge.cc/"
          target="_blank"
          rel="noopener noreferrer"
        >
          TechBridge Weekly 技術週刊
        </a>{" "}
        創辦人、React 入門教學書《從零開始學 ReactJS》作者和{" "}
        <a
          href="https://github.com/HackNTU"
          target="_blank"
          rel="noopener noreferrer"
        >
          HackNTU 臺大黑客松
        </a>{" "}
        的創辦人。
      </p>
      <p>
        具備電腦科學與社會科學的跨域背景知識，致力於整合科技與人文，讓這個世界更加開放美好。
      </p>
      <p>
        <em>
          @kdchang 一個建構者、知識策展人和教育工作者。A Builder, Curator
          & Educator.
        </em>
      </p>
    </>
  );
}

function BioEnglish() {
  return (
    <>
      <p>
        KD Chang studied economics at National Taiwan University and holds
        a master&apos;s degree in information management from the same
        school, combining a background in social science and computer
        science. KD is a{" "}
        <span className={styles.highlight}>software engineer</span>, a{" "}
        <span className={styles.highlight}>
          product and project manager
        </span>
        , and an{" "}
        <span className={styles.highlight}>engineering manager</span>.
      </p>
      <p>
        KD has worked at listed technology and internet companies, a
        Taiwanese AI unicorn, and one of the world&apos;s top three browser
        makers, helped start several new organizations, built a number of
        web products, and served on the{" "}
        <a
          href="https://youth.taichung.gov.tw/CommitteeManage/Detail/4cec65cc-626b-4d42-a970-b2d09ba45727"
          target="_blank"
          rel="noopener noreferrer"
        >
          Taichung City Government Youth Advisory Committee
        </a>
        . That adds up to broad experience in software development, product
        management, project management and team leadership. KD is a builder,
        indie hacker and solo developer who loves making products people
        enjoy.
      </p>
      <p>
        KD also founded{" "}
        <a
          href="https://www.facebook.com/CoderBridgeTW"
          target="_blank"
          rel="noopener noreferrer"
        >
          CoderBridge
        </a>
        , a platform for developer content and tech careers;{" "}
        <a
          href="http://blog.techbridge.cc/"
          target="_blank"
          rel="noopener noreferrer"
        >
          TechBridge Weekly
        </a>
        , a tech newsletter; and{" "}
        <a
          href="https://github.com/HackNTU"
          target="_blank"
          rel="noopener noreferrer"
        >
          HackNTU
        </a>
        , a hackathon at National Taiwan University, and wrote a
        Chinese-language introduction to ReactJS (《從零開始學 ReactJS》).
      </p>
      <p>
        With roots in both computer science and social science, KD works to
        bring technology and the humanities together and make the world more
        open and better.
      </p>
      <p>
        <em>@kdchang: a builder, curator and educator.</em>
      </p>
    </>
  );
}

export default function About(): ReactNode {
  const isEnglish = useIsEnglish();
  return (
    <Layout
      title={t("關於本站：軟體工程師、產品經理、工程主管")}
      description={t("KD Chang 張凱迪，軟體工程師、PM 產品經理、工程主管。CoderBridge 創辦人、TechBridge Weekly 創辦人、《從零開始學 ReactJS》作者。")}
    >
      <Head>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: `${SITE_URL}${isEnglish ? "/en" : ""}/about`,
            inLanguage: isEnglish ? "en" : "zh-TW",
            mainEntity: isEnglish ? personEn : person,
          })}
        </script>
      </Head>
      {/* ── Hero / Profile Banner ── */}
      <div className={styles.aboutHero}>
        <div className={styles.heroBg} />
        <div className={styles.heroOverlay} />
        <div className={styles.profileCard}>
          <img
            src="/img/avatar.jpg"
            alt="KD Chang 張凱迪"
            className={styles.avatar}
          />
          <h1 className={styles.profileName}>{t("KD Chang 張凱迪")}</h1>
          <p className={styles.profileQuote}>
            {t("踏上人生的英雄旅程，不斷嘗試和進化，成為更好版本的自己")}
          </p>
          <div className={styles.roleBadges}>
            <span className={`${styles.badge} ${styles.badgeTeal}`}>
              Builder
            </span>
            <span className={`${styles.badge} ${styles.badgeGreen}`}>
              Curator
            </span>
            <span className={`${styles.badge} ${styles.badgeOrange}`}>
              Educator
            </span>
          </div>
        </div>
      </div>

      {/* ── Social Links Strip ── */}
      <div className={styles.socialStrip}>
        {socialLinks.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <span className={styles.socialIcon}>{s.icon}</span>
            {s.label}
          </a>
        ))}
      </div>

      {/* ── Page Body ── */}
      <div className={styles.aboutBody}>
        {/* Bio */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <User className={styles.sectionIcon} size={24} aria-hidden />
            <h2 className={styles.sectionTitle}>About</h2>
          </div>
          <hr className={styles.divider} />
          <div className={styles.bioText}>
            {isEnglish ? <BioEnglish /> : <BioChinese />}
          </div>
        </section>

        {/* Highlights */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <Sparkles className={styles.sectionIcon} size={24} aria-hidden />
            <h2 className={styles.sectionTitle}>Highlights</h2>
          </div>
          <hr className={styles.divider} />
          <div className={styles.highlightGrid}>
            {highlights.map((h, i) => (
              <div key={i} className={styles.highlightCard}>
                <h.icon className={styles.highlightEmoji} size={24} aria-hidden />
                <p className={styles.highlightText}>{h.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <Briefcase className={styles.sectionIcon} size={24} aria-hidden />
            <h2 className={styles.sectionTitle}>{t("Experience 經歷")}</h2>
          </div>
          <hr className={styles.divider} />
          <div className={styles.timeline}>
            {experiences.map((exp, i) => (
              <div key={i} className={styles.timelineItem}>
                <p className={styles.timelineRole}>{exp.role}</p>
                <p className={styles.timelineCompany}>{exp.company}</p>
                <p className={styles.timelinePeriod}>{exp.period}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <GraduationCap className={styles.sectionIcon} size={24} aria-hidden />
            <h2 className={styles.sectionTitle}>{t("Education 學歷")}</h2>
          </div>
          <hr className={styles.divider} />
          <div className={styles.eduGrid}>
            {education.map((edu, i) => (
              <div key={i} className={styles.eduCard}>
                <p className={styles.eduSchool}>{edu.school}</p>
                <p className={styles.eduDegree}>{edu.degree}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <Wrench className={styles.sectionIcon} size={24} aria-hidden />
            <h2 className={styles.sectionTitle}>{t("Skills 技能")}</h2>
          </div>
          <hr className={styles.divider} />
          <div className={styles.skillsGrid}>
            {skills.map((skill) => (
              <span key={skill} className={styles.skillTag}>
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* KD Sites */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <Globe className={styles.sectionIcon} size={24} aria-hidden />
            <h2 className={styles.sectionTitle}>{t("KD Sites 系列網站")}</h2>
          </div>
          <hr className={styles.divider} />
          <ul className={styles.contactList}>
            {kdSites.map((site) => (
              <li key={site.href} className={styles.contactItem}>
                <span className={styles.contactLabel}>{site.label}</span>
                <span className={styles.siteDesc}>{site.desc}</span>
                <a
                  href={site.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactValue}
                >
                  {site.value}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <Send className={styles.sectionIcon} size={24} aria-hidden />
            <h2 className={styles.sectionTitle}>{t("Contact 聯絡方式")}</h2>
          </div>
          <hr className={styles.divider} />
          <ul className={styles.contactList}>
            {contacts.map((c) => (
              <li key={c.label} className={styles.contactItem}>
                <span className={styles.contactLabel}>{c.label}</span>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactValue}
                >
                  {c.value}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Layout>
  );
}
