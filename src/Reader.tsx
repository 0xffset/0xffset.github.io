import catalog from "./publications/publications.json";
import { useState } from "react";
import { texToHtml, type Lang } from "./latex";
import { posts, notes, isSample, postTitle, noteTitle } from "./content";

const Bi = ({ es, en }: { es: string; en: string }) => (
  <>
    <span className="es">{es}</span>
    <span className="en">{en}</span>
  </>
);
const Sample = () => (
  <span className="bdg">
    <Bi es="ejemplo" en="sample" />
  </span>
);

export function PostList({ lang }: { lang: Lang }) {
  return (
    <div className="pg">
      <h1>
        <Bi es="Publicaciones" en="Posts" />
      </h1>
      {!posts.some((p) => !p.publication) && (
        <p className="empty">
          <Bi
            es="Aún no hay posts. Agrega un .tex en src/posts/."
            en="No posts yet. Add a .tex file to src/posts/."
          />
        </p>
      )}
      {posts
        .filter((p) => !p.publication)
        .map((p) => (
          <div className="po" key={p.slug}>
            <div className="h">
              <span>
                <a href={`#/posts/${p.slug}`}>
                  {postTitle(p.src, lang, p.slug)}
                </a>
                {isSample(p.slug) && <Sample />}
              </span>
              <span className="d">{p.date}</span>
            </div>
          </div>
        ))}
    </div>
  );
}

export function PostView({ slug, lang }: { slug: string; lang: Lang }) {
  const p = posts.find((x) => x.slug === slug);
  if (!p)
    return (
      <p className="empty">
        <a href="#/posts">← Posts</a>
      </p>
    );

  const currentTexSrc = p.src[lang];

  const r = texToHtml(currentTexSrc, lang);

  return (
    <div className="pg">
      <a className="back" href={p.publication ? "#/publications" : "#/posts"}>
        ←{" "}
        {p.publication ? (
          <Bi es="Publicaciones" en="Publications" />
        ) : (
          <Bi es="Todos los posts" en="All posts" />
        )}
      </a>
      <div className="rdr">
        <div className="rtt">{r.title}</div>
        <div className="rm">
          {" "}
          <Bi es="Publicado" en="Posted" /> · {r.date}
        </div>
        <div dangerouslySetInnerHTML={{ __html: r.html }} />
      </div>
    </div>
  );
}

export function Notes() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="pg">
      <h1>
        <Bi es="Notas manuscritas" en="Handwritten notes" />
      </h1>
      <p className="sub2">
        <Bi
          es="Apuntes de matemáticas escritos a mano. Toca una hoja para verla completa."
          en="Handwritten math notes. Tap a sheet to view it full size."
        />
      </p>
      {notes.length === 0 && (
        <p className="empty">
          <Bi
            es="Aún no hay notas. Agrega imágenes en src/notes/."
            en="No notes yet. Add images to src/notes/."
          />
        </p>
      )}
      <div className="ng">
        {notes.map((n, i) => (
          <button
            key={n.url}
            className={"nt" + (isSample(n.slug) ? " ph" : "")}
            onClick={() => setOpen(n.url)}
          >
            <img src={n.url} alt={noteTitle(n.slug)} loading="lazy" />
            <span className="cap">
              <span className="es">
                Nota {i + 1}. {noteTitle(n.slug)}
              </span>
              <span className="en">
                Note {i + 1}. {noteTitle(n.slug)}
              </span>
              <i>{n.date}</i>
            </span>
          </button>
        ))}
      </div>
      {open && (
        <div
          id="lbx"
          className="o"
          onClick={() => setOpen(null)}
          onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
        >
          <img src={open} alt="" />
        </div>
      )}
    </div>
  );
}

const documents = import.meta.glob<string>("./{articles,books}/*.pdf", {
  query: "?url",
  import: "default",
  eager: true,
});

function pdfs(section: string) {
  return Object.entries(documents)
    .filter(([path]) => path.startsWith("./" + section + "/"))
    .map(([path, href]) => {
      const name = path.split("/").pop()!.slice(0, -4);
      const date = name.match(/^(\d{4}(?:-\d{2}){0,2})-/);
      const title = name.slice(date?.[0].length ?? 0).replace(/[-_]/g, " ");
      return { title, date: date?.[1] ?? "", href, format: "PDF" };
    });
}

function Entries({ items }: { items: ReturnType<typeof pdfs> }) {
  if (!items.length)
    return (
      <p className="empty">
        <Bi es="Sin títulos por ahora." en="No titles yet." />
      </p>
    );
  return (
    <>
      {items
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((item) => (
          <div className="library" key={item.href}>
            <div>
              <a href={item.href}>{item.title}</a>
              <small>{item.format}</small>
            </div>
            {item.date && <time className="d">{item.date}</time>}
          </div>
        ))}
    </>
  );
}

type LocalText = string | { es?: string; en?: string };
type Publication = {
  id: string;
  date: string;
  title: LocalText;
  authors: string[];
  venue?: LocalText;
  links?: Record<string, string>;
  generateBibtex?: boolean;
};

const publications: Publication[] = catalog;
const items = [...publications].sort((a, b) => b.date.localeCompare(a.date));
const years = Array.from(new Set(items.map((item) => item.date.slice(0, 4))));

function PublicationEntry({ item, lang }: { item: Publication; lang: Lang }) {
  const local = (value?: LocalText) =>
    typeof value === "string"
      ? value
      : value?.[lang] || value?.es || value?.en || "";
  const title = local(item.title);
  const links = Object.entries(item.links ?? {}).filter(([, url]) =>
    /^(https?:\/\/|#\/)/i.test(url),
  );
  const bib = [
    "@misc{" + item.id + ",",
    "  title = {{" + title + "}},",
    "  author = {" + item.authors.join(" and ") + "},",
    "  year = {" + item.date.slice(0, 4) + "}",
    "}",
  ].join("\n");
  const date =
    item.date.length === 10
      ? new Date(item.date + "T00:00:00").toLocaleDateString(
          lang === "es" ? "es" : "en-US",
          { dateStyle: "long" },
        )
      : item.date;
  return (
    <article>
      <strong>{title}</strong>
      <div>
        <strong>{item.authors[0]}</strong>
        {item.authors.slice(1).map((author) => ", " + author)}
      </div>
      <div>
        <em>
          {local(item.venue) && local(item.venue) + ". "}
          <time dateTime={item.date}>{date}</time>
        </em>
      </div>
      {links.map(([label, url]) => (
        <div key={label}>
          [
          <a href={url}>
            {label === "ficha" && lang === "en" ? "entry" : label}
          </a>
          ]
        </div>
      ))}
      {item.generateBibtex && !links.some(([key]) => key === "bibtex") && (
        <div>
          [
          <a
            download={item.id + ".bib"}
            href={
              "data:application/x-bibtex;charset=utf-8," +
              encodeURIComponent(bib)
            }
          >
            bibtex
          </a>
          ]
        </div>
      )}
    </article>
  );
}

export function Publications({
  lang,
  preview = false,
}: {
  lang: Lang;
  preview?: boolean;
}) {
  return (
    <section className="publications">
      <h2 id="publications">
        <Bi es="Publicaciones" en="Publications" />
      </h2>
      {!items.length && <Bi es="Sin títulos por ahora." en="No titles yet." />}
      {years.map((year) => (
        <div key={year}>
          <h3>{year}</h3>
          {items
            .filter((item) => item.date.startsWith(year))
            .map((item) => (
              <PublicationEntry key={item.id} item={item} lang={lang} />
            ))}
        </div>
      ))}
      {preview && (
        <a href="#/publications">
          <Bi es="Todas las publicaciones" en="All publications" /> →
        </a>
      )}
    </section>
  );
}

export function Latest({ lang }: { lang: Lang }) {
  const articles = posts
    .filter((p) => !p.publication && !isSample(p.slug))
    .map((p) => ({
      date: p.date,
      href: "#/posts/" + p.slug,
      title: postTitle(p.src, lang, p.slug),
      format: "Post",
    }));
  return (
    <>
      <Publications lang={lang} preview />
      <h2 id="articles">
        <Bi es="Artículos técnicos" en="Technical Articles" />
      </h2>
      <Entries items={[...pdfs("articles"), ...articles]} />
      <p className="more">
        <a href="#/posts">
          <Bi es="Todos los posts" en="All posts" /> →
        </a>{" "}
        ·{" "}
        <a href="#/notes">
          <Bi es="Notas manuscritas" en="Handwritten notes" /> →
        </a>
      </p>
      <h2 id="books">
        <Bi es="Libros" en="Books" />
      </h2>
      <Entries items={pdfs("books")} />
    </>
  );
}
