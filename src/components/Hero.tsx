import { motion, useReducedMotion } from "motion/react";
import { Vines } from "./Vines";
import { Wordmark } from "./Logo";
import type { Piece } from "../data";

const EASE = [0.16, 1, 0.3, 1] as const;
const TILT = ["-2.5deg", "2deg"];

/* Settled hero: the chrome wordmark, one line and two actions on six columns; two paintings on the other six. */
export function Hero({ pair, onOpen }: { pair: [Piece, Piece]; onOpen: (p: Piece) => void }) {
  const reduce = !!useReducedMotion();
  const settle = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: i * 0.06, ease: EASE },
  });

  return (
    <section id="top" className="hero" aria-labelledby="mark">
      <div className="hero__vines" aria-hidden="true">
        <Vines reduce={reduce} />
      </div>
      <div className="container hero__grid">
        <div className="hero__text">
          <motion.h1 id="mark" className="hero__mark" {...settle(0)}>
            <Wordmark />
            <span className="visually-hidden">manifesthashi</span>
          </motion.h1>
          <motion.p className="lead hero__lede" {...settle(1)}>
            Original paintings by Sal. Take one home, or have one made for you.
          </motion.p>
          <motion.div className="actions" {...settle(2)}>
            <a className="btn" href="#shop">Shop the work</a>
            <a className="btn btn--quiet" href="#commissions">Request a commission</a>
          </motion.div>
        </div>

        <div className="hero__art">
          {pair.map((p, i) => (
            <motion.button
              key={p.id}
              type="button"
              className="hero__piece"
              onClick={() => onOpen(p)}
              aria-label={`View ${p.title}`}
              {...settle(2 + i)}
            >
              <img src={p.src} alt={p.alt} width={p.w} height={p.h} style={{ ["--tilt" as string]: TILT[i] }} fetchPriority={i === 0 ? "high" : "auto"} />
              <span className="hero__cap">{p.title}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
