"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Coffee, Droplets, Leaf, Minus, Plus, ShoppingBag, Snowflake, Star, Zap, type LucideIcon } from "lucide-react";
import CanArt from "./CanArt";
import Reveal from "./Reveal";
import { useCart } from "./Providers";
import { discountPct, inr, type Product } from "@/lib/data";

const icons: Record<string, LucideIcon> = { zap: Zap, droplets: Droplets, leaf: Leaf, coffee: Coffee, snowflake: Snowflake };

function Stars({ n }: { n: number }) {
  return (
    <span className="flex" aria-label={`${n} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`h-4 w-4 ${i <= Math.round(n) ? "fill-amber text-amber" : "text-mist"}`} />)}
    </span>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold" aria-expanded={open} onClick={() => setOpen(!open)}>
        {q}
        <motion.span animate={{ rotate: open ? 180 : 0 }}><ChevronDown className="h-5 w-5" /></motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <p className="pb-5 text-white/60">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductView({ p }: { p: Product }) {
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { add } = useCart();

  const addToCart = () => {
    add(p, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article>
      <section className="product-detail mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-2 md:px-8 md:py-20">
        {/* Gallery */}
        <div>
          <div className="silver-panel overflow-hidden rounded-[2rem] ring-1 ring-white">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <CanArt theme={p.theme} name={p.name} view={p.gallery[active].view} className="w-full" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {p.gallery.map((g, i) => (
              <button key={g.view} aria-label={g.alt} aria-pressed={i === active} onClick={() => setActive(i)} className={`overflow-hidden rounded-2xl ring-2 transition ${i === active ? "ring-amber" : "ring-transparent opacity-70 hover:opacity-100"}`}>
                <CanArt theme={p.theme} name={p.name} view={g.view} className="w-full" />
              </button>
            ))}
          </div>
        </div>

        {/* Buy box */}
        <div className="md:sticky md:top-24 md:self-start">
          <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-white md:text-6xl">{p.name}</h1>
          <p className="mt-2 text-lg text-white/55">{p.pack}</p>
          <div className="mt-3 flex items-center gap-2 text-sm text-white/65"><Stars n={p.rating} /> {p.rating} · {p.reviewCount.toLocaleString("en-IN")} reviews</div>
          <p className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-4xl font-bold text-white">{inr(p.price)}</span>
            <span className="text-xl text-white/35 line-through">MRP {inr(p.mrp)}</span>
            <span className="rounded-full bg-sky-300/15 px-3 py-1 text-sm font-bold text-sky-200">{discountPct(p)}% off</span>
          </p>
          <p className="mt-1 text-xs text-white/45">Inclusive of all taxes</p>
          <p className="mt-6 max-w-md text-white/65">{p.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full ring-1 ring-white/20">
              <button aria-label="Decrease quantity" className="p-3" onClick={() => setQty(Math.max(1, qty - 1))}><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center font-bold" aria-live="polite">{qty}</span>
              <button aria-label="Increase quantity" className="p-3" onClick={() => setQty(Math.min(10, qty + 1))}><Plus className="h-4 w-4" /></button>
            </div>
            <motion.button whileTap={{ scale: 0.95 }} onClick={addToCart} className={`flex min-w-48 items-center justify-center gap-2 rounded-full px-8 py-3.5 font-bold transition-all ${added ? "bg-slate-950 text-white" : "blue-button text-white"}`}>
              {added ? <><Check className="h-5 w-5" /> Added to cart</> : <><ShoppingBag className="h-5 w-5" /> Add to cart</>}
            </motion.button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-24 px-5 pb-24 md:px-8">
        {/* Benefits */}
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold text-white">Why you will like it</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {p.benefits.map((b) => {
              const Icon = icons[b.icon] ?? Coffee;
              return (
                <div key={b.title} className="silver-panel rounded-3xl p-7">
                  <Icon className="h-7 w-7 text-brew" />
                  <h3 className="mt-4 font-display text-lg font-bold">{b.title}</h3>
                  <p className="mt-1 text-white/60">{b.text}</p>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Ingredients + serve */}
        <Reveal className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-white">Ingredients</h2>
            <ul className="mt-5 space-y-3 text-white/70">
              {p.ingredients.map((i) => <li key={i} className="flex gap-3"><Leaf className="mt-1 h-4 w-4 shrink-0 text-sky-300" />{i}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-extrabold text-white">How to serve</h2>
            <ol className="mt-5 space-y-4 text-white/70">
              {p.serve.map((s, i) => (
                <li key={s} className="flex gap-4"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sky-300 text-sm font-bold text-slate-950">{i + 1}</span>{s}</li>
              ))}
            </ol>
          </div>
        </Reveal>

        {/* Reviews */}
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold text-white">Customer reviews</h2><p className="mt-2 text-sm text-white/45">Sample customer reviews are shown below. Rating submission is reserved for signed-in customers; account sign-in is not connected in this demo.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {p.reviews.map((r) => (
              <figure key={r.name} className="silver-panel rounded-3xl p-7 transition hover:-translate-y-1">
                <Stars n={r.rating} />
                <h3 className="mt-3 font-bold">{r.title}</h3>
                <blockquote className="mt-1 text-white/65">{r.text}</blockquote>
                <figcaption className="mt-4 text-sm text-white/40">{r.name}, {r.city}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        {/* FAQ */}
        <Reveal className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-extrabold text-white">Frequently asked questions</h2>
          <div className="mt-4 border-t border-white/10">{p.faqs.map((f) => <Faq key={f.q} {...f} />)}</div>
        </Reveal>
      </div>
    </article>
  );
}
