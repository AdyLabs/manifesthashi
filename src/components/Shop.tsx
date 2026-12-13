import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { HeartIcon } from "@phosphor-icons/react";
import type { Piece } from "../data";

export type Filter = "all" | "figure" | "abstract" | "saved";

const tabs: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "figure", label: "Figures" },
  { id: "abstract", label: "Abstract" },
  { id: "saved", label: "Saved" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

function Card({ p, i, saved, onToggle, onOpen }: { p: Piece; i: number; saved: boolean; onToggle: () => void; onOpen: () => void }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      className="tile"
      layout={!reduce}
      initial={reduce ? false : { y: 16 }}
      whileInView={{ y: 0 }}
      exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.2 } }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, delay: (i % 2) * 0.05, ease: EASE, layout: { duration: 0.42, ease: EASE } }}
    >
      <div className="tile__wall">
        <button type="button" className="tile__zoom" onClick={onOpen} aria-label={`View ${p.title} larger`}>
          <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
        </button>
        <button
          type="button"
          className="iconbtn tile__save"
          onClick={onToggle}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${p.title} from saved` : `Save ${p.title}`}
        >
          <HeartIcon weight={saved ? "fill" : "regular"} aria-hidden="true" />
        </button>
      </div>
      <div className="tile__meta">
        <span className={p.status === "wip" ? "tile__tag tile__tag--wip" : "tile__tag"}>{p.tag}</span>
        <span className="tile__title">{p.title}</span>
        <span className="tile__medium">{p.medium}</span>
        <span className="tile__price">{p.price}</span>
      </div>
    </motion.article>
  );
}

/* The head block stays in view on columns 1 to 4 while the two-up grid scrolls on 5 to 12. */
export function Shop({
  pieces, filter, setFilter, saved, toggle, onOpen,
}: {
  pieces: Piece[]; filter: Filter; setFilter: (f: Filter) => void; saved: Set<string>; toggle: (id: string) => void; onOpen: (p: Piece) => void;
}) {
  const shown = pieces.filter((p) => (filter === "all" ? true : filter === "saved" ? saved.has(p.id) : p.category === filter));
  const count = (f: Filter) => pieces.filter((p) => (f === "all" ? true : f === "saved" ? saved.has(p.id) : p.category === f)).length;

  return (
    <section id="shop" className="section" aria-labelledby="shopTitle">
      <div className="container shop__grid">
        <div className="shop__head">
          <h2 id="shopTitle">New arrivals</h2>
          <p className="shop__count" aria-live="polite">{shown.length} {shown.length === 1 ? "piece" : "pieces"}</p>
          <div className="filters" role="group" aria-label="Filter paintings">
            {tabs.map((t) => (
              <button key={t.id} type="button" className="filter" aria-pressed={filter === t.id} onClick={() => setFilter(t.id)}>
                {filter === t.id && <span className="filter__mark" aria-hidden="true" />}
                {t.label}
                <span className="filter__n">{count(t.id)}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div className="tiles" layout>
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p, i) => (
              <Card
                key={p.id}
                p={p}
                i={i}
                saved={saved.has(p.id)}
                onToggle={() => toggle(p.id)}
                onOpen={() => onOpen(p)}
              />
            ))}
            {shown.length === 0 && (
              <motion.div key="empty" className="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <HeartIcon aria-hidden="true" />
                <p>Nothing saved yet. Tap the heart on a painting and it waits here, even after you leave.</p>
                <button type="button" className="btn btn--quiet" onClick={() => setFilter("all")}>See all paintings</button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
