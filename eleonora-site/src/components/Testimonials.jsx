import React from 'react';
import Rating from './Rating';

const PLACEHOLDER_TESTIMONIALS = [
  { name: 'ნინო', quote: 'პირველად ვიგრძენი, რომ კაბამ ჩემი სხეული "დამიცვა", და არა შემიზღუდა.', rating: 5 },
  { name: 'თამარ', quote: 'ოსტატობა ჩანს ყოველ ნაკერში — ნამდვილად სხვა დონეა.', rating: 5 },
  { name: 'მარიამ', quote: 'კომფორტი, რომელსაც არასდროს მოველოდი კორსეტისგან.', rating: 4 },
];

export default function Testimonials({ items = PLACEHOLDER_TESTIMONIALS }) {
  return (
    <section className="testimonials">
      <p className="eyebrow">The Eleonora Muse</p>
      <h2>რას ამბობენ ჩვენი მომხმარებლები</h2>
      <div className="testimonials__grid">
        {items.map((t) => (
          <blockquote key={t.name} className="testimonials__item">
            <Rating value={t.rating} />
            <p>"{t.quote}"</p>
            <cite>— {t.name}</cite>
          </blockquote>
        ))}
      </div>
      <style>{`
        .testimonials { text-align: center; }
        .testimonials h2 { font-size: var(--fs-h2); margin: var(--sp-1) 0 var(--sp-5); }
        .testimonials__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--sp-4); text-align: left; }
        .testimonials__item { margin: 0; padding: var(--sp-3); border-top: 1px solid var(--c-hairline); }
        .testimonials__item p { margin: var(--sp-2) 0; color: var(--c-text-muted); font-style: italic; }
        .testimonials__item cite { font-size: var(--fs-small); letter-spacing: 0.08em; text-transform: uppercase; }
      `}</style>
    </section>
  );
}
