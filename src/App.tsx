import { useEffect, useState } from "react";
import type { Lang } from "./latex";
import { About, CvMid, Education, News, Teaching } from "./Cv";
import { PostList, PostView, Notes, Latest, Publications } from "./Reader";

import Lorenz from "./simulations/lorenz";
import Life from "./simulations/life";
import Quantum from "./simulations/quantum";
import Ode from "./simulations/ode";
import { Trapezoids, Fourier, Logistic } from "./Experiments";
import TornelliSharkAlgorithm from "./simulations/TornelliSharksAlgorithm";

const useHash = () => {
  const get = () => {
    const route = location.hash.replace(/^#\/?/, "");
    if (route === "figures") return "simulations/life";
    if (route === "quantum" || route === "ode") return "simulations/" + route;
    return route;
  };
  const [h, setH] = useState(get);
  useEffect(() => {
    const f = () => {
      setH(get());
    };
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  useEffect(() => {
    const target = document.getElementById(h);
    if (target && h !== "publications") target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [h]);
  return h;
};

function Simulations({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const items = [
    {
      slug: "lorenz",
      title: es ? "Atractor de Lorenz" : "Lorenz attractor",
      view: <Lorenz />,
    },
    {
      slug: "life",
      title: es ? "Juego de la vida" : "Game of Life",
      view: <Life />,
    },
    {
      slug: "quantum",
      title: es ? "Computación cuántica" : "Quantum computing",
      view: <Quantum lang={lang} />,
    },
    {
      slug: "ode",
      title: es ? "EDO · Solución particular" : "ODE · Particular solution",
      view: <Ode lang={lang} />,
    },
    {
      slug: "trapezoids",
      title: es
        ? "Integración · Regla del trapecio"
        : "Integration · Trapezoidal rule",
      view: <Trapezoids lang={lang} />,
    },
    {
      slug: "fourier",
      title: es ? "Series de Fourier" : "Fourier series",
      view: <Fourier lang={lang} />,
    },
    {
      slug: "logistic",
      title: es
        ? "Mapa logístico · Del equilibrio al caos"
        : "Logistic map · From equilibrium to chaos",
      view: <Logistic lang={lang} />,
    },
    {
      slug: "tornelli-sharks-algorithm",
      title: es
        ? "Algoritmo Tornelli-Sharks"
        : "Tornelli-Sharks Algorithm",
      view: <TornelliSharkAlgorithm lang={lang} />,
    },
  ];
  return (
    <div className="pg simulations">
      <h1>{es ? "Simulaciones" : "Simulations"}</h1>
      <nav aria-label={es ? "Índice de simulaciones" : "Simulation index"}>
        {items.map(({ slug, title }) => (
          <a key={slug} href={"#/simulations/" + slug}>
            {title}
          </a>
        ))}
      </nav>
      {items.map(({ slug, title, view }) => (
        <section key={slug} id={"simulations/" + slug}>
          <h2>{title}</h2>
          {view}
          <a href="#/simulations">
            ↑ {es ? "Volver al índice" : "Back to index"}
          </a>
        </section>
      ))}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const s = localStorage.getItem("lg") as Lang | null;
    return s || (navigator.language.slice(0, 2) === "es" ? "es" : "en");
  });
  useEffect(() => {
    document.body.className = lang;
    document.documentElement.lang = lang;
    localStorage.setItem("lg", lang);
  }, [lang]);
  const [page, arg] = useHash().split("/");
  const nav = (p: string, es: string, en: string) => (
    <a
      href={p ? `#/${p}` : "#/"}
      aria-current={page === p ? "location" : undefined}
      className={page === p ? "on" : ""}
    >
      <span className="es">{es}</span>
      <span className="en">{en}</span>
    </a>
  );
  return (
    <main className={page === "publications" ? "publications-page" : undefined}>
      <div className="lg">
        {(["es", "en"] as Lang[]).map((l, i) => (
          <span key={l}>
            {i > 0 && "/"}
            <button
              className={lang === l ? "on" : ""}
              onClick={() => setLang(l)}
            >
              {l.toUpperCase()}
            </button>
          </span>
        ))}
      </div>
      <nav
        className="top"
        aria-label={lang === "es" ? "Navegación principal" : "Main navigation"}
      >
        {nav("", "Inicio", "Home")}
        {nav("posts", "Posts", "Posts")}
        {nav("notes", "Notas", "Notes")}
        {nav("simulations", "Simulaciones", "Simulations")}
        {nav("publications", "Publicaciones", "Publications")}
        {nav("articles", "Artículos técnicos", "Technical Articles")}
        {nav("books", "Libros", "Books")}
        {nav("experience", "Experiencia", "Experience")}
        {nav("projects", "Proyectos", "Projects")}
        {nav("news", "Novedades", "News")}
        {nav("education", "Formación", "Education")}
        {nav("teaching", "Enseñanza", "Teaching")}
        {nav("awards", "Reconocimientos", "Awards")}
        {nav("tools", "Herramientas", "Toolkit")}
        {nav("links", "Enlaces", "Links")}
      </nav>
      <header>
        <div className="sub">
          <span className="es">
            Software, matemáticas, investigación e ingeniería de datos
          </span>
          <span className="en">
            Software, Mathematics, Research &amp; Data Engineering
          </span>
        </div>
        <h1 className="wordmark">
          <span>0x</span>ffset
        </h1>
      </header>
      {page === "publications" ? (
        <Publications lang={lang} />
      ) : page === "posts" ? (
        arg ? (
          <PostView slug={arg} lang={lang} />
        ) : (
          <PostList lang={lang} />
        )
      ) : page === "notes" ? (
        <Notes />
      ) : page === "simulations" ? (
        <Simulations lang={lang} />
      ) : (
        <>
          <About />
          <div id="lorenz">
            <Lorenz />
          </div>
          <CvMid />
          <News />
          <Latest lang={lang} />
          <Teaching />
          <Education />
        </>
      )}
      <footer>
        <div className="footer-copyright">
          © {new Date().getFullYear()} -{" "}
          <strong className="wordmark-footer">0x</strong>ffset
        </div>
        <span className="en">Last update December 2026</span>
        <a href="#/" onClick={() => window.scrollTo(0, 0)}>
          ↑ {lang === "es" ? "Inicio" : "Home"}
        </a>
      </footer>
    </main>
  );
}
