import type { Metadata } from 'next';
import Link from 'next/link';
import { Cover } from '../components/Chart';
import { Contracts } from '../components/Contracts';
import { Disc } from '../components/Disc';
import { JsonLd } from '../components/JsonLd';
import { RoadTest } from '../components/RoadTest';
import { getMarket } from '../lib/market';
import { PLACES, WALLETS } from '../lib/places';
import {
  FACTS_CHECKED,
  HOME_FAQ,
  SITE_NAME,
  SITE_URL,
  dcaspxUrl,
  faqJsonLd,
} from '../lib/site';

export const revalidate = 600;

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Where to Buy SPX6900 (S&P 6900): 8 Places Compared',
    description:
      'Every place that sells SPX6900 and what each one asks of you. Tick what applies and the chart re-sorts.',
    url: '/',
  },
};

export default async function Home() {
  const m = await getMarket();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: SITE_NAME,
          url: SITE_URL,
          description: 'An independent buyer’s guide to SPX6900 (S&P 6900).',
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Places to buy SPX6900',
          itemListElement: PLACES.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: p.name,
            url: `${SITE_URL}/where-to-buy/${p.slug}`,
          })),
        }}
      />
      <JsonLd data={faqJsonLd(HOME_FAQ)} />

      <Cover>
        <h1>Where to buy SPX6900</h1>
        <p className="deck">
          Eight places sell it. We checked what each one asks of you before you
          can buy. Tick what applies and the chart re-sorts.
        </p>
        <a
          className="btn btn-solid cover-cta"
          href={dcaspxUrl('cover')}
          target="_blank"
          rel="noreferrer noopener"
        >
          Our pick, and we built it: start on dcaspx.com
        </a>
      </Cover>

      <section className="band chart-notes">
        <ul className="legend" aria-label="How to read the chart">
          <li>
            <Disc level={2} /> Yes
          </li>
          <li>
            <Disc level={1} /> Partly
          </li>
          <li>
            <Disc level={0} /> No
          </li>
        </ul>
        <p>
          We built dcaspx.com, which is why it is first when nothing is ticked.
          Every row is marked against the same six questions, and each place’s
          page says who should skip it. Facts checked {FACTS_CHECKED.label}.
        </p>
      </section>

      <section className="band steps-band" aria-labelledby="steps-h">
        <h2 id="steps-h">The short way to buy SPX6900</h2>
        <div className="steps-grid">
          <ol className="steps">
            <li>
              <h3>Sign in with an email address</h3>
              <p>
                dcaspx.com creates a wallet on Base for you. There is no browser
                extension and no seed phrase to write down.
              </p>
            </li>
            <li>
              <h3>Add USDC</h3>
              <p>
                Pay by debit card through Coinbase inside the app, or send USDC
                on Base from an exchange or another wallet.
              </p>
            </li>
            <li>
              <h3>Tap buy</h3>
              <p>
                Each tap swaps $6.90 of USDC into SPX6900. Gas is covered, the
                fee is 0.5%, and the coins land in a wallet you control.
              </p>
            </li>
          </ol>
          <div className="steps-side">
            <a
              className="btn btn-solid btn-big"
              href={dcaspxUrl('steps')}
              target="_blank"
              rel="noreferrer noopener"
            >
              Start on dcaspx.com
            </a>
            <p>
              Buying a lot in one go, or prefer an exchange you already use?{' '}
              <Link href="/how-to-buy-spx6900">
                Read the full guide to every route.
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="band ink" aria-labelledby="flip-h">
        <h2 id="flip-h">SPX6900 against the S&amp;P 500</h2>
        <p className="band-deck">
          The coin’s whole premise is flipping the stock market. Here is how far
          it has to go.
        </p>
        <RoadTest m={m} />
      </section>

      <section className="band" aria-labelledby="ca-h">
        <h2 id="ca-h">SPX6900 contract addresses</h2>
        <p className="band-deck">
          Fake tokens copy the name and the logo. They cannot copy the address.
          Check it before every swap.
        </p>
        <Contracts />
      </section>

      <section className="band" aria-labelledby="wallet-h">
        <h2 id="wallet-h">Wallets for the onchain routes</h2>
        <p className="band-deck">
          Uniswap, Aerodrome and Raydium need a wallet of your own. dcaspx.com
          and the exchanges do not.
        </p>
        <ul className="wallets">
          {WALLETS.map((w) => (
            <li key={w.name}>
              <a
                href={w.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
              >
                {w.name}
              </a>
              <span>{w.chains}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="band" aria-labelledby="faq-h">
        <h2 id="faq-h">Questions people ask before buying</h2>
        <dl className="faq">
          {HOME_FAQ.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
