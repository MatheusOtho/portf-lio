import data from "./data.json";
import type { collect } from "../scripts/manifest.mjs";
const { stack, education, jobs, certs, projects, media } =
  data as unknown as ReturnType<typeof collect>;
export const titles = [
  "Estudante de Segurança Cibernética e ADS",
  "Cybersecurity & Systems Analysis Student",
];
const mail = "matheusotho@gmail.com";
const socials = [
  ["GitHub", "https://github.com/MatheusOtho"],
  ["LinkedIn", "https://www.linkedin.com/in/matheus-otho"],
  ["WhatsApp", "https://wa.me/5511999152699"],
];
const sections = [
  ["home", "Início", "Home"],
  ["about", "Sobre mim", "About me"],
  ["skills", "Stack", "Skills"],
  ["education", "Formação", "Education"],
  ["experience", "Carreira", "Experience"],
  ...(projects.length ? [["projects", "Projetos", "Projects"]] : []),
  ["certifications", "Certificados", "Certificates"],
  ["contact", "Contato", "Contact"],
];
const paths = {
  arrow: "M5 19 19 5M6 5h13v13",
  down: "M12 3v18m-7-7 7 7 7-7",
  menu: "M2 8h20M8 16h14",
  terminal: "m4 6 6 6-6 6m9 0h7",
  close: "M5 5l14 14M19 5 5 19",
  copy: "M8 8h12v13H8zM4 16H3V3h12v1",
  LinkedIn:
    "M3 9h4v12H3zM3 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0M11 21V9h4v2c1-3 6-3 6 2v8h-4v-7q-2-3-2 1v6z",
  GitHub:
    "M9 22v-4c-4 1-4-2-6-2m12 6v-4q0-1-1-2c7-1 8-6 5-10l-.2-4-4 2q-3-1-6 0L5 2v4c-3 4-2 9 5 10l-1 2",
  pin: "M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
};
function Icon({ id }: { id: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[id]} />
    </svg>
  );
}
function months(v: string) {
  return Number(v.slice(0, 4)) * 12 + Number(v.slice(5)) - 1;
}
const stamp = (v: string) => v.split("-").reverse().join("/");
export default function Portfolio({ en }: { en: boolean }) {
  const i = en ? 1 : 0,
    t = (pt: string, eng: string) => (en ? eng : pt);
  const available = t("Disponível para estágio", "Open to internships");
  const cv = [t("pt", "en"), t("en", "pt")].find((x) =>
    media.includes("resumes/resume-" + x + ".pdf"),
  );
  const resume = cv && (
    <a className="resume" href={"/resumes/resume-" + cv + ".pdf"}>
      {t("Currículo", "Resume")} ({cv.toUpperCase()}) ↗
    </a>
  );
  const levels = [
    t("Estudando", "Studying"),
    t("Básico", "Basic"),
    t("Intermediário", "Intermediate"),
    t("Avançado", "Advanced"),
    t("Básico em estudo", "Basic, studying"),
  ];
  const heading = (id: string) => (
    <h2>{sections.find((a) => a[0] === id)?.[i + 1]}</h2>
  );
  const nav = sections.map((a) => (
    <a key={a[0]} href={"#" + a[0]}>
      {a[i + 1]}
    </a>
  ));
  const all = t("Todos", "All");
  const tags = t(
    "Engenharia de Software|DevSecOps|GRC|Auditoria de TI|Controles Internos",
    "Software Engineering|DevSecOps|GRC|IT Audit|Internal Controls",
  );
  const close = (
    <button data-close="" aria-label={t("Fechar", "Close")}>
      <Icon id="close" />
    </button>
  );
  const software = t("Engenharia de Software", "Software Engineering");
  const filterLabels = [t("Área", "Area"), t("Ano", "Year"), t("Tipo", "Type")];
  const filters = [
    certs.map((c) => c[3][i]),
    certs.map((c) => c[2].slice(0, 4)),
    certs.map((c) =>
      media.some((m) => m.includes("/" + c[0].toLowerCase() + "."))
        ? t("Com documento", "With document")
        : t("Registro", "Record"),
    ),
  ];
  return (
    <>
      <a className="skip" href="#about">
        {t("Pular apresentação", "Skip presentation")}
      </a>
      <header>
        <a href="#home" aria-label="Matheus Otho">
          <img src="/mo.svg" width="62" height="62" alt="MO" />
        </a>
        <div className="tools">
          {resume}
          <button data-open="palette" aria-label={t("Comandos", "Commands")}>
            <Icon id="terminal" />
            <kbd>Ctrl K</kbd>
          </button>
          <a
            id="lang"
            href={t("/en", "/pt")}
            aria-label={t("Switch to English", "Mudar para português")}
          >
            <b>PT</b> / <b>EN</b>
          </a>
          <button data-open="menu">
            Menu <Icon id="menu" />
          </button>
        </div>
      </header>
      <aside>
        {sections.map((a) => (
          <a
            key={a[0]}
            href={"#" + a[0]}
            aria-label={a[i + 1]}
            title={a[i + 1]}
          />
        ))}
      </aside>
      <main>
        <section id="home">
          <div className="art" aria-hidden="true">
            <canvas width="1000" height="1000" />
            <span>+</span>
            <span>+</span>
            <span>+</span>
            <span>+</span>
          </div>
          <div className="hero">
            <small className="status">{available}</small>
            <h1>
              Matheus
              <br />
              Otho<span>.</span>
            </h1>
            <h3>{titles[i]}</h3>
            <p>
              {tags.split("|").map((x) => (
                <span key={x}>{x}</span>
              ))}
            </p>
            <div className="actions flex-wrap">
              <a className="cta" href="#contact">
                {t("Entrar em contato", "Get in touch")} <Icon id="arrow" />
              </a>
              {projects.length > 0 && (
                <a href="#projects">{t("Projetos", "Projects")} ↓</a>
              )}
              {socials.slice(0, 2).map(([name, url]) => (
                <a className="social" key={name} href={url} aria-label={name}>
                  <Icon id={name as "GitHub" | "LinkedIn"} />
                </a>
              ))}
            </div>
          </div>
          <footer>
            <a href="#about">
              <Icon id="down" />
              {t("Role para explorar", "Scroll to explore")}
            </a>
            <span>
              <Icon id="pin" />
              Itapecerica da Serra, SP · {t("Brasil", "Brazil")}
            </span>
          </footer>
        </section>
        <section id="about">
          <figure>
            <img
              src={
                media.includes("images/profile.webp")
                  ? "/images/profile.webp"
                  : "/mo.svg"
              }
              alt="Matheus Otho"
            />
          </figure>
          <div>
            {heading("about")}
            <p>
              {t(
                "Estudo Segurança Cibernética na FIAP e Análise e Desenvolvimento de Sistemas na UniFECAF. Minha experiência no setor financeiro despertou meu interesse pelos processos que sustentam a tecnologia. Busco um estágio em que eu possa contribuir para desenvolver software seguro, automatizar processos ou avaliar riscos e controles de TI.",
                "I study Cybersecurity at FIAP and Systems Analysis and Development at UniFECAF. My experience in finance shaped my interest in the processes behind technology. I’m looking for an internship where I can contribute to secure software development, process automation or IT risk and control assessments.",
              )}
            </p>
            <div className="about-links">
              <strong>{t("Inglês intermediário", "Intermediate English")}</strong>
              {resume}
            </div>
          </div>
        </section>
        <section id="skills">
          {heading("skills")}
          <div className="bento">
            {stack.map(([n, ...groups]) => (
              <article key={n[i]} tabIndex={0}>
                <h3>{n[i]}</h3>
                {groups.map(([level, ...items]) => (
                  <div key={level}>
                    <small>{levels[level]}</small>
                    <p>
                      {items
                        .map((x) => x.split("|")[i] || x.split("|")[0])
                        .join(" · ")}
                    </p>
                  </div>
                ))}
              </article>
            ))}
          </div>
        </section>
        <section id="education">
          {heading("education")}
          <div className="degrees">
            {education.map(([name, course, mode, start, end]) => (
              <article key={name}>
                <div className="institution">
                  {media.includes("images/" + name.toLowerCase() + ".webp") ? (
                    <img src={"/images/" + name.toLowerCase() + ".webp"} alt={name} />
                  ) : <strong>{name}</strong>}
                </div>
                <h3>{course[i]}</h3>
                <p>{mode[i]} · {t("Em curso", "In progress")}</p>
                <small>
                  {stamp(start)} — {stamp(end)} {t("(previsão)", "(expected)")}
                </small>
                {start.length === 7 && end.length === 7 && (
                  <progress
                    aria-label={course[i]}
                    data-start={months(start)}
                    max={months(end) - months(start) + 1}
                    value={0}
                  />
                )}
              </article>
            ))}
          </div>
        </section>
        <section id="experience">
          {heading("experience")}
          {jobs.map(([name, role, start, end, body]) => (
            <details key={name} open>
              <summary>
                <small>
                  {stamp(start)} — {stamp(end) || t("atual", "present")} ·{" "}
                  <span
                    data-from={months(start)}
                    data-to={end ? months(end) : ""}
                  />
                </small>
                <h3>{role[i]}</h3>
                {name}
              </summary>
              <p>{body[i]}</p>
            </details>
          ))}
        </section>
        {projects.length > 0 && (
          <section id="projects">
            {heading("projects")}
            <div className="filters">
              <select aria-label={t("Tipo", "Type")}>
                <option value="">{all}</option>
                <option value="Lab">Labs</option>
                <option value="Case Study">
                  {t("Estudos de caso", "Case Studies")}
                </option>
              </select>
            </div>
            {[true, false].map((f) => (
              <div key={String(f)} className={f ? "track" : "bento"}>
                {projects.map(
                  (p, j) =>
                    p.featured === f && (
                      <article key={j} data-kind={p.type}>
                        {p.media && (
                          <img src={"/" + p.media} alt={p.title[i]} />
                        )}
                        <button data-open={"project" + j}>
                          {p.title[i]} ↗
                        </button>
                        <dialog id={"project" + j} aria-label={p.title[i]}>
                          {close}
                          <h2>{p.title[i]}</h2>
                          {p.media && (
                            <img src={"/" + p.media} alt={p.title[i]} />
                          )}
                          {t(
                            "Problema|Solução|Arquitetura|Segurança|Resultados",
                            "Problem|Solution|Architecture|Security|Results",
                          )
                            .split("|")
                            .map((x, k) => (
                              <div key={x}>
                                <h3>{x}</h3>
                                <div
                                  dangerouslySetInnerHTML={{
                                    __html: p.parts[i * 5 + k],
                                  }}
                                />
                              </div>
                            ))}
                          {p.github && <a href={p.github}>GitHub ↗ </a>}
                          {p.link && (
                            <a href={p.link}>{t("Visitar", "Visit")} ↗</a>
                          )}
                        </dialog>
                      </article>
                    ),
                )}
              </div>
            ))}
          </section>
        )}
        <section id="certifications">
          {heading("certifications")}
          <div className="filters">
            <input
              type="search"
              aria-label={t("Pesquisar", "Search")}
              placeholder={t("Pesquisar", "Search")}
            />
            {filters.map((arr, k) => (
              <select key={k} aria-label={filterLabels[k]}>
                <option value="">{filterLabels[k]}</option>
                {Array.from(new Set((k === 0 ? [...arr, software] : arr).filter(Boolean))).map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            ))}
            <button id="view">{t("Carrossel", "Carousel")}</button>
          </div>
          <small role="status">
            <output>{certs.length}</output> / {certs.length}
          </small>
          <div className="cards">
            {certs.map(([issuer, title, date, area], j) => {
              const file = media.find((m) =>
                m.startsWith("certificates/" + issuer.toLowerCase() + "."),
              );
              return (
                <article
                  key={issuer}
                  data-filter={filters.map((a) => a[j]).join("|")}
                >
                  <small>{area[i]}</small>
                  <h3>{title[i]}</h3>
                  {issuer} {date && " · " + stamp(date)}
                  {file && (
                    <>
                      <button data-open={"doc" + j}>
                        {t("Ver", "View")} ↗
                      </button>
                      <dialog id={"doc" + j} aria-label={title[i]}>
                        {close}
                        <a href={"/" + file}>{title[i]} ↗</a>
                        {file.endsWith(".pdf") ? (
                          <iframe
                            loading="lazy"
                            title={title[i]}
                            src={"/" + file}
                          />
                        ) : (
                          <img alt={title[i]} src={"/" + file} />
                        )}
                      </dialog>
                    </>
                  )}
                </article>
              );
            })}
            {!filters[0].includes(software) && (
              <div className="software-area" data-area={software}>
                <small>{software}</small>
                <p>{t("Nenhum certificado registrado nesta área.", "No certificates listed in this area.")}</p>
                <a href="#skills">{t("Ver tecnologias da Stack", "Explore technical skills")} ↗</a>
              </div>
            )}
          </div>
        </section>
        <section id="contact">
          <small className="status">{available}</small>
          <h2>{t("Vamos conversar?", "Let’s talk.")}</h2>
          <div className="actions">
            <a href={"mailto:" + mail}>{mail}</a>
            <button id="copy" aria-label={t("Copiar e-mail", "Copy email")}>
              <Icon id="copy" />
            </button>
          </div>
          <output aria-live="polite" />
          <div className="links">
            {socials.map(([name, url]) => (
              <a key={name} href={url}>
                {name}
                <Icon id="arrow" />
              </a>
            ))}
          </div>
          <footer>
            <span>
              São Paulo · <time />
            </span>
            <a href="#home">{t("Voltar ao início", "Back to top")} ↑</a>
          </footer>
        </section>
      </main>
      <dialog id="menu" aria-label="Menu">
        {close}
        <nav>{nav}</nav>
        <div>
          {resume}
          <button data-open="palette">
            Ctrl / ⌘ K · {t("Comandos", "Commands")}
          </button>
          <button data-open="terminal">Terminal</button>
          <label>
            <input type="checkbox" id="reduce" />{" "}
            {t("Reduzir movimento", "Reduce motion")}
          </label>
          <label>
            <input id="dev" type="checkbox" /> Dev Mode
          </label>
          <label>
            <input id="grid" type="checkbox" /> Grid
          </label>
          <label>
            <input id="outline" type="checkbox" /> {t("Contornos", "Outlines")}
          </label>
          <small>Esc · {t("Fechar", "Close")}</small>
        </div>
      </dialog>
      <dialog id="palette" aria-label={t("Comandos", "Commands")}>
        {close}
        <input
          type="search"
          placeholder={t("Ir para…", "Go to…")}
          aria-label={t("Buscar seção", "Find section")}
        />
        {nav}
        {resume}
        <button data-open="terminal">Terminal</button>
      </dialog>
      <dialog id="terminal" aria-label="Terminal">
        {close}
        <pre aria-live="polite" />
        <form>
          <label>
            mo &gt;{" "}
            <input
              autoComplete="off"
              spellCheck="false"
              aria-label={t("Comando", "Command")}
            />
          </label>
        </form>
      </dialog>
      <div id="stats" hidden />
      <dialog id="intro" aria-label={t("Introdução", "Introduction")}>
        <canvas width="500" height="280" />
        <strong>Matheus Otho</strong>
        <button data-close="">{t("Pular", "Skip")} ↗</button>
      </dialog>
    </>
  );
}
