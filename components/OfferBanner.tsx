"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import offer from "@/data/offer.json";

// The offer shows only between startDate and endDate, and is re-checked every 15 seconds.
const isLive = () => {
  const now = Date.now();
  return offer.enabled && now >= new Date(offer.startDate).getTime() && now <= new Date(offer.endDate).getTime();
};

export default function OfferBanner() {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const check = () => setShow(isLive());
    check();
    const id = setInterval(check, 15000);
    return () => clearInterval(id);
  }, []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(offer.code); } catch { /* clipboard blocked: still show feedback */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.section initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden bg-brew text-frost" aria-label="Current offer">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-4 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <p className="text-xs font-bold tracking-widest text-amber">{offer.label}</p>
              <p className="font-display text-lg font-extrabold">{offer.headline} <span className="text-amber">{offer.discount}</span></p>
            </div>
            <p className="text-sm text-mist">{offer.message}</p>
            <button onClick={copy} className="flex items-center gap-2 rounded-full bg-amber px-5 py-2 text-sm font-bold text-ink transition hover:brightness-110 active:scale-95">
              {copied ? <><Check className="h-4 w-4" /> COPIED</> : <><Copy className="h-4 w-4" /> COPY CODE: {offer.code}</>}
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
