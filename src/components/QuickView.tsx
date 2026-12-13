import * as Dialog from "@radix-ui/react-dialog";
import { motion, useReducedMotion } from "motion/react";
import { CaretLeftIcon, CaretRightIcon, HeartIcon, XIcon } from "@phosphor-icons/react";
import type { Piece } from "../data";

/* The painting large on the wall colour, its facts beside it, and the one action: ask about it. */
export function QuickView({
  piece, pieces, onChange, onClose, saved, toggle, onAsk,
}: {
  piece: Piece | null; pieces: Piece[]; onChange: (p: Piece) => void; onClose: () => void;
  saved: Set<string>; toggle: (id: string) => void; onAsk: (p: Piece) => void;
}) {
  const reduce = useReducedMotion();
  const idx = piece ? pieces.findIndex((p) => p.id === piece.id) : -1;
  const go = (d: number) => onChange(pieces[(idx + d + pieces.length) % pieces.length]);
  const isSaved = piece ? saved.has(piece.id) : false;

  return (
    <Dialog.Root open={!!piece} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="dlg__overlay" />
        <Dialog.Content
          className="dlg"
          onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        >
          {piece && (
            <div className="dlg__grid">
              <div className="dlg__art">
                <motion.img
                  key={piece.id}
                  src={piece.src}
                  alt={piece.alt}
                  width={piece.w}
                  height={piece.h}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.22 }}
                />
              </div>
              <div className="dlg__info">
                <Dialog.Close className="iconbtn iconbtn--bare dlg__close" aria-label="Close">
                  <XIcon aria-hidden="true" />
                </Dialog.Close>
                <span className={piece.status === "wip" ? "tile__tag tile__tag--wip" : "tile__tag"}>{piece.tag}</span>
                <Dialog.Title className="dlg__title">{piece.title}</Dialog.Title>
                <Dialog.Description className="dlg__medium">{piece.medium}</Dialog.Description>
                <p className="dlg__price">{piece.price}</p>
                <div className="actions">
                  <button type="button" className="btn" onClick={() => onAsk(piece)}>Ask about this piece</button>
                  <button
                    type="button"
                    className="iconbtn"
                    aria-pressed={isSaved}
                    onClick={() => toggle(piece.id)}
                    aria-label={isSaved ? "Remove from saved" : "Save"}
                  >
                    <HeartIcon weight={isSaved ? "fill" : "regular"} aria-hidden="true" />
                  </button>
                </div>
                <div className="dlg__nav">
                  <button type="button" className="iconbtn" onClick={() => go(-1)} aria-label="Previous painting"><CaretLeftIcon aria-hidden="true" /></button>
                  <button type="button" className="iconbtn" onClick={() => go(1)} aria-label="Next painting"><CaretRightIcon aria-hidden="true" /></button>
                  <span>More from the shop</span>
                </div>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
