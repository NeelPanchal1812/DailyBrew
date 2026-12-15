"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Clock3, Droplets, Snowflake, Sparkles, MoveUpRight } from "lucide-react";
import CanArt from "@/components/CanArt";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import CouponLadder from "@/components/CouponLadder";
import FrostSteepCard from "@/components/FrostSteepCard";
import { products } from "@/lib/data";

export default function Home() {
  const hero = products[0];
  return (
    <>
      <section className="premium-shell relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div className="hero-orb glow-pulse absolute -right-36 top-0 h-[34rem] w-[34rem] rounded-full opacity-70" />
          <div className="absolute -left-40 top-48 h-96 w-96 rounded-full bg-blue-500/15 blur-[100px]" />
          <div className="shine-line left-0 top-28 w-full opacity-70" />
          <div className="absolute right-[12%] top-24 h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_20px_5px_rgba(47,140,255,.45)]" />
          <div className="absolute right-[32%] top-[70%] h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_16px_5px_rgba(47,140,255,.65)]" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 pt-16 md:grid-cols-[1.02fr_.98fr] md:px-8 md:pb-28 md:pt-24">
          <div className="relative z-10">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="mb-7 inline-flex items-center gap-2 rounded-full border border-sky-200/25 bg-sky-200/[.07] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[.2em] text-sky-200 shadow-sm backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-blue-500" /> The cold brew experience
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: [.2,.8,.2,1] }} className="hero-title max-w-3xl font-display text-[3.25rem] font-bold leading-[.99] tracking-[-.065em] text-white sm:text-6xl md:text-[5.3rem]">
              A cooler kind<br />of <span>coffee culture.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25, duration: .7 }} className="mt-7 max-w-lg text-base leading-8 text-slate-300 md:text-lg">
              Eighteen hours. Zero rush. Discover a smoother, bolder cold brew made for wherever the day takes you.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .42 }} className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/products/classic-cold-brew" className="blue-button inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-extrabold text-white">Shop the collection <ArrowRight className="h-4 w-4" /></Link>
              <Link href="#story" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-6 py-4 text-sm font-bold text-slate-200 transition hover:border-sky-300/60 hover:text-white">Our process <ArrowDown className="h-4 w-4" /></Link>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }} className="mt-12 flex items-center gap-7 border-t border-white/15 pt-6">
              <div><p className="font-display text-2xl font-bold text-white">18<span className="text-blue-600">h</span></p><p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">Slow steeped</p></div>
              <div className="h-9 w-px bg-white/15" />
              <div><p className="font-display text-2xl font-bold text-white">200<span className="text-blue-600">ml</span></p><p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">Perfect pour</p></div>
              <div className="h-9 w-px bg-white/15" />
              <div><p className="font-display text-2xl font-bold text-white">100<span className="text-blue-600">%</span></p><p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">Coffee moments</p></div>
            </motion.div>
          </div>
          <div className="relative mx-auto w-full max-w-[580px]">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 55, repeat: Infinity, ease: "linear" }} className="absolute inset-[7%] rounded-full border border-dashed border-blue-300/70" />
            <div className="absolute inset-[14%] rounded-full bg-gradient-to-br from-white via-blue-100 to-slate-300 opacity-80 blur-2xl" />
            <motion.div className="floating relative z-10" initial={{ opacity: 0, scale: .82, rotate: 7 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, ease: [.16,1,.3,1] }}>
              <CanArt theme={hero.theme} name={hero.name} className="mx-auto w-full drop-shadow-[0_35px_38px_rgba(15,60,120,.25)]" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .8 }} className="silver-panel absolute -bottom-2 left-0 z-20 rounded-2xl px-4 py-3 sm:left-2">
              <p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-sky-300">Signature blend</p>
              <p className="mt-1 font-display text-sm font-bold text-white">Smooth. Bold. Unbothered.</p>
            </motion.div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }} className="silver-panel absolute right-0 top-12 z-20 flex items-center gap-2 rounded-2xl px-4 py-3 sm:right-1">
              <Sparkles className="h-4 w-4 text-sky-300" /><span className="text-xs font-bold text-white">Made for your moment</span>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 md:px-8 md:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-sky-300">Find your flavour</p><h2 className="ritual-title mt-3 text-5xl font-semibold tracking-[-.035em] text-white md:text-6xl">Find your ritual.</h2><p className="mt-3 max-w-lg text-slate-400">Two signature pours. Thoughtfully crafted, beautifully chilled, ready when you are.</p></div>
            <span className="hidden items-center gap-2 pb-2 text-xs font-bold uppercase tracking-widest text-slate-500 md:flex">Explore the collection <MoveUpRight className="h-4 w-4 text-sky-300" /></span>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {products.map((p, i) => <Reveal key={p.slug} delay={i * .12}><ProductCard p={p} /></Reveal>)}
        </div>
      </section>

      <CouponLadder />

      <section id="story" className="story-section relative overflow-hidden text-white">
        <div className="absolute -right-24 -top-40 h-[30rem] w-[30rem] rounded-full bg-blue-500/25 blur-[100px]" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <Reveal><p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-blue-300">The Daily Brew difference</p><h2 className="mt-3 max-w-2xl font-display text-4xl font-bold tracking-tight md:text-5xl">Great coffee takes its time. <span className="text-blue-300">We give it that.</span></h2></Reveal>
          <Reveal className="mt-14 grid gap-8 md:grid-cols-[1fr_1fr_1fr_1.15fr]">
            {[
              { Icon: Clock3, n: "01", t: "18-hour steep", d: "Time, not heat, draws out a naturally smooth flavour." },
              { Icon: Droplets, n: "02", t: "Clean & mellow", d: "A balanced, low-acidity profile made for easy sipping." },
              { Icon: Snowflake, n: "03", t: "Ready when you are", d: "Keep it chilled, crack it open and enjoy the moment." },
            ].map(({ Icon, n, t, d }) => <div key={n} className="story-step border-t border-white/15 pt-6"><div className="flex items-center justify-between"><Icon className="h-7 w-7 text-sky-300" /><span className="font-display text-sm font-bold text-white/30">{n}</span></div><h3 className="mt-7 font-display text-xl font-bold">{t}</h3><p className="mt-2 max-w-xs text-sm leading-7 text-blue-100/65">{d}</p></div>)}
            <FrostSteepCard />
          </Reveal>
        </div>
      </section>
    </>
  );
}
