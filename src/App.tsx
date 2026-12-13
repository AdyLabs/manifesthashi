import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { TopBar } from "./components/TopBar";
import { Hero } from "./components/Hero";
import { Shop } from "./components/Shop";
import type { Filter } from "./components/Shop";
import { Closeup } from "./components/Closeup";
import { QuickView } from "./components/QuickView";
import { Commissions } from "./components/Commissions";
import type { Prefill } from "./components/Commissions";
import { Wordmark } from "./components/Logo";
import { pieces, store } from "./data";
import type { Piece } from "./data";

/* A mast: the wordmark set large and flat, the page's links, a per-visitor counter and the legal line. */
function Footer() {
  const [visits, setVisits] = useState(1);
  useEffect(() => {
    const v = store.get<number>("mh_visits", 0) + 1;
    store.set("mh_visits", v);
    setVisits(v);
  }, []);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__mark"><Wordmark finish="ink" /></div>
        <div className="footer__row">
          <nav aria-label="Footer" className="footer__links">
            <a href="#shop">Shop</a>
            <a href="#commissions">Commissions</a>
            <a href="#request">Request a painting</a>
          </nav>
          <p>You’ve stopped by <span className="num">{visits}</span> {visits === 1 ? "time" : "times"}</p>
          <p>© 2026 manifesthashi</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [saved, setSaved] = useState<Set<string>>(() => new Set(store.get<string[]>("mh_saved", [])));
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<Piece | null>(null);
  const [prefill, setPrefill] = useState<Prefill>(null);

  const toggle = useCallback((id: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      store.set("mh_saved", [...next]);
      return next;
    });
  }, []);

  const ask = (p: Piece) => {
    setOpen(null);
    setPrefill({
      type: "Buy a piece from the shop",
      idea: p.status === "wip"
        ? `Hi Sal, I’d like to know when “${p.title}” is finished and what it will cost.`
        : `Hi Sal, I’m interested in “${p.title}”. Is it still available, and what’s the price?`,
      nonce: Date.now(),
    });
    window.setTimeout(() => document.getElementById("request")?.scrollIntoView({ behavior: "smooth" }), 80);
  };

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <TopBar saved={saved.size} />
      <main id="main">
        <Hero pair={[pieces[0], pieces[1]]} onOpen={setOpen} />
        <Shop pieces={pieces} filter={filter} setFilter={setFilter} saved={saved} toggle={toggle} onOpen={setOpen} />
        <Closeup />
        <Commissions prefill={prefill} />
      </main>
      <Footer />
      <QuickView piece={open} pieces={pieces} onChange={setOpen} onClose={() => setOpen(null)} saved={saved} toggle={toggle} onAsk={ask} />
    </MotionConfig>
  );
}
