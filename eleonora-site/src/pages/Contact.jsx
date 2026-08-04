import React, { useState } from 'react';
import Input from '../components/Input';
import Button from '../components/Button';
import SEO from '../components/SEO';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // No backend yet — swap for a real contact endpoint later.
    setSubmitted(true);
  }

  return (
    <div className="section container contact">
      <SEO title="კონტაქტი" />
      <h1>კონტაქტი</h1>
      {submitted ? (
        <p>მადლობა შეტყობინებისთვის — მალე დაგიკავშირდებით.</p>
      ) : (
        <form className="contact__form" onSubmit={handleSubmit}>
          <Input label="სახელი" required />
          <Input label="ელფოსტა" type="email" required />
          <label className="field">
            <span className="field__label">შეტყობინება</span>
            <textarea className="field__control" rows={5} required />
          </label>
          <Button type="submit">გაგზავნა</Button>
        </form>
      )}
      <style>{`
        .contact h1 { font-size: var(--fs-h1); margin-bottom: var(--sp-4); }
        .contact__form { display: flex; flex-direction: column; gap: var(--sp-3); max-width: 480px; }
        .field { display: flex; flex-direction: column; gap: 6px; }
        .field__label { font-size: var(--fs-small); text-transform: uppercase; letter-spacing: 0.06em; color: var(--c-text-muted); }
        .field__control { font-family: var(--font-body); padding: 0.75em 1em; border: 1px solid var(--c-hairline); background: transparent; color: var(--c-text-primary); }
      `}</style>
    </div>
  );
}
