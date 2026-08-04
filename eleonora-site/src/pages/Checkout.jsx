import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';
import { placeOrder } from '../services/orderService';
import { COUNTRIES } from '../data/countries';
import Input from '../components/Input';
import Select from '../components/Select';
import Button from '../components/Button';
import SEO from '../components/SEO';

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', country: COUNTRIES[0] });
  const [error, setError] = useState('');
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setPlacing(true);
    try {
      await placeOrder({ items, subtotal, shipping: form });
      clearCart();
      setPlaced(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setPlacing(false);
    }
  }

  if (placed) {
    return (
      <div className="section container checkout checkout--done">
        <SEO title="შეკვეთა მიღებულია" />
        <h1>მადლობა შენი შეკვეთისთვის!</h1>
        <p>დაგიკავშირდებით მითითებულ ელფოსტაზე მიწოდების დეტალების დასაზუსტებლად.</p>
        <Button onClick={() => navigate('/shop')}>დაბრუნება მაღაზიაში</Button>
      </div>
    );
  }

  return (
    <div className="section container checkout">
      <SEO title="გადახდა" />
      <h1>გადახდა</h1>
      <p className="checkout__note">
        გადახდის მეთოდი ამჟამად: <strong>ნაღდი ანგარიშსწორება მიწოდებისას ან საბანკო გადარიცხვა</strong>.
        ჩვენი გუნდი დაგიკავშირდებათ შეკვეთის დასადასტურებლად. ბარათით გადახდა მალე დაემატება.
      </p>

      <form className="checkout__form" onSubmit={handleSubmit}>
        <Input label="სახელი და გვარი" required value={form.name} onChange={(e) => update('name', e.target.value)} />
        <Input label="ელფოსტა" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} />
        <Input label="მისამართი" required value={form.address} onChange={(e) => update('address', e.target.value)} />
        <Select label="ქვეყანა" value={form.country} onChange={(e) => update('country', e.target.value)}>
          {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </Select>

        <div className="checkout__summary">
          <span>ჯამი</span>
          <strong>{formatPrice(subtotal)}</strong>
        </div>

        {error && <p className="checkout__error">{error}</p>}
        <Button type="submit" disabled={placing || items.length === 0}>
          {placing ? 'მუშავდება…' : 'შეკვეთის დადასტურება'}
        </Button>
      </form>

      <style>{`
        .checkout h1 { font-size: var(--fs-h1); margin-bottom: var(--sp-2); }
        .checkout__note { color: var(--c-text-muted); font-size: 0.9rem; margin-bottom: var(--sp-4); max-width: 60ch; }
        .checkout__form { display: flex; flex-direction: column; gap: var(--sp-3); max-width: 480px; }
        .checkout__summary { display: flex; justify-content: space-between; border-top: 1px solid var(--c-hairline); padding-top: var(--sp-2); }
        .checkout__error { color: #a4483a; font-size: 0.9rem; }
        .checkout--done { text-align: center; }
        .checkout--done p { color: var(--c-text-muted); margin: var(--sp-2) 0 var(--sp-4); }
      `}</style>
    </div>
  );
}
