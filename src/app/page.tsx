/* eslint-disable @next/next/no-img-element -- small static logos and covers sized by CSS; next/image would add wrappers the design does not have */
import type { CSSProperties, ReactNode } from "react";
import Enhancements from "@/components/Enhancements";
import {
  CheckIcon,
  ChevronIcon,
  CloseIcon,
  ContourMark,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  ResumeIcon,
  XIcon,
} from "@/components/Icons";
import {
  education,
  experiences,
  projects,
  siteConfig,
  stack,
  stackBelts,
  type Project,
  type StackItem,
} from "@/data/portfolio";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Sets figures like "100+" or "97%" in tabular numerals, the way the design marks them. */
function withFigures(text: string): ReactNode[] {
  return text.split(/(\d+[+%])/).map((part, i) =>
    /^\d+[+%]$/.test(part) ? (
      <data key={i} value={part.slice(0, -1)}>
        {part}
      </data>
    ) : (
      part
    ),
  );
}

function Nav() {
  return (
    <header className="nav glass" id="nav">
      <div className="items">
        <a href="#experience" data-jump="experience">
          Experience
        </a>
        <a href="#projects" data-jump="projects">
          Projects
        </a>
        <a href="#education" data-jump="education">
          Education
        </a>
        <a href="#stack" data-jump="stack">
          Stack
        </a>
        <a href="#connect" data-jump="connect">
          Connect
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="scene" aria-hidden="true">
        <div className="photo night" />
        <div className="tint" />
        <div className="dim" />
      </div>
      <div className="container">
        <div className="copy-hero">
          <h1 id="name">{siteConfig.name}</h1>
          <div className="links">
            <a className="chip solid" href={siteConfig.resume} {...external}>
              <ResumeIcon />
              Resume
            </a>
            <a className="chip glass" href={siteConfig.github} {...external}>
              <GitHubIcon />
              GitHub
            </a>
            <a className="chip glass" href={siteConfig.linkedin} {...external}>
              <LinkedInIcon />
              LinkedIn
            </a>
            <button
              className="chip glass chip-email"
              type="button"
              data-copy={siteConfig.email}
              aria-label="Copy email address"
            >
              <MailIcon />
              <span className="stack-label">
                <span className="idle">{siteConfig.email}</span>
                <span className="done">
                  <CheckIcon />
                  Copied
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section
      id="experience"
      className="container"
      aria-labelledby="experience-title"
    >
      <h2 className="head" id="experience-title" data-reveal="words">
        <Words text="Experience" />
      </h2>
      {/* one glass row per role, the same material as the nav and the hero links; a row opens its detail dialog */}
      <ul className="exp-list">
        {experiences.map((x) => (
          <li key={x.id} data-reveal="glass">
            <button
              type="button"
              className="exp-row glass"
              data-detail={`d-${x.id}`}
            >
              <span className="logo">
                <img src={x.logo} alt={x.logoAlt} />
              </span>
              <span className="exp-main">
                <span className="exp-title">{x.role}</span>
                <span className="exp-co">{x.company}</span>
              </span>
              <span className="exp-side">
                <span>{x.period}</span>
                <span className="exp-dim">{x.location}</span>
              </span>
              <span className="exp-chev">
                <ChevronIcon />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProjectCover({ project }: { project: Project }) {
  const { cover } = project;
  if (cover.kind === "shot") {
    return (
      <div className="poster shot">
        <img src={cover.src} alt={cover.alt} loading="lazy" />
      </div>
    );
  }
  if (cover.ground !== "contour") {
    return (
      <div
        className={`poster mark ${cover.ground === "stickdrift" ? "sd" : "sp"}`}
      >
        <img src={cover.src} alt={cover.alt} />
      </div>
    );
  }
  return (
    <div className="poster mark ct">
      <ContourMark />
    </div>
  );
}

function ProjectsSection() {
  return (
    <section
      id="projects"
      className="container"
      aria-labelledby="projects-title"
    >
      <h2 className="head" id="projects-title" data-reveal="words">
        <Words text="Projects" />
      </h2>
      <div className="grid3">
        {projects.map((p) => (
          <article key={p.title} className="card glass panel" data-reveal="">
            <div className="cover">
              <ProjectCover project={p} />
              <nav className="actions glass" aria-label={`${p.title} links`}>
                {p.demo && (
                  <a className="demo" href={p.demo} {...external}>
                    Demo ↗
                  </a>
                )}
                {p.live && (
                  <a className="live" href={p.live} {...external}>
                    Live ↗
                  </a>
                )}
                <a href={p.github} {...external}>
                  GitHub ↗
                </a>
              </nav>
            </div>
            <div className="body">
              <h3>
                <a href={p.github} {...external}>
                  {p.title}
                </a>
                <span className="date">{p.period}</span>
              </h3>
              <p>{p.description}</p>
              <ul className="tags">
                {p.tech.map((t) => (
                  <li key={t.slug} className="tag">
                    {t.label}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section
      id="education"
      className="container"
      aria-labelledby="education-title"
    >
      <h2 className="head" id="education-title" data-reveal="words">
        <Words text="Education" />
      </h2>
      <div className="grid2">
        {education.map((e) => (
          <article key={e.id} className="ecard glass panel" data-reveal="">
            <div className="top">
              <span className="logo">
                <img src={e.logo} alt={e.logoAlt} />
              </span>
              <span className="when">{e.period}</span>
            </div>
            <div>
              <h3>{e.school}</h3>
              <p className="org">{e.program}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function StackIcon({ item }: { item: StackItem }) {
  if (item.icon) {
    return (
      <svg
        className="ic"
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="currentColor"
      >
        <path d={item.icon} />
      </svg>
    );
  }
  return (
    <span className="ic mono" aria-hidden="true">
      {item.mono}
    </span>
  );
}

function StackSection() {
  return (
    <section id="stack" className="container" aria-labelledby="stack-title">
      <h2 className="head" id="stack-title" data-reveal="words">
        <Words text="Stack" />
      </h2>
      <ul className="sr-only">
        {stack.map((c) => (
          <li key={c.category}>
            {c.category}: {c.items.map((i) => i.label).join(", ")}
          </li>
        ))}
      </ul>
      <div className="belts" aria-hidden="true" data-reveal="">
        {stackBelts.map((row, r) => {
          const pills = row.map((item) => (
            <li
              key={item.label}
              className="pill glass"
              style={
                { "--brand": item.brand ?? "var(--text)" } as CSSProperties
              }
            >
              <StackIcon item={item} />
              <span>{item.label}</span>
            </li>
          ));
          // two identical tracks make the loop seamless; screen readers get the list above instead
          return (
            <div key={r} className={r ? "belt rev" : "belt"}>
              <ul className="track">{pills}</ul>
              <ul className="track" aria-hidden="true">
                {pills}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** Splits a line into words so the scroll reveal can raise them one after another. */
function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="w" style={{ "--wi": i } as CSSProperties}>
            {w}
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

const SOCIALS = [
  { label: "GitHub", href: siteConfig.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: siteConfig.linkedin, Icon: LinkedInIcon },
  { label: "X", href: siteConfig.x, Icon: XIcon },
  { label: "Instagram", href: siteConfig.instagram, Icon: InstagramIcon },
];

function Footer() {
  return (
    <footer className="site-foot" id="connect">
      <div className="container">
        <div className="connect-row">
          <h2 className="head connect" data-reveal="words">
            <Words text="Let's connect" />
          </h2>
          {/* the links sit in one glass capsule, the nav's material, like a dock */}
          <div className="dock glass" data-reveal="">
            <ul className="dock-icons">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a className="soc" href={href} aria-label={label} title={label} {...external}>
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="fine" data-reveal="" data-reveal-with=".connect">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}

function ExperienceDialogs() {
  return (
    <>
      {experiences.map((x) => (
        <dialog key={x.id} className="detail" id={`d-${x.id}`}>
          <div className="detail-panel glass panel">
            <div className="detail-top">
              <span className="logo">
                <img src={x.logo} alt="" />
              </span>
              <div>
                <h3>{x.role}</h3>
                <p className="meta">
                  {x.company} · {x.period}
                </p>
              </div>
              <button className="x" type="button" data-close aria-label="Close">
                <CloseIcon />
              </button>
            </div>
            <div className="detail-body">
              <ul className="bullets">
                {x.highlights.map((h) => (
                  <li key={h}>{withFigures(h)}</li>
                ))}
              </ul>
              {x.tech.length > 0 && (
                <ul className="tags">
                  {x.tech.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </dialog>
      ))}
    </>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <StackSection />
      </main>
      <Footer />
      <ExperienceDialogs />
      <div className="toast glass" id="toast" role="status" aria-live="polite">
        <CheckIcon />
        <span id="toast-text" />
      </div>
      <Enhancements />
    </>
  );
}
