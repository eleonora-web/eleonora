import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__media" aria-hidden="true" />
      <motion.div
        className="container hero__copy"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">Structured Elegance</p>
        <h1>ELEONORA</h1>
        <p className="hero__slogan">ელეგანტურობა, რომელიც გმატებთ თავდაჯერებულობას.</p>
        <div className="hero__cta">
          <Link to="/shop" className="btn">აღმოაჩინე კოლექცია</Link>
          <Link to="/about" className="btn btn-ghost">ჩვენი ისტორია</Link>
        </div>
      </motion.div>
      <style>{`
        .hero { position: relative; min-height: 92vh; display: flex; align-items: flex-end; overflow: hidden; }
        .hero__media { position: absolute; inset: 0; background: linear-gradient(180deg, var(--c-obsidian) 0%, var(--c-obsidian-soft) 100%); }
        .hero__media::after { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at 30% 20%, rgba(205,182,146,0.12), transparent 60%); }
        .hero__copy { position: relative; color: var(--c-ivory); padding-bottom: var(--sp-6); max-width: 720px; }
        .hero__copy h1 { font-size: var(--fs-hero); margin-bottom: var(--sp-3); }
        .hero__slogan { font-size: 1.15rem; color: var(--c-ivory-dim); max-width: 30ch; margin-bottom: var(--sp-4); }
        .hero__cta { display: flex; gap: var(--sp-3); flex-wrap: wrap; }
        .hero .btn { border-color: var(--c-ivory); color: var(--c-ivory); }
        .hero .btn:hover { background: var(--c-ivory); color: var(--c-obsidian); }
      `}</style>
    </section>
  );
}
