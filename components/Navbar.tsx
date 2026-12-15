"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Coffee, ShoppingBag, X, Plus, Minus, Trash2, ArrowUpRight, Sparkles, Check, Menu } from "lucide-react";
import { useCart } from "./Providers";
import { inr } from "@/lib/data";
const links = [{ href: "/", label: "Home" }, { href: "/#products", label: "The collection" }, { href: "/products/classic-cold-brew", label: "Classic" }, { href: "/products/hazelnut-cold-brew", label: "Hazelnut" }];
const tier = (n: number) => n >= 3000 ? { pct: 50, code: "BREW50", next: 0 } : n >= 1000 ? { pct: 30, code: "BREW30", next: 3000 - n } : n >= 200 ? { pct: 20, code: "BREW20", next: 1000 - n } : { pct: 0, code: "", next: 200 - n };
export default function Navbar() {
  const pathname = usePathname();
  const [currentHash, setCurrentHash] = useState("");
  const [cartOpen, setCartOpen] = useState(false); const [menuOpen, setMenuOpen] = useState(false); const [done, setDone] = useState(false);

  useEffect(() => {
    // App Router changes pathname without always emitting a native hashchange event.
    const syncHash = () => setCurrentHash(window.location.hash);
    syncHash();
    const frame = window.requestAnimationFrame(syncHash);
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);

    // Keep the collection tab highlighted when the user scrolls to that section.
    let observer: IntersectionObserver | undefined;
    const observeCollection = () => {
      const section = document.getElementById("products");
      if (!section || pathname !== "/") return;
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setCurrentHash("#products");
          else if (window.location.hash !== "#products") setCurrentHash("");
        },
        { rootMargin: "-25% 0px -55% 0px" }
      );
      observer.observe(section);
    };
    observeCollection();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
      observer?.disconnect();
    };
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" && currentHash !== "#products";
    if (href === "/#products") return pathname === "/" && currentHash === "#products";
    return pathname === href;
  };
  const handleNavClick = (href: string) => {
    if (href === "/#products") setCurrentHash("#products");
    else if (href === "/") setCurrentHash("");
    else setCurrentHash("");
    setMenuOpen(false);
  };
  const { items, count, subtotal, remove, setQty, clear } = useCart(); const deal = tier(subtotal); const savings = Math.round(subtotal * deal.pct / 100);
  return <>
    <header className="nav-wrap sticky top-0 z-40 px-4 pt-3">
      <nav className="nav-capsule mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full px-3 py-2 sm:px-5">
        <Link href="/" className="brand-mark flex items-center gap-2.5 rounded-full px-2 py-1"><span className="brand-icon"><Coffee size={17}/></span><span className="brand-word">DAILY<span>BREW</span></span></Link>
        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[.035] p-1 md:flex">{links.map((l)=><Link key={l.href} href={l.href} onClick={() => handleNavClick(l.href)} aria-current={isActive(l.href) ? "page" : undefined} className={`nav-link ${isActive(l.href) ? "nav-active" : ""}`}>{l.label}{isActive(l.href) && <span className="nav-active-dot" aria-hidden="true" />}</Link>)}</div>
        <div className="flex items-center gap-2"><button onClick={()=>setCartOpen(true)} className="cart-orb relative" aria-label={`Open cart, ${count} items`}><ShoppingBag size={17}/>{count>0&&<span className="cart-count">{count}</span>}</button><button onClick={()=>setMenuOpen(!menuOpen)} className="cart-orb md:hidden" aria-label="Toggle navigation">{menuOpen?<X size={17}/>:<Menu size={17}/>}</button></div>
      </nav>
      <AnimatePresence>{menuOpen&&<motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="mobile-nav mx-auto mt-2 max-w-6xl rounded-3xl p-3 md:hidden">{links.map(l=><Link key={l.href} onClick={() => handleNavClick(l.href)} href={l.href} aria-current={isActive(l.href) ? "page" : undefined} className={`mobile-nav-link block rounded-2xl px-4 py-3 text-sm ${isActive(l.href) ? "mobile-nav-active" : "text-white/75 hover:bg-white/10"}`}>{l.label}{isActive(l.href) && <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_10px_#38bdf8]" />}</Link>)}</motion.div>}</AnimatePresence>
    </header>
    <AnimatePresence>{cartOpen&&<><motion.button aria-label="Close cart" className="drawer-scrim" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setCartOpen(false)}/><motion.aside className="cart-drawer" initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{type:"spring",damping:28,stiffness:260}} aria-label="Shopping cart">
      <div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="eyebrow">YOUR COFFEE EDIT</p><h2 className="font-display text-2xl font-bold text-white">Your cart <span className="text-sky-300">({count})</span></h2></div><button className="cart-orb" onClick={()=>setCartOpen(false)} aria-label="Close cart"><X size={18}/></button></div>
      {done?<div className="flex flex-1 flex-col items-center justify-center text-center"><div className="empty-cup"><Check size={34}/></div><h3 className="mt-5 font-display text-xl font-bold text-white">Your demo order is confirmed.</h3><p className="mt-2 max-w-xs text-sm leading-6 text-white/45">Nice choice. This is a front-end checkout preview; no payment or real order was created.</p><button onClick={()=>{clear();setDone(false);setCartOpen(false)}} className="blue-button mt-6 rounded-full px-6 py-3 text-sm font-bold text-white">Back to the store</button></div>:items.length===0?<div className="flex flex-1 flex-col items-center justify-center text-center"><div className="empty-cup"><Coffee size={34}/></div><h3 className="mt-5 font-display text-xl font-bold text-white">Your next good sip starts here.</h3><p className="mt-2 max-w-xs text-sm leading-6 text-white/45">Your cart is taking a little breather. Explore the collection and add your favourite cold brew.</p><Link href="/#products" onClick={()=>setCartOpen(false)} className="blue-button mt-6 rounded-full px-6 py-3 text-sm font-bold text-white">Explore coffee <ArrowUpRight className="ml-2 inline" size={15}/></Link></div>:<>
        <div className="mt-5 flex-1 space-y-3 overflow-y-auto">{items.map(item=><div key={item.slug} className="cart-line"><div className="mini-can"><Coffee size={20}/></div><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-white">{item.name.replace("Daily Brew ","")}</p><p className="mt-1 text-xs text-white/45">{inr(item.price)} / pack</p><div className="mt-3 flex items-center gap-3"><button className="qty-btn" onClick={()=>setQty(item.slug,item.qty-1)} aria-label="Decrease quantity"><Minus size={12}/></button><span className="text-xs font-bold text-white">{item.qty}</span><button className="qty-btn" onClick={()=>setQty(item.slug,item.qty+1)} aria-label="Increase quantity"><Plus size={12}/></button><button onClick={()=>remove(item.slug)} className="ml-2 text-white/35 hover:text-rose-300" aria-label="Remove item"><Trash2 size={14}/></button></div></div><p className="text-sm font-bold text-white">{inr(item.price*item.qty)}</p></div>)}</div>
        <div className="cart-bottom"><div className="coupon-applied"><div className="flex items-center gap-2"><Sparkles size={15}/><span className="text-xs font-bold">{deal.pct?`${deal.pct}% savings unlocked`:`Unlock your first reward`}</span></div><p className="mt-1 text-[11px] text-white/55">{deal.pct?`${deal.code} is auto-applied in this demo cart`:`Add ${inr(deal.next)} more to unlock 20% off`}</p></div><div className="mt-4 flex justify-between text-sm text-white/55"><span>Subtotal</span><span>{inr(subtotal)}</span></div>{savings>0&&<div className="mt-2 flex justify-between text-sm text-sky-300"><span>Demo discount ({deal.pct}%)</span><span>−{inr(savings)}</span></div>}<div className="mt-3 flex justify-between border-t border-white/10 pt-4 font-display text-lg font-bold text-white"><span>Total</span><span>{inr(subtotal-savings)}</span></div><button onClick={()=>setDone(true)} className="blue-button mt-5 w-full rounded-full py-4 text-sm font-extrabold text-white">{done?"Demo order placed ✓":"Continue to demo checkout"}</button><p className="mt-3 text-center text-[10px] leading-5 text-white/35">Demo checkout only · No payment is collected</p></div>
      </>}
    </motion.aside></>}</AnimatePresence>
  </>;
}
