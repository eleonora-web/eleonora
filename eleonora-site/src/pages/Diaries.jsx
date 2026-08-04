import React from 'react';
import SEO from '../components/SEO';

const PLACEHOLDER_POSTS = [
  { title: 'ესკიზიდან კაბამდე', excerpt: 'როგორ იბადება Signature Dress-ის იდეა — პირველი ხაზებიდან ქსოვილამდე.' },
  { title: 'ქსოვილის შერჩევა', excerpt: 'რატომ გვირჩევნია გარკვეული ტექსტურები კორსეტული კონსტრუქციისთვის.' },
  { title: 'ატელიეს ერთი დღე', excerpt: 'კულისებს მიღმა — პროცესი, რომელიც ჩვეულებრივ არავის უნახავს.' },
];

export default function Diaries() {
  return (
    <div className="section container diaries">
      <SEO title="Atelier Diaries" />
      <p className="eyebrow">Atelier Diaries</p>
      <h1>სამუშაო პროცესი და ესკიზები</h1>
      <p className="diaries__lede">მალე აქ გამოქვეყნდება ჩვენი ატელიეს პროცესის ამბები.</p>

      <div className="diaries__grid">
        {PLACEHOLDER_POSTS.map((post) => (
          <article key={post.title} className="diaries__post">
            <div className="diaries__thumb" aria-hidden="true" />
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </div>

      <style>{`
        .diaries h1 { font-size: var(--fs-h1); margin: var(--sp-1) 0 var(--sp-2); }
        .diaries__lede { color: var(--c-text-muted); margin-bottom: var(--sp-5); }
        .diaries__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--sp-4); }
        .diaries__thumb { aspect-ratio: 4/3; background: repeating-linear-gradient(135deg, var(--c-ivory-dim), var(--c-ivory-dim) 10px, var(--c-ivory) 10px, var(--c-ivory) 20px); margin-bottom: var(--sp-2); }
        .diaries__post h3 { font-size: 1.05rem; margin-bottom: 4px; }
        .diaries__post p { color: var(--c-text-muted); font-size: 0.9rem; }
      `}</style>
    </div>
  );
}
