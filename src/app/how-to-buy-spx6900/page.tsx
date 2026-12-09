import type { Metadata } from 'next';
import Link from 'next/link';
import { Contracts } from '../../components/Contracts';
import { JsonLd } from '../../components/JsonLd';
import { PLACES, getPlace } from '../../lib/places';
import {
  FACTS_CHECKED,
  breadcrumbJsonLd,
  dcaspxUrl,
  faqJsonLd,
} from '../../lib/site';

const title = 'How to Buy SPX6900 (S&P 6900): Three Routes, Step by Step';
const description =
  'How to buy SPX6900 three ways: with an email address on dcaspx.com, on an exchange such as Coinbase or Kraken, or with your own wallet on Uniswap, Aerodrome or Raydium.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/how-to-buy-spx6900' },
  openGraph: {
    title,
    description,
    url: '/how-to-buy-spx6900',
    type: 'article',
  },
};

const FAQ = [
  {
    q: 'How long does it take to buy SPX6900?',
    a: 'With dcaspx.com, a few minutes from email sign-in to the first buy if you pay by card. On an exchange, identity verification can take from minutes to a few days before you can deposit. With your own funded wallet, a swap settles in seconds on Base and Solana and in under a minute on Ethereum.',
  },
  {
    q: 'What is the smallest amount of SPX6900 I can buy?',
    a: 'On dcaspx.com each buy is $6.90. Exchanges set their own minimum order, usually a few dollars. Onchain there is no minimum, but on Ethereum the gas can cost more than a small purchase.',
  },
  {
    q: 'Do I need ETH to buy SPX6900?',
    a: 'Only on the wallet route. A swap on Uniswap or Aerodrome needs ETH for gas, and Raydium needs SOL. dcaspx.com covers gas for you, and an exchange charges a trading fee with no gas.',
  },
  {
    q: 'Where does my SPX6900 go after I buy it?',
    a: 'On dcaspx.com and on the onchain exchanges it goes straight to a wallet you control. On a centralized exchange it stays in your exchange account until you withdraw it to your own wallet.',
  },
] as const;

function Route({ slugs, name }: { slugs: string[]; name: string }) {
  return (
    <ul className="route-places" aria-label={`Places on the ${name} route`}>
      {slugs.map((s) => {
        const p = getPlace(s);
        return p ? (
          <li key={s}>
            <Link href={`/where-to-buy/${p.slug}`}>{p.name}</Link>
            <span>{p.sub}</span>
          </li>
        ) : null;
      })}
    </ul>
  );
}

export default function HowToBuy() {
  return (
    <article className="page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Where to buy SPX6900', path: '/' },
          { name: 'How to buy SPX6900', path: '/how-to-buy-spx6900' },
        ])}
      />
      <JsonLd data={faqJsonLd(FAQ)} />
      <header className="page-head">
        <h1>How to buy SPX6900</h1>
        <p className="deck">
          There are three routes. Which one fits depends on whether you have a
          crypto wallet, how much you are buying, and where you live.
        </p>
      </header>

      <div className="prose-grid">
        <div className="prose">
          <h2 id="email">Route one: an email address and dcaspx.com</h2>
          <p>
            The shortest route if you have never owned crypto. It is built for
            small, regular buys rather than one large order.
          </p>
          <ol className="steps">
            {getPlace('dcaspx')?.steps.map((s) => (
              <li key={s}>
                <p>{s}</p>
              </li>
            ))}
          </ol>
          <p>{getPlace('dcaspx')?.costs}</p>
          <p>
            <a
              className="btn btn-solid"
              href={dcaspxUrl('howto')}
              target="_blank"
              rel="noreferrer noopener"
            >
              Start on dcaspx.com
            </a>
          </p>

          <h2 id="exchange">Route two: a centralized exchange</h2>
          <p>
            The usual route for one larger purchase. You open an account, prove
            who you are, pay in ordinary money, and the exchange holds the coins
            until you withdraw them.
          </p>
          <ol className="steps">
            <li>
              <p>
                Pick an exchange that serves your country. Coinbase and Kraken
                serve the United States. Bybit and KuCoin do not.
              </p>
            </li>
            <li>
              <p>Create an account and complete identity verification.</p>
            </li>
            <li>
              <p>Deposit money by bank transfer or card.</p>
            </li>
            <li>
              <p>
                Find the SPX market. On exchanges the ticker is SPX, so check
                that the full name reads SPX6900.
              </p>
            </li>
            <li>
              <p>
                Place the order. Read the fee on the confirmation screen first.
              </p>
            </li>
          </ol>
          <Route
            slugs={['coinbase', 'kraken', 'bybit', 'kucoin']}
            name="exchange"
          />

          <h2 id="wallet">
            Route three: your own wallet and an onchain exchange
          </h2>
          <p>
            The route for people who already hold crypto. Nobody asks for ID,
            and nobody can help if you lose the seed phrase.
          </p>
          <ol className="steps">
            <li>
              <p>
                Choose a chain. Base and Solana have low fees. Ethereum has the
                deepest pools and the highest gas.
              </p>
            </li>
            <li>
              <p>
                Fund a wallet on that chain, including a little of its native
                coin for fees.
              </p>
            </li>
            <li>
              <p>
                Open the exchange for that chain and paste the SPX6900 contract
                address from the list below.
              </p>
            </li>
            <li>
              <p>Check the quote, then confirm the swap in your wallet.</p>
            </li>
          </ol>
          <Route slugs={['aerodrome', 'uniswap', 'raydium']} name="wallet" />

          <h2 id="addresses">The contract addresses</h2>
          <p>
            Fake tokens copy the SPX6900 name. The address is the only thing
            they cannot copy.
          </p>
          <Contracts />

          <h2 id="questions">Questions about buying</h2>
          <dl className="faq faq-single">
            {FAQ.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="checked">Facts checked {FACTS_CHECKED.label}.</p>
        </div>

        <aside className="ratings" aria-labelledby="toc-h">
          <h2 id="toc-h">On this page</h2>
          <ul className="toc">
            <li>
              <a href="#email">An email address and dcaspx.com</a>
            </li>
            <li>
              <a href="#exchange">A centralized exchange</a>
            </li>
            <li>
              <a href="#wallet">Your own wallet</a>
            </li>
            <li>
              <a href="#addresses">The contract addresses</a>
            </li>
            <li>
              <a href="#questions">Questions about buying</a>
            </li>
          </ul>
          <p>
            All {PLACES.length} places are compared side by side on{' '}
            <Link href="/#chart">the chart</Link>.
          </p>
        </aside>
      </div>
    </article>
  );
}
