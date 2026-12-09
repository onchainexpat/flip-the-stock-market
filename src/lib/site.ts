export const SITE_URL = 'https://flipthestockmarket.com';
export const SITE_NAME = 'Flip The Stock Market';

// Bump when the buying facts on the site are rechecked. Shown on pages and
// used as lastmod in the sitemap.
export const FACTS_CHECKED = { iso: '2026-12-08', label: 'December 8, 2026' };

export const CONTRACTS = [
  {
    chain: 'Ethereum',
    address: '0xE0f63A424a4439cBE457D80E4f4b51aD25b2c56C',
    explorer:
      'https://etherscan.io/token/0xE0f63A424a4439cBE457D80E4f4b51aD25b2c56C',
    explorerName: 'Etherscan',
    note: 'The original SPX6900 token.',
  },
  {
    chain: 'Base',
    address: '0x50dA645f148798F68EF2d7dB7C1CB22A6819bb2C',
    explorer:
      'https://basescan.org/token/0x50dA645f148798F68EF2d7dB7C1CB22A6819bb2C',
    explorerName: 'Basescan',
    note: 'The one dcaspx.com and Aerodrome trade.',
  },
  {
    chain: 'Solana',
    address: 'J3NKxxXZcnNiMjKw9hYb2K4LUxgwB6t1FtPtQVsv3KFr',
    explorer:
      'https://solscan.io/token/J3NKxxXZcnNiMjKw9hYb2K4LUxgwB6t1FtPtQVsv3KFr',
    explorerName: 'Solscan',
    note: 'The one Raydium trades.',
  },
] as const;

export function dcaspxUrl(campaign: string, path = '/') {
  return `https://www.dcaspx.com${path}?utm_source=flipthestockmarket&utm_medium=cta&utm_campaign=${campaign}`;
}

export type Faq = { q: string; a: string };

export const HOME_FAQ: readonly Faq[] = [
  {
    q: 'Where can I buy SPX6900?',
    a: 'SPX6900 is sold on centralized exchanges (Coinbase, Kraken, Bybit and KuCoin among them), on onchain exchanges (Uniswap on Ethereum, Aerodrome on Base, Raydium on Solana) and through dcaspx.com, which buys it on Base for you after an email sign-in.',
  },
  {
    q: 'What is the easiest way to buy SPX6900 without a crypto wallet?',
    a: 'Use dcaspx.com or a centralized exchange. dcaspx.com signs you in with an email address and creates a wallet on Base for you, so there is no seed phrase and no gas to pay. An exchange such as Coinbase or Kraken also needs no wallet, but it asks for ID before you can buy.',
  },
  {
    q: 'Can I buy SPX6900 in the United States?',
    a: 'Yes. Coinbase and Kraken both list SPX6900 against the US dollar. Bybit and KuCoin do not serve US residents. Onchain exchanges have no sign-up, though their websites can block some regions.',
  },
  {
    q: 'Can I buy SPX6900 with a debit card?',
    a: 'Yes. Coinbase and Kraken take card payments once your account is verified. On dcaspx.com you add USDC by card through Coinbase inside the app, then tap buy. Onchain exchanges take crypto only.',
  },
  {
    q: 'Which blockchain is SPX6900 on?',
    a: 'Three. The original token is on Ethereum, and it also trades on Base and on Solana. Each chain has its own contract address, and a wallet on one chain cannot receive the token from another without a bridge.',
  },
  {
    q: 'How do I avoid buying a fake SPX6900?',
    a: 'Check the contract address before you swap. Fake tokens copy the name and the logo but cannot copy the address. On an exchange, check that the ticker SPX is labelled SPX6900 and not another asset.',
  },
  {
    q: 'What is the cheapest way to buy SPX6900?',
    a: 'It depends on the size of the buy. For small, regular buys, a swap on Base is hard to beat because network fees are low, and dcaspx.com covers the gas and charges 0.5% per swap. For one large buy, a centralized exchange with low trading fees usually costs less.',
  },
  {
    q: 'Who runs SPX6900? Is this the official site?',
    a: 'Nobody runs SPX6900. It has no team and no company behind it, which is part of the joke. This site is made by one holder, who also built dcaspx.com.',
  },
];

export function faqJsonLd(entries: readonly Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map((e) => ({
      '@type': 'Question',
      name: e.q,
      acceptedAnswer: { '@type': 'Answer', text: e.a },
    })),
  };
}

export function breadcrumbJsonLd(
  trail: readonly { name: string; path: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path}`,
    })),
  };
}
