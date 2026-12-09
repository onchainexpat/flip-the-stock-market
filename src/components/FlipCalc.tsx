'use client';

import { useState } from 'react';
import { approx } from '../lib/market';

const money = (v: number) =>
  `$${v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function FlipCalc({
  price,
  priceAtFlip,
}: { price: number; priceAtFlip: number }) {
  const [raw, setRaw] = useState('1000');
  const n = Number.parseFloat(raw.replace(/,/g, ''));
  const ok = Number.isFinite(n) && n >= 0;

  return (
    <div className="calc">
      <label htmlFor="calc-amount">How much SPX6900 do you hold?</label>
      <div className="calc-row">
        <input
          id="calc-amount"
          inputMode="decimal"
          autoComplete="off"
          value={raw}
          onChange={(e) => setRaw(e.target.value.replace(/[^0-9.,]/g, ''))}
          aria-describedby="calc-out"
        />
        <span className="calc-unit">SPX6900</span>
      </div>
      <dl id="calc-out" aria-live="polite">
        <div>
          <dt>Worth today</dt>
          <dd>{ok ? money(n * price) : 'Enter a number'}</dd>
        </div>
        <div>
          <dt>At the S&amp;P 500’s market cap (arithmetic, not a forecast)</dt>
          <dd className="calc-big">
            {ok ? (n > 0 ? approx(n * priceAtFlip) : '$0') : 'Enter a number'}
          </dd>
        </div>
      </dl>
    </div>
  );
}
