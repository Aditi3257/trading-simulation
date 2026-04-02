"use client";
import { motion } from "framer-motion";
import { ArrowRight, BarChart2, Bell, BookOpen, Globe, Menu, PieChart, Shield, TrendingUp, X, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const features = [
    { 
        icon: Globe, 
        title: "Global-style asset view",       
        description: "Watch stocks, crypto, and bond-like instruments on one screen." },
    {   icon: Zap, 
        title: "Live random market feed", 
        description: "Prices evolve in real time so you can practice analysis safely." },
    {   icon: Shield, 
        title: "Saved user workspace", 
        description: "Your watchlist, trades, indicators, and strategies stay with your account." },
    {   icon: PieChart, 
        title: "Portfolio simulation", 
        description: "Buy and sell with simulated cash, track P/L, and review allocations." },
    {   icon: Bell, 
        title: "Pattern alerts", 
        description: "Detect doji, hammer, and engulfing setups directly on the chart." },
    {   icon: BookOpen, 
        title: "Strategy builder", 
        description: "Create and test simple technical rules without risking real money." },
];

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: any;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-300">
        <Icon size={20} />
      </div>

      <h3 className="mt-4 text-xl font-semibold text-white">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-400">
        {description}
      </p>
    </motion.div>
  );
}


export default function HomePage() { const router = useRouter(); const [open, setOpen] = useState(false); return <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(99,102,241,0.16),_transparent_28%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)] text-white"><header className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 lg:px-8"><div className="flex items-center gap-3"><div className="rounded-2xl bg-sky-500/10 p-3 text-sky-300"><TrendingUp size={20} /></div><div><p className="text-xs uppercase tracking-[0.3em] text-slate-400">TradePro</p><h1 className="text-lg font-semibold text-white">Trading simulation lab</h1></div></div><nav className="hidden items-center gap-8 md:flex text-slate-300"><a href="#features" className="hover:text-white">Features</a><a href="#platform" className="hover:text-white">Platform</a><button onClick={() => router.push('/dashboard')} className="rounded-2xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110">Open dashboard</button></nav><button className="rounded-2xl border border-white/10 bg-white/5 p-3 md:hidden" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button></header>{open ? <div className="mx-4 rounded-3xl border border-white/10 bg-slate-950/90 p-4 md:hidden"><div className="flex flex-col gap-3 text-slate-300"><a href="#features">Features</a><a href="#platform">Platform</a><button onClick={() => router.push('/dashboard')} className="rounded-2xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950">Open dashboard</button></div></div> : null}<main className="mx-auto max-w-7xl px-4 pb-16 pt-8 lg:px-8"><section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"><div><div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-500/10 px-4 py-2 text-sm text-sky-300"><Zap size={16} /> Multi-asset simulator with persistence</div><h2 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">Trade, test strategies, and learn from generated market data.</h2><p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">The dashboard includes login, watchlists, saved portfolios, chart overlays, candlestick pattern detection, technical indicators, and strategy automation.</p><div className="mt-8 flex flex-wrap gap-3"><button onClick={() => router.push('/dashboard')} className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:brightness-110">Start trading <ArrowRight size={16} /></button><a href="#features" className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">Explore features</a></div><div className="mt-8 grid gap-4 sm:grid-cols-3">{[['Sim cash', '$100K'], ['Assets', '8'], ['Patterns', 'Auto-detected']].map(([label, value]) => <div key={label as string} className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label as string}</p><p className="mt-2 text-2xl font-semibold text-white">{value as string}</p></div>)}</div></div><div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-5 shadow-2xl shadow-black/25 backdrop-blur-xl" id="platform"><div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5"><div className="flex items-center justify-between"><div><p className="text-xs uppercase tracking-[0.24em] text-slate-400">Platform preview</p><h3 className="mt-1 text-2xl font-semibold text-white">Dashboard ready</h3></div><div className="rounded-2xl bg-sky-500/10 p-3 text-sky-300"><BarChart2 size={18} /></div></div><div className="mt-6 grid gap-3 sm:grid-cols-2">{features.slice(0, 4).map((feature) => <div key={feature.title} className="rounded-3xl border border-white/10 bg-slate-950/60 p-4"><div className="flex items-center gap-3"><div className="rounded-2xl bg-sky-500/10 p-2 text-sky-300"><feature.icon size={16} /></div><p className="text-sm font-medium text-white">{feature.title}</p></div></div>)}</div><div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/60 p-4"><div className="flex items-center justify-between"><p className="text-sm font-semibold text-white">Real-time chart</p><span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">Live</span></div><div className="mt-4 h-40 rounded-2xl bg-[linear-gradient(135deg,rgba(14,165,233,0.12),rgba(99,102,241,0.05))]" /></div></div></div></section><section id="features" className="mt-16"><div className="mb-6 flex items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.24em] text-slate-400">What is included</p><h3 className="mt-2 text-3xl font-semibold text-white">Everything needed for the project</h3></div><button onClick={() => router.push('/dashboard')} className="hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 md:inline-flex">Open dashboard</button></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}</div></section></main></div>; }