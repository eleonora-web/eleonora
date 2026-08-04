import React, { useState } from 'react';
import Accordion from '../components/Accordion';
import SEO from '../components/SEO';

const STEPS = [
  { title: '1. გაზომე წელი', body: 'წელის ყველაზე ვიწრო ნაწილი, ჩვეულებრივი ტანსაცმლის ქვეშ, სუნთქვის გარეშე დაჭერით.' },
  { title: '2. გაზომე მკერდი', body: 'მკერდის ყველაზე ფართო წერტილი, ლენტი პარალელურად იატაკთან.' },
  { title: '3. აირჩიე კომფორტის დონე', body: 'ELEONORA-ს კორსეტები აგებულია მხარდაჭერისთვის ბიუსჰალტერის გარეშე — თუ შუალედშია ზომა, აირჩიე უფრო დიდი.' },
  { title: '4. გადაამოწმე სიგრძე', body: 'საღამოს კაბებისთვის გაზომე მანძილი მკერდიდან სასურველ სიგრძემდე ქუსლიანი ფეხსაცმლით.' },
];

export default function FitGuide() {
  const [waist, setWaist] = useState('');
  const [bust, setBust] = useState('');

  const suggestedSize = (() => {
    const w = Number(waist);
    if (!w) return null;
    if (w < 62) return 'XS';
    if (w < 68) return 'S';
    if (w < 74) return 'M';
    if (w < 82) return 'L';
    return 'XL';
  })();

  return (
    <div className="section container fit-guide">
      <SEO title="Fit Guide" description="ინტერაქციული გზამკვლევი ზუსტი ზომის შესარჩევად." />
      <p className="eyebrow">The Fit Guide</p>
      <h1>იპოვე შენი ზუსტი ზომა</h1>
      <p className="fit-guide__lede">
        ინტერაქციული გზამკვლევი, თუ როგორ უნდა შეირჩეს კორსეტიანი კაბა ზუსტად ზომის მიხედვით.
      </p>

      <div className="fit-guide__body">
        <Accordion items={STEPS.map((s) => ({ title: s.title, body: s.body }))} />

        <div className="fit-guide__calculator">
          <h2>სწრაფი გამოთვლა</h2>
          <label>
            წელის გარშემოწერილობა (სმ)
            <input type="number" value={waist} onChange={(e) => setWaist(e.target.value)} />
          </label>
          <label>
            მკერდის გარშემოწერილობა (სმ)
            <input type="number" value={bust} onChange={(e) => setBust(e.target.value)} />
          </label>
          {suggestedSize && (
            <p className="fit-guide__result">
              სავარაუდო ზომა: <strong>{suggestedSize}</strong>
            </p>
          )}
          <p className="fit-guide__disclaimer">
            ეს არის საორიენტაციო შედეგი — საბოლოო ზომისთვის გირჩევთ სპეციალურ კონსულტაციას.
          </p>
        </div>
      </div>

      <style>{`
        .fit-guide h1 { font-size: var(--fs-h1); margin: var(--sp-1) 0 var(--sp-2); }
        .fit-guide__lede { color: var(--c-text-muted); max-width: 60ch; margin-bottom: var(--sp-5); }
        .fit-guide__body { display: grid; grid-template-columns: 1.3fr 1fr; gap: var(--sp-6); align-items: start; }
        .fit-guide__calculator { border: 1px solid var(--c-hairline); padding: var(--sp-4); }
        .fit-guide__calculator h2 { font-size: var(--fs-h3); margin-bottom: var(--sp-3); }
        .fit-guide__calculator label { display: flex; flex-direction: column; gap: 6px; font-size: 0.9rem; margin-bottom: var(--sp-3); }
        .fit-guide__calculator input { padding: 0.6em; border: 1px solid var(--c-hairline); background: transparent; color: var(--c-text-primary); }
        .fit-guide__result { font-size: 1.1rem; margin-top: var(--sp-2); }
        .fit-guide__disclaimer { font-size: var(--fs-small); color: var(--c-text-muted); margin-top: var(--sp-2); }
        @media (max-width: 900px) { .fit-guide__body { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
