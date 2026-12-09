import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '../../components/JsonLd';
import { RoadTest } from '../../components/RoadTest';
import { getMarket } from '../../lib/market';
import { breadcrumbJsonLd, faqJsonLd } from '../../lib/site';

export const revalidate = 600;

const title = 'SPX6900 vs S&P 500: Live Market Cap Comparison and Calculator';
const description =
  'SPX6900 against the S&P 500, live: price, market cap, how many times bigger the index is, and what your SPX6900 would be worth at the S&P 500’s market cap.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/spx6900-vs-sp500' },
  openGraph: { title, description, url: '/spx6900-vs-sp500', type: 'article' },
};

const FAQ = [
  {
    q: 'What does “flip the stock market” mean?',
    a: 'It is the running joke of SPX6900: that a memecoin named S&P 6900 will one day have a larger market cap than the S&P 500 index. “Flipping” is crypto slang for one asset overtaking another by market cap.',
  },
  {
    q: 'Is SPX6900 connected to the S&P 500?',
    a: 'No. SPX6900 is a memecoin that parodies the index. It does not track the S&P 500, holds no shares, and has nothing to do with S&P Dow Jones Indices.',
  },
  {
    q: 'How is the comparison worked out?',
    a: 'SPX6900’s price and market cap come from CoinGecko and refresh every ten minutes. The S&P 500’s level comes from Yahoo Finance. Its total market cap is estimated from that level, scaled from $53.03 trillion at a close of 6,296.79 on July 18, 2025, so treat it as close and not exact. The multiple is one market cap divided by the other.',
  },
] as const;

export default async function Versus() {
  const m = await getMarket();
  return (
    <article className="page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Where to buy SPX6900', path: '/' },
          { name: 'SPX6900 vs S&P 500', path: '/spx6900-vs-sp500' },
        ])}
      />
      <JsonLd data={faqJsonLd(FAQ)} />
      <header className="page-head">
        <h1>SPX6900 vs S&amp;P 500</h1>
        <p className="deck">
          One is 500 of the largest companies in America. The other is a coin
          with no team. Here is the gap between them, live.
        </p>
      </header>
      <section className="band ink band-flush" aria-label="Live comparison">
        <RoadTest m={m} />
      </section>
      <div className="prose-grid">
        <div className="prose">
          <h2>Questions about the comparison</h2>
          <dl className="faq faq-single">
            {FAQ.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
        <aside className="ratings">
          <h2>Want some?</h2>
          <p>
            Eight places sell SPX6900.{' '}
            <Link href="/#chart">See the chart of where to buy it.</Link>
          </p>
        </aside>
      </div>
    </article>
  );
}
