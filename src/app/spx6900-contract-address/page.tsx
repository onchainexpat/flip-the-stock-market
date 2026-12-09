import type { Metadata } from 'next';
import Link from 'next/link';
import { Contracts } from '../../components/Contracts';
import { JsonLd } from '../../components/JsonLd';
import { FACTS_CHECKED, breadcrumbJsonLd, faqJsonLd } from '../../lib/site';

const title = 'SPX6900 Contract Address on Ethereum, Base and Solana';
const description =
  'The SPX6900 (S&P 6900) contract addresses on Ethereum, Base and Solana, with explorer links and how to check you are not buying a fake token.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/spx6900-contract-address' },
  openGraph: {
    title,
    description,
    url: '/spx6900-contract-address',
    type: 'article',
  },
};

const FAQ = [
  {
    q: 'Why does SPX6900 have three addresses?',
    a: 'The token started on Ethereum and was later made available on Base and on Solana. Each chain keeps its own record, so the same token has a different address on each one.',
  },
  {
    q: 'Which address should I use?',
    a: 'The one for the chain your wallet and funds are on. A wallet on Base uses the Base address, and a Solana wallet uses the Solana address.',
  },
  {
    q: 'Do I need the address on Coinbase or Kraken?',
    a: 'No. A centralized exchange lists the token for you. Check that the ticker SPX is labelled SPX6900. You only need an address when you withdraw to your own wallet or swap onchain.',
  },
] as const;

export default function ContractAddress() {
  return (
    <article className="page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Where to buy SPX6900', path: '/' },
          {
            name: 'SPX6900 contract address',
            path: '/spx6900-contract-address',
          },
        ])}
      />
      <JsonLd data={faqJsonLd(FAQ)} />
      <header className="page-head">
        <h1>SPX6900 contract address</h1>
        <p className="deck">
          SPX6900 lives on three chains, each with its own address. Anything
          with the same name and a different address is a fake.
        </p>
      </header>
      <div className="prose-grid">
        <div className="prose">
          <Contracts />

          <h2>How to check an address before you swap</h2>
          <ol className="steps">
            <li>
              <p>
                Copy the address from this page with the button, never by
                retyping it.
              </p>
            </li>
            <li>
              <p>
                Paste it into the exchange’s token search instead of typing the
                name.
              </p>
            </li>
            <li>
              <p>
                Compare the first and last four characters in your wallet’s
                confirmation screen with the address here.
              </p>
            </li>
            <li>
              <p>
                Open the explorer link and look at the holder count. A fake has
                a handful of holders. The real token has many thousands.
              </p>
            </li>
          </ol>

          <h2>Questions about the address</h2>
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
        <aside className="ratings">
          <h2>Not using a wallet?</h2>
          <p>
            Three of the eight places to buy need no address at all.{' '}
            <Link href="/#chart">See the chart of where to buy SPX6900.</Link>
          </p>
        </aside>
      </div>
    </article>
  );
}
