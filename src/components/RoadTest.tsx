import { type Market, approx, cap, pct, times, usd } from '../lib/market';
import { FlipCalc } from './FlipCalc';

// SPX6900 against the S&P 500, set like a magazine's side-by-side spec table.
export function RoadTest({ m, calc = true }: { m: Market; calc?: boolean }) {
  return (
    <div className="roadtest">
      <table className="specs">
        <caption className="sr-only">
          SPX6900 compared with the S&amp;P 500
        </caption>
        <thead>
          <tr>
            <td />
            <th scope="col">SPX6900</th>
            <th scope="col">S&amp;P 500</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Price or level</th>
            <td>{usd(m.spxPrice, 4)}</td>
            <td>
              {m.snpLevel === null ? 'unavailable' : usd(m.snpLevel).slice(1)}
            </td>
          </tr>
          <tr>
            <th scope="row">Change, 24 hours</th>
            <td>{pct(m.spxChange) || 'unavailable'}</td>
            <td>{pct(m.snpChange) || 'unavailable'}</td>
          </tr>
          <tr>
            <th scope="row">Market cap</th>
            <td>{cap(m.spxCap)}</td>
            <td>
              {m.snpCap === null ? 'unavailable' : `about ${cap(m.snpCap)}`}
            </td>
          </tr>
          <tr>
            <th scope="row">Run by</th>
            <td>Nobody</td>
            <td>S&amp;P Dow Jones Indices</td>
          </tr>
        </tbody>
      </table>
      <div className="verdict">
        {m.multiple !== null ? (
          <p className="verdict-line">
            The S&amp;P 500 is about <strong>{times(m.multiple)}</strong>{' '}
            bigger.
            {m.doublings !== null && (
              <>
                {' '}
                SPX6900 would have to double{' '}
                <strong>{m.doublings} times</strong> to flip it.
              </>
            )}
          </p>
        ) : (
          <p className="verdict-line">
            The live comparison is unavailable right now.
          </p>
        )}
        {m.priceAtFlip !== null && (
          <p className="verdict-note">
            At the S&amp;P 500’s market cap, one SPX6900 would be{' '}
            {approx(m.priceAtFlip)}. This is arithmetic, not a forecast.
          </p>
        )}
        {calc && m.spxPrice !== null && m.priceAtFlip !== null && (
          <FlipCalc price={m.spxPrice} priceAtFlip={m.priceAtFlip} />
        )}
      </div>
    </div>
  );
}
