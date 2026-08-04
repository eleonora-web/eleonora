import React from 'react';
import Reveal from '../components/Reveal';
import CorsetSketch from '../components/CorsetSketch';
import SEO from '../components/SEO';

const TIMELINE = [
  {
    title: 'Genesis',
    body: `ბრენდის შექმნის იდეა გაჩნდა ერთი დილემის გადაჭრის სურვილით: "სილამაზე თუ
    კომფორტი?" ტრადიციული საღამოს კაბები ხშირად ზღუდავდა ქალს თავისუფლებაში —
    განსაკუთრებით ზურგზე ამოღებული დეკოლტისა და თეთრეულის შერჩევისას. სწორედ აქედან
    დაიწყო ძიება: როგორ შექმნილიყო სამოსი, რომელიც სხეულს მისცემდა იდეალურ ფორმას
    ბიუსჰალტერის საჭიროების გარეშე, თუმცა შეენარჩუნებინა სიმსუბუქე.`,
  },
  {
    title: 'ფილოსოფია',
    body: `"მე მინდოდა შემექმნა კაბა, რომელიც ქალს აგრძნობინებდა თავს დაცულად, როგორც
    აბჯარში — მაგრამ ამავე დროს ისეთივე მსუბუქად, როგორც მეორე კანში." ეს არის
    ELEONORA-ს ამოსავალი წერტილი: სტრუქტურული ელეგანტურობისა და ფუნქციური კომფორტის
    სინთეზი.`,
  },
  {
    title: 'ოსტატობა',
    body: `თითოეული კორსეტი აგებულია ანატომიური სიზუსტით — ხაზი იმეორებს სხეულის
    ბუნებრივ მრუდეებს. ჩაშენებული კონსტრუქცია მკერდს სრულ მხარდაჭერას აძლევს, რაც
    მფლობელს საშუალებას აძლევს, უარი თქვას ზედმეტ დეტალებზე. შედეგი: სილუეტი, რომელიც
    მყარია, მაგრამ არასდროს მძიმე.`,
  },
];

export default function About() {
  return (
    <article className="section container heritage">
      <SEO title="ჩვენი ისტორია" description="ELEONORA-ს ისტორია და ფილოსოფია — სტრუქტურული ელეგანტურობა და კორსეტული ხელოვნება." />
      <header className="heritage__intro">
        <p className="eyebrow">ისტორია და ფილოსოფია</p>
        <h1>ELEONORA</h1>
        <p className="heritage__lede">
          ELEONORA არის ქართული მოდის სახლი, რომლის ფილოსოფია ეფუძნება სტრუქტურული
          ელეგანტურობისა და ფუნქციური კომფორტის სინთეზს. ეს არ არის მხოლოდ სამოსი —
          ეს არის ქალის შინაგანი სიძლიერისა და თავდაჯერებულობის ვიზუალური გამოხატულება.
        </p>
      </header>

      <div className="heritage__body">
        <div className="heritage__timeline">
          {TIMELINE.map((item, i) => (
            <Reveal key={item.title} delay={i * 80} className="heritage__entry">
              <span className="heritage__num">{String(i + 1).padStart(2, '0')}</span>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </Reveal>
          ))}
        </div>

        <div className="heritage__sketch-col" aria-hidden="true">
          <CorsetSketch className="heritage__sketch" />
        </div>
      </div>

      <hr className="hairline" />

      <Reveal as="section" className="heritage__why">
        <p className="eyebrow">რატომ ELEONORA?</p>
        <h2>თავდაჯერებულობა იწყება იმით, თუ როგორ გრძნობ თავს საკუთარ სამოსში.</h2>
        <p>
          როდესაც ქალი იცვამს ELEONORA-ს კაბას, ის არა მხოლოდ ლამაზად გამოიყურება,
          არამედ გრძნობს იმ მყარ საყრდენს, რომელსაც ჩვენი კონსტრუქცია ანიჭებს. ეს
          არის ელეგანტურობა, რომელიც არ საჭიროებს მსხვერპლს.
        </p>
      </Reveal>

      <style>{`
        .heritage__intro {
          max-width: 70ch;
          margin-bottom: var(--sp-6);
        }
        .heritage__intro h1 {
          font-size: var(--fs-h1);
          margin: var(--sp-1) 0 var(--sp-3);
        }
        .heritage__lede {
          color: var(--c-text-muted);
          font-size: 1.05rem;
        }
        .heritage__body {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: var(--sp-6);
          align-items: start;
        }
        .heritage__timeline {
          display: flex;
          flex-direction: column;
          gap: var(--sp-6);
        }
        .heritage__entry {
          border-top: 1px solid var(--c-hairline);
          padding-top: var(--sp-3);
        }
        .heritage__num {
          font-family: var(--font-display);
          color: var(--c-champagne-deep);
          font-size: var(--fs-small);
        }
        .heritage__entry h2 {
          font-size: var(--fs-h2);
          margin: var(--sp-1) 0 var(--sp-2);
        }
        .heritage__entry p {
          color: var(--c-text-muted);
          white-space: pre-line;
        }
        .heritage__sketch-col {
          position: sticky;
          top: 6rem;
        }
        .heritage__sketch {
          width: 100%;
          max-width: 260px;
          margin: 0 auto;
        }
        .heritage__why {
          text-align: center;
          max-width: 60ch;
          margin: 0 auto;
        }
        .heritage__why h2 {
          font-size: var(--fs-h2);
          margin: var(--sp-2) 0 var(--sp-3);
        }
        .heritage__why p {
          color: var(--c-text-muted);
        }
        @media (max-width: 900px) {
          .heritage__body { grid-template-columns: 1fr; }
          .heritage__sketch-col { position: static; order: -1; }
          .heritage__sketch { max-width: 180px; }
        }
      `}</style>
    </article>
  );
}
