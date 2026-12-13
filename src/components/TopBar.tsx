import { HeartIcon } from "@phosphor-icons/react";
import { Monogram } from "./Logo";

/* Edge-aligned bar: the mh mark home on the left; the two destinations and the saved count on the right. */
export function TopBar({ saved }: { saved: number }) {
  return (
    <header className="nav">
      <div className="container nav__row">
        <a href="#top" className="nav__mark" aria-label="manifesthashi, back to top">
          <Monogram />
        </a>
        <nav aria-label="Main" className="nav__links">
          <a href="#shop">Shop</a>
          <a href="#commissions">Commissions</a>
        </nav>
        <div className="nav__tools">
          <span className="nav__saved" title="Pieces you’ve saved">
            <HeartIcon size={16} weight={saved ? "fill" : "regular"} aria-hidden="true" />
            <span className="num">{saved}</span>
            <span className="visually-hidden"> saved</span>
          </span>
        </div>
      </div>
    </header>
  );
}
