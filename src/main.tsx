import {
  useEffect,
  useState,
  useRef,
  useLayoutEffect,
  createContext,
  useContext,
} from "react";
import { createRoot } from "react-dom/client";
import {
  Network,
  ScrollText,
  MapPinned,
  Images,
  Lightbulb,
  Globe2,
  Mail,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  UserRound,
  UsersRound,
  Layers3,
  Maximize,
  Minus,
  Plus,
  MapPin,
  CalendarDays,
  ArrowUpRight,
  ArrowRight,
  X,
  Search,
  Heart,
  BookOpen,
  ZoomIn,
  ExternalLink,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/source-serif-4";
import {
  people,
  branches,
  familyReports,
  labels,
  events,
  questions,
  places,
  photos,
  sources,
  categories,
  type Person,
  type Lang,
  type Label,
} from "./catalog";
import redacted from "./redacted.json";
import { mapPosition } from "./map";
import { defaultLang, languages, locales, origin, pageMeta } from "./seo";
import "./style.css";

const contactEmail = "aksenenokdanil@gmail.com";
const tabs = {
  tree: Network,
  time: ScrollText,
  docs: Images,
  map: MapPinned,
  questions: Lightbulb,
};
type Tab = keyof typeof tabs;
const defaults = ["piotr", "jan", "walenty"];
const Context = createContext<Lang>(defaultLang);
function useCopy() {
  const lang = useContext(Context);
  const l = (k: keyof typeof labels) => labels[k][lang];
  const fmt = (s: string) =>
    s.length === 4
      ? s
      : new Intl.DateTimeFormat(lang, {
          year: "numeric",
          month: "long",
          day: s.length > 7 ? "numeric" : undefined,
          timeZone: "UTC",
        }).format(new Date(s));
  const spelling = (value: string | Label, locale = lang) =>
    typeof value === "string" ? value : value[locale];
  return { l, lang, fmt, spelling };
}
const photo = (n: number, full = false) =>
  "./photos/" + n + (full ? ".jpg" : ".webp");
function read() {
  const [page, id] = location.hash.slice(1).split("/");
  return { tab: (Object.hasOwn(tabs, page) ? page : "tree") as Tab, id };
}
function Links({ refs }: { refs: number[] }) {
  return (
    <div className="links">
      {refs.map((n) => (
        <a key={n} href={sources[n][1]} target="_blank" rel="noreferrer">
          {sources[n][0]} <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  );
}
function Photos({ nums, open }: { nums: number[]; open: (n: number) => void }) {
  const { lang } = useCopy();
  return (
    <div className="thumbs">
      {nums.map((n) => (
        <button key={n} onClick={() => open(n)} title={photos[n - 1][lang]}>
          <img loading="lazy" src={photo(n)} alt={photos[n - 1][lang]} />
          <span>№ {n}</span>
        </button>
      ))}
    </div>
  );
}
type Open = { open: (n: number) => void };
function Avatar({ p }: { p: Person }) {
  if (p.id === "piotr") return <span className="face piotr" />;
  return (
    <span className={"face " + (p.female ? "rose" : "sage")}>
      <svg viewBox="0 0 42 42" aria-hidden="true">
        <path
          fill="currentColor"
          d={
            p.female
              ? "M5 42Q5 32 14 31L17 29V26Q13 23 13 19C6 19 6 11 12 11C13 4 25 3 28 10L28 15L31 19L29 20Q30 26 24 25L24 29L27 31Q36 32 37 42Z"
              : "M3 42Q4 33 14 31L16 26L16 24Q12 21 12 15Q10 5 21 5Q27 5 30 9L28 11V15L31 19L29 20Q30 26 24 25L24 28L28 32Q39 34 39 42Z"
          }
        />
      </svg>
    </span>
  );
}
function Profile({ p, open }: { p: Person } & Open) {
  const { l, lang, fmt, spelling } = useCopy();
  const alias = spelling(p.alias ?? "");
  const relatives: [string, "father" | "mother" | "son"][] = [];
  for (const { father, mother, son } of familyReports) {
    if (p.id === son) {
      relatives.push([father, "father"]);
      if (mother) relatives.push([mother, "mother"]);
    } else if (p.id === father || p.id === mother) {
      relatives.push([son, "son"]);
    }
  }
  return (
    <aside className="panel profile" id="profile">
      <div className="person-top">
        <Avatar p={p} />
        <div>
          <h2>
            {spelling(p.name)}
            <br />
            {spelling(p.last)}
          </h2>
          <small>{l(p.role)}</small>
        </div>
      </div>
      {(p.born || p.dates || p.place) && (
        <div className="facts">
          {(p.born || p.dates) && (
            <span>
              <CalendarDays />
              {p.born ? fmt(p.born) : p.dates}
            </span>
          )}
          {p.place && (
            <span>
              <MapPin />
              {p.place}
            </span>
          )}
        </div>
      )}
      <p>{p.info[lang]}</p>
      {(p.id === "adam" || p.id === "jan") && (
        <a className="kinship-note" href="#questions">
          <b>
            {l("possible")} <ArrowRight size={14} />
          </b>
          {l("alternatives")}
        </a>
      )}
      {p.id === "piotr" && (
        <button className="portrait-note" onClick={() => open(2)}>
          {l("portrait")}
        </button>
      )}
      {p.docs.length > 0 && (
        <>
          <h3>
            {l("docs")} <em>{p.docs.length}</em>
          </h3>
          <Photos nums={p.docs.slice(0, 3)} open={open} />
          {p.docs.length > 3 && (
            <a className="more" href={"#docs/" + p.id}>
              {l("more")} <ArrowRight />
            </a>
          )}
        </>
      )}
      {alias && (
        <div className="aliases">
          <b>{l("surname")}</b>
          <p>{alias}</p>
        </div>
      )}
      {p.refs.length > 0 && <Links refs={p.refs} />}
      {relatives.length > 0 && (
        <div className="links">
          {relatives.map(([id, role]) => {
            const relative = people.find((person) => person.id === id)!;
            return (
              <a key={id} href={"#tree/" + id}>
                {l(role)} — {spelling(relative.name)} {spelling(relative.last)}
                <ArrowRight size={15} />
              </a>
            );
          })}
        </div>
      )}
    </aside>
  );
}
// Jan and Adam share a diagram, but the records do not establish their relationship.
function diagramPeople(person: Person) {
  return people.filter(
    (candidate) => (candidate.branch === 2) === (person.branch === 2),
  );
}
const ancestors = ["father-jan", "jan"];
const layout: Record<string, [number, number]> = {
  "father-jan": [347, 50],
  jan: [347, 148],
  adam: [347, 314],
  aniela: [501, 314],
  alfons: [67, 484],
  antoni: [186, 484],
  jozef: [305, 484],
  piotr: [424, 484],
  anna: [550, 484],
  albina: [671, 484],
  maria: [790, 484],
  genrik: [487, 653],
  halyna: [303, 653],
  liubov: [671, 653],
  serhii: [395, 822],
  inna: [211, 822],
  vitalii: [579, 822],
  danil: [303, 991],
  "father-walenty": [347, 130],
  jadwiga: [501, 130],
  walenty: [424, 328],
};
function Diagram({ p }: { p: Person }) {
  const { l, spelling } = useCopy();
  const frame = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState({ width: 852, height: 650 });
  const [zoom, setZoom] = useState(1);
  const [fit, setFit] = useState(false);
  const linked = p.branch !== 2;
  const height = linked ? 1072 : 540;
  const scale =
    Math.min(
      1.16,
      fit
        ? Math.min(viewport.width / 856, viewport.height / height)
        : Math.max(0.88, viewport.width / 856),
    ) * zoom;
  const drag = useRef<{
    x: number;
    y: number;
    left: number;
    top: number;
  } | null>(null);
  const group = diagramPeople(p);
  useLayoutEffect(() => {
    const el = frame.current!;
    const resize = new ResizeObserver(() =>
      setViewport({ width: el.clientWidth, height: el.clientHeight }),
    );
    resize.observe(el);
    return () => resize.disconnect();
  }, []);
  useLayoutEffect(() => {
    const el = frame.current!;
    const focusX =
      p.id === "piotr" && el.clientWidth < 350 && scale <= 1
        ? 390
        : layout[p.id][0];
    el.scrollLeft = focusX * scale - el.clientWidth / 2;
    el.scrollTop = layout[p.id][1] * scale - el.clientHeight / 2;
  }, [p.id, scale]);
  return (
    <div className="panel board">
      <div className="tools">
        <label className="picker">
          <Network size={17} />
          {branches[p.branch]}
          <ChevronDown size={16} />
          <select
            aria-label={l("choose")}
            value={p.branch}
            onChange={(e) => {
              location.hash = "tree/" + defaults[+e.target.value];
            }}
          >
            {branches.map((b, i) => (
              <option value={i} key={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
        <div className="zoom">
          <button
            aria-label={l("out")}
            onClick={() => setZoom(Math.max(0.5, zoom - 0.15))}
          >
            <Minus />
          </button>
          <small>{Math.round(scale * 100)}%</small>
          <button
            aria-label={l("in")}
            onClick={() => setZoom(Math.min(2.5, zoom + 0.15))}
          >
            <Plus />
          </button>
          <button
            aria-label={l("fit")}
            title={l("fit")}
            onClick={() => {
              setFit(!fit);
              setZoom(1);
            }}
          >
            <Maximize />
          </button>
        </div>
      </div>
      <div
        className={linked ? "canvas linked" : "canvas"}
        ref={frame}
        onPointerDown={(e) => {
          if (
            e.pointerType === "mouse" &&
            !(e.target as Element).closest("a")
          ) {
            const el = e.currentTarget;
            el.setPointerCapture(e.pointerId);
            drag.current = {
              x: e.clientX,
              y: e.clientY,
              left: el.scrollLeft,
              top: el.scrollTop,
            };
          }
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (d) {
            e.currentTarget.scrollLeft = d.left + d.x - e.clientX;
            e.currentTarget.scrollTop = d.top + d.y - e.clientY;
          }
        }}
        onLostPointerCapture={() => (drag.current = null)}
      >
        <div
          className="paper"
          style={{ width: 856 * scale, height: height * scale }}
        >
          <div
            className="scene"
            style={{ height, transform: "scale(" + scale + ")" }}
          >
            <svg
              width="856"
              height={height}
              fill="none"
              stroke="#90a494"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              {linked ? (
                <>
                  <path
                    data-edge="antoni-jan"
                    d="M347 50V148"
                    stroke="#48745c"
                    strokeWidth="2"
                  />
                  <path
                    data-edge="jan-adam"
                    d="M347 148V314"
                    stroke="#9e662e"
                    strokeWidth="2"
                    strokeDasharray="6 5"
                  />
                  <path d="M347 314H501M424 314V399M67 431V408Q67 399 76 399H781Q790 399 790 408V431M186 399V431M305 399V431M424 399V431M671 399V431M424 484H550M487 484V600" />
                  {familyReports.map(({ father, mother, son }) => {
                    const [x, y] = layout[father];
                    const [childX, childY] = layout[son];
                    return (
                      <g key={son} data-edge={father + "-" + son}>
                        {mother && (
                          <>
                            <path d={`M${x} ${y}H${layout[mother][0]}`} />
                            <circle cx={childX} cy={y} r="3" fill="#90a494" />
                          </>
                        )}
                        <path d={`M${childX} ${y}V${childY}`} />
                      </g>
                    );
                  })}
                </>
              ) : (
                <path d="M347 130H501M424 130V278" />
              )}
            </svg>
            {linked && (
              <a
                className="kinship"
                href="#questions"
                aria-label={
                  "Jan — Adam. " + l("possible") + ". " + l("alternatives")
                }
              >
                {l("possible")} <ArrowRight size={14} />
              </a>
            )}
            {(linked
              ? [
                  [424, 314],
                  [487, 484],
                ]
              : [[424, 130]]
            ).map(([x, y]) => (
              <i className="heart" key={y} style={{ left: x, top: y }}>
                <Heart fill="currentColor" size={11} />
              </i>
            ))}
            {group.map((q) => (
              <a
                key={q.id}
                className={
                  "node " +
                  (ancestors.includes(q.id) ? "ancestor " : "") +
                  (p.id === q.id ? "active" : "")
                }
                aria-current={p.id === q.id ? "true" : undefined}
                href={"#tree/" + q.id}
                onClick={() => {
                  if (matchMedia("(max-width: 970px)").matches)
                    requestAnimationFrame(() =>
                      document
                        .querySelector("#profile")
                        ?.scrollIntoView({ block: "start" }),
                    );
                }}
                style={{ left: layout[q.id][0], top: layout[q.id][1] }}
              >
                <Avatar p={q} />
                <strong>{spelling(q.name).split(" ")[0]}</strong>
                <small>{spelling(q.last) || l(q.role)}</small>
                {q.dates && <span className="years">{q.dates}</span>}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="guide">
        <UserRound size={15} />
        {linked ? l("hint") : l("noLink")}
      </div>
    </div>
  );
}
function Docs({ id, open }: { id?: string } & Open) {
  const { lang, l, spelling } = useCopy();
  const p = people.find((p) => p.id === id);
  const [query, Q] = useState("");
  const [type, T] = useState("all");
  const fold = (s: string) =>
    s
      .toLowerCase()
      .replaceAll("ё", "е")
      .normalize("NFD")
      .replace(/\p{M}/gu, "");
  const shown = photos.flatMap((name, i) => {
    const n = i + 1;
    const who = people.filter((p) => p.docs.includes(n));
    const words = [
      ...Object.values(name),
      ...who.flatMap((p) => [
        ...locales.flatMap((locale) => {
          const name = spelling(p.name, locale);
          const last = spelling(p.last, locale);
          return [
            name + " " + last,
            name.split(" ")[0] + " " + last,
            spelling(p.alias ?? "", locale),
          ];
        }),
        p.searchNames,
        p.place,
      ]),
      ...places.filter((a) => a.docs.includes(n)).map((a) => a.name),
      ...events.filter((e) => e[2].includes(n)).map((e) => e[0]),
      n === 16
        ? "Aleksander Kołodyński Anna Łukianiecówna · Ганна Łukianiecówna"
        : n === 18
          ? "Maria Konawka"
          : "",
    ].join(" ");
    const q = query.trim();
    return (!p || p.docs.includes(n)) &&
      (type === "all" ||
        categories[type as keyof typeof categories].includes(n)) &&
      (/^#?\d{1,2}$/.test(q)
        ? n === Number(q.replace("#", ""))
        : fold(words).includes(fold(q)))
      ? [n]
      : [];
  });
  return (
    <section>
      <div className="filters">
        <label>
          <Search size={18} />
          <input
            aria-label={l("search")}
            placeholder={l("search")}
            value={query}
            onChange={(e) => Q(e.target.value)}
          />
        </label>
        {(["all", ...Object.keys(categories)] as (keyof typeof labels)[]).map(
          (a) => (
            <button
              key={a}
              className={a === type ? "chosen" : ""}
              onClick={() => T(a)}
            >
              {l(a)}
            </button>
          ),
        )}
      </div>
      {p && (
        <a className="chip" href="#docs">
          {spelling(p.name)} {spelling(p.last)} <X size={15} />
        </a>
      )}
      {!shown.length && (
        <p>
          {l("empty")}{" "}
          <button
            onClick={() => {
              Q("");
              T("all");
              location.hash = "docs";
            }}
          >
            {l("reset")}
          </button>
        </p>
      )}
      <div className="grid">
        {shown.map((n) => (
          <button className="panel scan" key={n} onClick={() => open(n)}>
            <img src={photo(n)} loading="lazy" alt="" />
            <span>№ {String(n).padStart(2, "0")}</span>
            <strong>{photos[n - 1][lang]}</strong>
          </button>
        ))}
      </div>
      <h2>{l("external")}</h2>
      <Links refs={sources.map((_, n) => n)} />
    </section>
  );
}
function Viewer({ n, set }: { n: number; set: (n: number) => void }) {
  const { l, lang, spelling } = useCopy();
  const ref = useRef<HTMLDialogElement>(null);
  const [zoom, Z] = useState(false);
  const related = people.filter((p) => p.docs.includes(n));
  const event = events.find((e) => e[2].includes(n) && e[0] !== "1942");
  const step = (d: number) => {
    Z(false);
    set(((n - 1 + d + photos.length) % photos.length) + 1);
  };
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={photos[n - 1][lang]}
      onCancel={() => set(0)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) set(0);
      }}
    >
      <header>
        <span>{n} / 27</span>
        <strong>{photos[n - 1][lang]}</strong>
        <button aria-label={l("close")} onClick={() => set(0)}>
          <X />
        </button>
      </header>
      <div className={"view " + (zoom ? "zoomed" : "")} key={n}>
        <img
          src={photo(n, true)}
          alt={photos[n - 1][lang]}
          onClick={() => Z(!zoom)}
        />
      </div>
      <div className="context">
        {redacted.includes(n) && (
          <span className="privacy-note">{l("redacted")}</span>
        )}
        {event && <span>{event[1][lang]}</span>}
        {related.map((p) => (
          <a href={"#tree/" + p.id} key={p.id} onClick={() => set(0)}>
            {spelling(p.name)} {spelling(p.last)} <ArrowRight size={14} />
          </a>
        ))}
      </div>
      <div className="viewbar">
        <button aria-label={l("prev")} onClick={() => step(-1)}>
          <ChevronLeft />
        </button>
        <button aria-label={zoom ? l("out") : l("in")} onClick={() => Z(!zoom)}>
          {zoom ? <Minus /> : <ZoomIn />}
        </button>
        <a
          title={l("full")}
          href={photo(n, true)}
          target="_blank"
          rel="noreferrer"
        >
          {l("full")} <ExternalLink size={16} />
        </a>
        <button aria-label={l("next")} onClick={() => step(1)}>
          <ChevronRight />
        </button>
      </div>
    </dialog>
  );
}
function Atlas({ open }: Open) {
  const { lang, l } = useCopy();
  const [selected, S] = useState(0);
  const p = places[selected];
  return (
    <section className="split">
      <div className="map panel">
        <div className="geo">
          <img src="./places.svg?v=2" alt="" />
          {places.map((q, i) => {
            const { x, y } = mapPosition(q.lon, q.lat);
            return (
              <button
                onClick={() => S(i)}
                key={q.name}
                className={"pin pin" + i + (selected === i ? " current" : "")}
                style={{
                  top: y * 100 + "%",
                  left: x * 100 + "%",
                }}
              >
                {q.name}
              </button>
            );
          })}
        </div>
        <div className="guide">{l("mapNote")} Natural Earth</div>
      </div>
      <aside className="panel profile">
        <h2>{p.name}</h2>
        <p>{p.note[lang]}</p>
        <Photos nums={p.docs} open={open} />
        <div className="links">
          <a href={p.url} target="_blank" rel="noreferrer">
            {p.lat}° N, {p.lon}° E <ArrowUpRight />
          </a>
          <a
            href={
              "https://www.openstreetmap.org/?mlat=" +
              p.lat +
              "&mlon=" +
              p.lon +
              "#map=13/" +
              p.lat +
              "/" +
              p.lon
            }
            target="_blank"
            rel="noreferrer"
          >
            {l("viewmap")} <ArrowUpRight />
          </a>
        </div>
        <div className="places">
          {places.map((q, i) => (
            <button key={i} aria-pressed={i === selected} onClick={() => S(i)}>
              <MapPin size={16} />
              {q.name}
            </button>
          ))}
        </div>
      </aside>
    </section>
  );
}
function Site({ setLang }: { setLang: (lang: Lang) => void }) {
  const [{ tab, id }, route] = useState(read);
  const { l, lang, fmt } = useCopy();
  const [n, open] = useState(0);
  const p = people.find((p) => p.id === id) ?? people[5];
  const title = l(tab === "tree" ? "title" : tab === "map" ? "places" : tab);
  useEffect(() => {
    const on = () => {
      const r = read();
      route(r);
      open(0);
      if (tab !== r.tab) window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, [tab]);
  useEffect(() => {
    const { path } = languages[lang];
    const url = new URL("./" + path, location.href);
    if (location.pathname !== url.pathname) {
      history.replaceState(
        history.state,
        "",
        url.pathname + location.search + location.hash,
      );
    }
    document.documentElement.lang = lang;
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", origin + path);
    for (const [key, value] of Object.entries(pageMeta(lang))) {
      document
        .querySelector(`meta[name="${key}"],meta[property="${key}"]`)
        ?.setAttribute("content", value);
    }
    localStorage.setItem("lang", lang);
  }, [lang]);
  useEffect(() => {
    document.title =
      tab === "tree" ? languages[lang].title : title + " — " + l("brand");
  }, [lang, tab, title]);
  return (
    <>
      <header className="top">
        <div className="wrap bar">
          <a className="brand" href="#tree">
            <img src="./tree.svg" alt="" />
            {l("brand")}
          </a>
          <nav>
            {(Object.keys(tabs) as Tab[]).map((k) => {
              const Icon = tabs[k];
              return (
                <a
                  key={k}
                  href={"#" + k}
                  aria-current={tab === k ? "page" : undefined}
                >
                  <Icon size={18} />
                  {l(k)}
                </a>
              );
            })}
          </nav>
          <label className="lang">
            <Globe2 size={18} />
            <span>{lang.toUpperCase()}</span>
            <ChevronDown size={15} />
            <select
              aria-label={l("language")}
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
            >
              {locales.map((v) => (
                <option key={v} value={v}>
                  {languages[v].name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>
      <main className="wrap">
        <div className="hero">
          <div className="kicker">
            {l("archive")}
            <i />
            1909–1995
          </div>
          <h1>{title}</h1>
          {tab === "tree" && (
            <div className="stats">
              <span>
                <UsersRound />
                {l("people")} <b>{diagramPeople(p).length}</b>
              </span>
              <span>
                <Layers3 />
                {l("generations")} <b>{p.branch === 2 ? 2 : 7}</b>
              </span>
              <a href="#docs">
                <Images />
                {l("photos")} <b>27</b>
              </a>
            </div>
          )}
        </div>
        {tab === "tree" && (
          <section className="split">
            <Diagram p={p} />
            <Profile p={p} open={open} />
          </section>
        )}
        {tab === "tree" && (
          <p className="archive-intro">{languages[lang].intro}</p>
        )}
        {tab === "docs" && <Docs id={id} open={open} />}
        {tab === "map" && <Atlas open={open} />}
        {tab === "time" && (
          <section className="timeline panel">
            {events.map(([date, event, nums, refs]) => (
              <article key={date}>
                <time>{fmt(date)}</time>
                <div>
                  <h3>{event[lang]}</h3>
                  <Links refs={refs} />
                </div>
                <Photos nums={nums} open={open} />
              </article>
            ))}
          </section>
        )}
        {tab === "questions" && (
          <section className="questions">
            {questions.map((q, i) => (
              <article className="panel" key={i}>
                <BookOpen size={24} />
                <h2>{q.title[lang]}</h2>
                <p>{q.text[lang]}</p>
                <b>{l("check")}</b>
                <p>{q.ask[lang]}</p>
                <Photos nums={q.docs} open={open} />
                <Links refs={q.refs} />
              </article>
            ))}
          </section>
        )}
      </main>
      <footer className="wrap">
        <span>{l("brand")}</span>
        {l("footer")}
        <a href={"mailto:" + contactEmail} className="contact">
          <Mail size={16} aria-hidden="true" />
          {contactEmail}
        </a>
      </footer>
      {n > 0 && <Viewer n={n} set={open} />}
    </>
  );
}
function languageFromPath() {
  const file = location.pathname.split("/").pop();
  if (!file) return;
  if (file === "pl.html") return "pl";
  return locales.find((code) => languages[code].path === file);
}
function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const explicit = languageFromPath();
    if (explicit) return explicit;
    const saved = localStorage.getItem("lang");
    return locales.find((code) => code === saved) ?? defaultLang;
  });
  useEffect(() => {
    const restore = () => setLang(languageFromPath() ?? defaultLang);
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  return (
    <Context.Provider value={lang}>
      <Site setLang={setLang} />
    </Context.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
