import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckIcon, CopyIcon, PencilSimpleIcon } from "@phosphor-icons/react";
import { steps, tiers } from "../data";

export type Prefill = { type: string; idea: string; nonce: number } | null;

const TYPES = ["Portrait or figure", "Pet portrait", "Abstract", "Buy a piece from the shop", "Something else"];
const SIZES = ["Not sure yet", "Small (up to 8 × 10 in)", "Medium (up to 16 × 20 in)", "Large (18 × 24 in and up)"];
const BUDGETS = ["Not sure", "Under $100", "$100 to $250", "$250 to $500", "$500 and up"];

type Errors = Partial<Record<"name" | "contact" | "idea" | "refs", string>>;

function Err({ id, msg }: { id: string; msg?: string }) {
  return <p id={id} className="err" aria-live="polite">{msg ?? ""}</p>;
}

/* Three sections: what can be painted (with the sizes), how commissioning goes, and the request itself. */
export function Commissions({ prefill }: { prefill: Prefill }) {
  const reduce = useReducedMotion();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [type, setType] = useState(TYPES[0]);
  const [size, setSize] = useState(SIZES[0]);
  const [budget, setBudget] = useState(BUDGETS[0]);
  const [idea, setIdea] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [summary, setSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState<"idle" | "copied" | "selected">("idle");
  const nameRef = useRef<HTMLInputElement>(null);
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    if (!prefill) return;
    setSummary(null);
    setType(prefill.type);
    setIdea((cur) => (cur.trim() ? cur : prefill.idea));
    const t = window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), reduce ? 0 : 650);
    return () => window.clearTimeout(t);
  }, [prefill, reduce]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = "Add your name so Sal knows who’s asking.";
    if (!contact.trim()) next.contact = "Add an email or TikTok handle so she can reply.";
    else if (!/@/.test(contact)) next.contact = "Use an email (you@example.com) or a handle that starts with @.";
    if (!idea.trim()) next.idea = "Describe what you want painted, even roughly.";
    if (files.length > 5) next.refs = "Pick your best five reference photos.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = (["name", "contact", "idea", "refs"] as const).find((k) => next[k]);
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const refs = files.length ? `${files.map((f) => f.name).join(", ")} (attach these when you send)` : "none";
    setSummary(
      `Commission request for manifesthashi\nName: ${name.trim()}\nReach me at: ${contact.trim()}\nRequest: ${type}\nSize: ${size}\nBudget: ${budget}\nReferences: ${refs}\n\n${idea.trim()}`,
    );
    setCopied("idle");
  };

  const copy = () => {
    if (!summary) return;
    navigator.clipboard.writeText(summary).then(
      () => { setCopied("copied"); window.setTimeout(() => setCopied("idle"), 1800); },
      () => {
        const r = document.createRange();
        if (preRef.current) { r.selectNodeContents(preRef.current); const s = getSelection(); s?.removeAllRanges(); s?.addRange(r); }
        setCopied("selected");
      },
    );
  };

  const fieldProps = (k: keyof Errors) => ({
    id: `f-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": `e-${k}`,
  });

  return (
    <>
      <section id="commissions" className="section" aria-labelledby="commTitle">
        <div className="container split">
          <div className="split__head">
            <h2 id="commTitle">Get something painted for you</h2>
            <p className="lede-line">Portraits, pets, abstracts in your colours, or an idea you can’t quite describe yet.</p>
          </div>
          <div className="split__body">
            <h3 className="sizes__label">Sizes</h3>
            <ul className="sizes">
              {tiers.map((t) => (
                <li key={t.name}>
                  <b>{t.name}</b>
                  <span>{t.size}</span>
                </li>
              ))}
            </ul>
            <p className="sizes__note">Sal quotes every piece before you pay anything.</p>
          </div>
        </div>
      </section>

      <section className="section section--s" aria-labelledby="howTitle">
        <div className="container">
          <h2 id="howTitle">How it works</h2>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s}><p>{s}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section id="request" className="section section--l section--well" aria-labelledby="requestTitle">
        <div className="container split">
          <div className="request__head">
            <h2 id="requestTitle">Tell Sal what to paint</h2>
            <p className="request__facts">No payment now. Fill this in and you get one message with everything Sal needs to quote it.</p>
          </div>

          <div className="request__body">
            <AnimatePresence mode="wait" initial={false}>
              {summary === null ? (
                <motion.form
                  key="form"
                  className="form"
                  noValidate
                  data-endpoint=""
                  onSubmit={submit}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="form__row">
                    <div className="field">
                      <label htmlFor="f-name">Your name</label>
                      <input ref={nameRef} {...fieldProps("name")} className="input" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                      <Err id="e-name" msg={errors.name} />
                    </div>
                    <div className="field">
                      <label htmlFor="f-contact">Email or TikTok</label>
                      <input {...fieldProps("contact")} className="input" name="contact" autoComplete="email" placeholder="you@example.com or @handle" value={contact} onChange={(e) => setContact(e.target.value)} />
                      <Err id="e-contact" msg={errors.contact} />
                    </div>
                  </div>
                  <div className="form__row">
                    <div className="field">
                      <label htmlFor="f-type">What do you want</label>
                      <select id="f-type" className="input" name="type" value={type} onChange={(e) => setType(e.target.value)}>
                        {TYPES.map((t) => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="f-size">Size</label>
                      <select id="f-size" className="input" name="size" value={size} onChange={(e) => setSize(e.target.value)}>
                        {SIZES.map((t) => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="f-idea">Describe your idea</label>
                    <textarea {...fieldProps("idea")} className="input" name="idea" placeholder="Who or what is in it, the colours, the mood, where it will hang" value={idea} onChange={(e) => setIdea(e.target.value)} />
                    <Err id="e-idea" msg={errors.idea} />
                  </div>
                  <div className="form__row">
                    <div className="field">
                      <label htmlFor="f-refs">Reference photos</label>
                      <input {...fieldProps("refs")} className="input" name="refs" type="file" accept="image/*" multiple onChange={(e) => setFiles(Array.from(e.target.files ?? []))} />
                      <p className="help">{files.length ? `${files.length} attached: ${files.map((f) => f.name).join(", ")}` : "Optional, up to five images."}</p>
                      <Err id="e-refs" msg={errors.refs} />
                    </div>
                    <div className="field">
                      <label htmlFor="f-budget">Budget</label>
                      <select id="f-budget" className="input" name="budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
                        {BUDGETS.map((t) => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form__foot">
                    <p className="help">You send it yourself. Nothing leaves this page.</p>
                    <button type="submit" className="btn">Draft my request</button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="done"
                  className="draft"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p>Your request is ready. Copy it and send it to Sal at <span className="fill" data-fill="contact">Sal’s email or TikTok</span>.</p>
                  <pre ref={preRef}>{summary}</pre>
                  <div className="actions">
                    <button type="button" className="btn btn--quiet" onClick={copy}>
                      {copied === "copied" ? <CheckIcon size={20} aria-hidden="true" /> : <CopyIcon size={20} aria-hidden="true" />}
                      {copied === "copied" ? "Copied" : copied === "selected" ? "Selected, press copy" : "Copy request"}
                    </button>
                    <button type="button" className="btn btn--quiet" onClick={() => setSummary(null)}>
                      <PencilSimpleIcon size={20} aria-hidden="true" /> Edit
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
