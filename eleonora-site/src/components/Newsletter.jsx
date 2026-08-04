import React, { useState } from 'react';
import Input from './Input';
import Button from './Button';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // No backend yet — swap for a real subscribe endpoint later.
    setSubmitted(true);
  }

  return (
    <section className="newsletter">
      <h2>გამოიწერე სიახლეები</h2>
      <p>პირველივემ გაიგე ახალი კოლექციების შესახებ.</p>
      {submitted ? (
        <p className="newsletter__success">მადლობა! მალე დაგიკავშირდებით.</p>
      ) : (
        <form onSubmit={handleSubmit} className="newsletter__form">
          <Input
            type="email"
            required
            placeholder="თქვენი ელფოსტა"
            aria-label="ელფოსტა"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button type="submit">გამოწერა</Button>
        </form>
      )}
      <style>{`
        .newsletter { text-align: center; max-width: 480px; margin: 0 auto; }
        .newsletter h2 { font-size: var(--fs-h2); margin-bottom: var(--sp-1); }
        .newsletter p { color: var(--c-text-muted); margin-bottom: var(--sp-3); }
        .newsletter__form { display: flex; gap: var(--sp-2); align-items: flex-end; }
        .newsletter__form > :first-child { flex: 1; }
        .newsletter__success { color: var(--c-champagne-deep); }
      `}</style>
    </section>
  );
}
