import type { Metadata, Viewport } from 'next';
import { Besley, Libre_Franklin } from 'next/font/google';
import Link from 'next/link';
import { SITE_NAME, SITE_URL, dcaspxUrl } from '../lib/site';
import './global.css';

const sans = Libre_Franklin({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});
const serif = Besley({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffd60a',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Where to Buy SPX6900 (S&P 6900): 8 Places Compared',
    template: '%s · Flip The Stock Market',
  },
  description:
    'Every place that sells SPX6900, compared: dcaspx.com, Coinbase, Kraken, Bybit, KuCoin, Uniswap, Aerodrome and Raydium. What each asks of you, and how to buy.',
  applicationName: SITE_NAME,
  openGraph: { siteName: SITE_NAME, type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image', creator: '@onchainexpat' },
  robots: { index: true, follow: true },
};

const NAV = [
  { href: '/', label: 'Where to buy' },
  { href: '/how-to-buy-spx6900', label: 'How to buy' },
  { href: '/spx6900-contract-address', label: 'Contract addresses' },
  { href: '/spx6900-vs-sp500', label: 'SPX6900 vs S&P 500' },
];

export default function RootLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to the content
        </a>
        <header className="mast">
          <Link href="/" className="mast-name">
            Flip the <span>stock market</span>
          </Link>
          <nav aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="foot-grid">
            <div>
              <p className="foot-name">Flip the stock market</p>
              <p>
                A buyer’s guide to SPX6900, made by one holder. SPX6900 has no
                team and no company, so there is no official site. This is not
                one.
              </p>
            </div>
            <div>
              <h2>Straight with you</h2>
              <p>
                The same person built{' '}
                <a href={dcaspxUrl('footer')}>dcaspx.com</a>, which is why it is
                listed first. The Raydium and Infinex links carry a referral
                code. Nothing here is financial advice, and a memecoin can go to
                zero.
              </p>
            </div>
            <nav aria-label="Footer">
              <h2>Pages</h2>
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
              <a
                href="https://x.com/onchainexpat"
                target="_blank"
                rel="noopener noreferrer"
              >
                Feedback, on X
              </a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
