import { dcaspxUrl } from './site';

// 2 = yes, 1 = partly, 0 = no.
export type Level = 0 | 1 | 2;
export type CriterionKey =
  | 'noWallet'
  | 'noId'
  | 'card'
  | 'us'
  | 'custody'
  | 'noGas';

export const CRITERIA: readonly {
  key: CriterionKey;
  head: string;
  long: string;
}[] = [
  {
    key: 'noWallet',
    head: 'No wallet to set up',
    long: 'You can buy without setting up a crypto wallet first',
  },
  {
    key: 'noId',
    head: 'No ID check',
    long: 'You can buy without uploading identity documents',
  },
  {
    key: 'card',
    head: 'Pay by card',
    long: 'You can pay with a debit or credit card',
  },
  {
    key: 'us',
    head: 'Open to US',
    long: 'Open to people who live in the United States',
  },
  {
    key: 'custody',
    head: 'You hold the coins',
    long: 'The SPX6900 sits in a wallet only you control',
  },
  {
    key: 'noGas',
    head: 'No gas to pay',
    long: 'You pay no network fee to make the buy',
  },
];

export type FitKey = 'noWallet' | 'card' | 'us' | 'large';

export const FITS: readonly { key: FitKey; label: string }[] = [
  { key: 'noWallet', label: 'I have no crypto wallet' },
  { key: 'card', label: 'I want to pay by card' },
  { key: 'us', label: 'I live in the United States' },
  { key: 'large', label: 'I am buying a lot at once' },
];

export type Place = {
  slug: string;
  name: string;
  kind: 'app' | 'exchange' | 'onchain';
  kindLabel: string;
  sub: string;
  url: string;
  cta: string;
  network: string;
  ratings: Record<CriterionKey, Level>;
  // Why the place drops out when a "What fits you" box is ticked.
  misfit: Partial<Record<FitKey, string>>;
  need: string[];
  steps: string[];
  costs: string;
  suits: string;
  skip: string;
  notes: Partial<Record<CriterionKey, string>>;
};

export const PLACES: readonly Place[] = [
  {
    slug: 'dcaspx',
    name: 'dcaspx.com',
    kind: 'app',
    kindLabel: 'App on Base',
    sub: 'Email sign-in, gas covered. We built it.',
    url: dcaspxUrl('chart'),
    cta: 'Start on dcaspx.com',
    network: 'Base',
    ratings: { noWallet: 2, noId: 1, card: 2, us: 1, custody: 2, noGas: 2 },
    misfit: { large: 'Buys $6.90 per tap' },
    need: ['An email address', 'USDC on Base, or a debit card to add some'],
    steps: [
      'Sign in with your email. dcaspx.com creates a wallet on Base for you, with no browser extension and no seed phrase.',
      'Add USDC on Base. Pay by debit card through Coinbase inside the app, or send USDC on the Base network from an exchange or another wallet.',
      'Tap buy. The app shows a quote, swaps $6.90 of USDC into SPX6900 through Uniswap, and the SPX6900 lands in your own wallet.',
    ],
    costs:
      'A 0.5% fee per swap, about 3.5 cents on a $6.90 buy, plus the Uniswap pool fee already inside the quoted price. Gas is covered. Card funding carries Coinbase’s own fee, shown before you pay.',
    suits:
      'Small, regular buys by someone who does not want to run a wallet. It can send a daily reminder.',
    skip: 'One large purchase. Each tap buys $6.90, and a low-fee exchange costs less on a big order.',
    notes: {
      noId: 'No ID to sign in or to buy with USDC. Card funding runs through Coinbase, which may ask for it.',
      us: 'dcaspx.com sets no country limit of its own. Card funding depends on what Coinbase offers where you live.',
      custody:
        'The wallet is yours. You can export its private key from the account page.',
    },
  },
  {
    slug: 'coinbase',
    name: 'Coinbase',
    kind: 'exchange',
    kindLabel: 'Centralized exchange',
    sub: 'Exchange account, SPX/USD pair',
    url: 'https://www.coinbase.com/price/spx6900',
    cta: 'Go to Coinbase',
    network: 'Held by the exchange until you withdraw',
    ratings: { noWallet: 2, noId: 0, card: 2, us: 2, custody: 1, noGas: 2 },
    misfit: {},
    need: [
      'A Coinbase account',
      'Government ID for verification',
      'A bank account or card',
    ],
    steps: [
      'Create a Coinbase account and complete identity verification.',
      'Add a payment method, or deposit US dollars.',
      'Search for SPX6900. The ticker is SPX. Check the name reads SPX6900.',
      'Enter an amount, read the fee on the preview screen, and confirm.',
    ],
    costs:
      'Coinbase shows its fee on the preview screen before you confirm. Card payments cost more than a bank transfer.',
    suits:
      'A first purchase in US dollars by someone who already has, or does not mind opening, an exchange account.',
    skip: 'Anyone who does not want to hand over ID.',
    notes: {
      custody:
        'Coinbase holds the coins until you withdraw them to your own wallet.',
    },
  },
  {
    slug: 'kraken',
    name: 'Kraken',
    kind: 'exchange',
    kindLabel: 'Centralized exchange',
    sub: 'Exchange account, SPX/USD and SPX/EUR pairs',
    url: 'https://pro.kraken.com/app/trade/SPX-USD',
    cta: 'Go to Kraken',
    network: 'Held by the exchange until you withdraw',
    ratings: { noWallet: 2, noId: 0, card: 2, us: 2, custody: 1, noGas: 2 },
    misfit: {},
    need: [
      'A Kraken account',
      'Government ID for verification',
      'A bank account or card',
    ],
    steps: [
      'Create a Kraken account and complete identity verification.',
      'Deposit dollars or euros, or add a card.',
      'Open the SPX/USD or SPX/EUR market. Check the name reads SPX6900.',
      'Place a buy order and confirm.',
    ],
    costs:
      'A trading fee that Kraken shows before you confirm. The order-book view (Kraken Pro) charges less than the instant-buy screen.',
    suits:
      'One larger purchase in dollars or euros, where a low trading fee matters more than convenience.',
    skip: 'Anyone who does not want to hand over ID.',
    notes: {
      custody:
        'Kraken holds the coins until you withdraw them to your own wallet.',
    },
  },
  {
    slug: 'bybit',
    name: 'Bybit',
    kind: 'exchange',
    kindLabel: 'Centralized exchange',
    sub: 'Exchange account, SPX/USDT pair',
    url: 'https://www.bybit.com/trade/spot/SPX/USDT/',
    cta: 'Go to Bybit',
    network: 'Held by the exchange until you withdraw',
    ratings: { noWallet: 2, noId: 0, card: 1, us: 0, custody: 1, noGas: 2 },
    misfit: { us: 'Not open to US residents' },
    need: [
      'A Bybit account',
      'Government ID for verification',
      'USDT, or a card to buy some',
    ],
    steps: [
      'Create a Bybit account and complete identity verification.',
      'Deposit USDT, or buy USDT with a card.',
      'Open the SPX/USDT spot market. Check the name reads SPX6900.',
      'Place a buy order and confirm.',
    ],
    costs:
      'A spot trading fee that Bybit shows on the order screen, plus the cost of getting USDT if you start from a card.',
    suits: 'People outside the United States who already trade on Bybit.',
    skip: 'US residents. Bybit does not serve them.',
    notes: {
      card: 'A card buys USDT first. You then trade USDT for SPX6900.',
      custody:
        'Bybit holds the coins until you withdraw them to your own wallet.',
    },
  },
  {
    slug: 'kucoin',
    name: 'KuCoin',
    kind: 'exchange',
    kindLabel: 'Centralized exchange',
    sub: 'Exchange account, SPX/USDT pair',
    url: 'https://www.kucoin.com/trade/SPX-USDT/',
    cta: 'Go to KuCoin',
    network: 'Held by the exchange until you withdraw',
    ratings: { noWallet: 2, noId: 0, card: 1, us: 0, custody: 1, noGas: 2 },
    misfit: { us: 'Not open to US residents' },
    need: [
      'A KuCoin account',
      'Government ID for verification',
      'USDT, or a card to buy some',
    ],
    steps: [
      'Create a KuCoin account and complete identity verification.',
      'Deposit USDT, or buy USDT with a card.',
      'Open the SPX/USDT spot market. Check the name reads SPX6900.',
      'Place a buy order and confirm.',
    ],
    costs:
      'A spot trading fee that KuCoin shows on the order screen, plus the cost of getting USDT if you start from a card.',
    suits: 'People outside the United States who already trade on KuCoin.',
    skip: 'US residents. KuCoin does not serve them.',
    notes: {
      card: 'A card buys USDT first. You then trade USDT for SPX6900.',
      custody:
        'KuCoin holds the coins until you withdraw them to your own wallet.',
    },
  },
  {
    slug: 'aerodrome',
    name: 'Aerodrome',
    kind: 'onchain',
    kindLabel: 'Onchain exchange on Base',
    sub: 'Your own wallet, on Base',
    url: 'https://aerodrome.finance/swap?from=0x50da645f148798f68ef2d7db7c1cb22a6819bb2c&to=0x4200000000000000000000000000000000000006',
    cta: 'Go to Aerodrome',
    network: 'Base',
    ratings: { noWallet: 0, noId: 2, card: 0, us: 2, custody: 2, noGas: 1 },
    misfit: { noWallet: 'Needs your own wallet', card: 'Takes crypto only' },
    need: [
      'A wallet that works on Base, such as Rabby',
      'ETH or USDC on Base to swap',
      'A little ETH on Base for gas',
    ],
    steps: [
      'Fund your wallet on the Base network.',
      'Open Aerodrome and connect the wallet.',
      'Choose SPX6900 as the token to receive. Paste the Base contract address to be sure you have the right one.',
      'Review the quote, then confirm the swap in your wallet.',
    ],
    costs:
      'The pool fee inside the quoted price, plus gas on Base, which is usually a few cents.',
    suits:
      'People who already use a wallet on Base and want to swap for themselves.',
    skip: 'First-time buyers. A wallet and a seed phrase are yours to look after.',
    notes: {
      us: 'There is no sign-up. The website can block some regions.',
      noGas: 'You pay gas in ETH on Base, usually a few cents.',
    },
  },
  {
    slug: 'uniswap',
    name: 'Uniswap',
    kind: 'onchain',
    kindLabel: 'Onchain exchange on Ethereum',
    sub: 'Your own wallet, on Ethereum',
    url: 'https://app.uniswap.org/explore/tokens/ethereum/0xe0f63a424a4439cbe457d80e4f4b51ad25b2c56c',
    cta: 'Go to Uniswap',
    network: 'Ethereum',
    ratings: { noWallet: 0, noId: 2, card: 0, us: 2, custody: 2, noGas: 0 },
    misfit: { noWallet: 'Needs your own wallet', card: 'Takes crypto only' },
    need: [
      'A wallet that works on Ethereum, such as Rabby',
      'ETH or USDC on Ethereum to swap',
      'ETH for gas',
    ],
    steps: [
      'Fund your wallet on Ethereum.',
      'Open the SPX6900 page on Uniswap and connect the wallet.',
      'Check the contract address matches the Ethereum address on this site.',
      'Review the quote, then confirm the swap in your wallet.',
    ],
    costs:
      'The pool fee inside the quoted price, plus Ethereum gas, which can run to several dollars a swap.',
    suits:
      'Larger swaps by people who already hold funds on Ethereum, where the deepest onchain pools are.',
    skip: 'Small buys. Ethereum gas can cost more than the purchase.',
    notes: {
      us: 'There is no sign-up. The website can block some regions.',
      noGas: 'You pay Ethereum gas on every swap.',
    },
  },
  {
    slug: 'raydium',
    name: 'Raydium',
    kind: 'onchain',
    kindLabel: 'Onchain exchange on Solana',
    sub: 'Your own wallet, on Solana',
    url: 'https://raydium.io/swap/?outputCurrency=J3NKxxXZcnNiMjKw9hYb2K4LUxgwB6t1FtPtQVsv3KFr&referrer=6tvwZLkMWj9qZNu8YoquKNde8RJXk1fofgaAyJkWMC5f',
    cta: 'Go to Raydium',
    network: 'Solana',
    ratings: { noWallet: 0, noId: 2, card: 0, us: 2, custody: 2, noGas: 1 },
    misfit: { noWallet: 'Needs your own wallet', card: 'Takes crypto only' },
    need: [
      'A Solana wallet, such as Phantom',
      'SOL or USDC on Solana to swap',
      'A little SOL for fees',
    ],
    steps: [
      'Fund your wallet on Solana.',
      'Open Raydium and connect the wallet.',
      'Choose SPX6900 as the token to receive. Paste the Solana address to be sure you have the right one.',
      'Review the quote, then confirm the swap in your wallet.',
    ],
    costs:
      'The pool fee inside the quoted price, plus a Solana network fee, which is usually under a cent.',
    suits: 'People who already keep funds in a Solana wallet.',
    skip: 'First-time buyers. A wallet and a seed phrase are yours to look after.',
    notes: {
      us: 'There is no sign-up. The website can block some regions.',
      noGas: 'You pay a Solana network fee, usually under a cent.',
    },
  },
];

export const WALLETS = [
  { name: 'Rabby', url: 'https://rabby.io/', chains: 'Ethereum and Base' },
  {
    name: 'Phantom',
    url: 'https://phantom.com/',
    chains: 'Solana, Ethereum and Base',
  },
  {
    name: 'Infinex',
    url: 'https://app.infinex.xyz/?r=1ES7E678',
    chains: 'Ethereum, Base and Solana',
  },
] as const;

export function getPlace(slug: string) {
  return PLACES.find((p) => p.slug === slug);
}

export const LEVEL_WORD = ['No', 'Partly', 'Yes'] as const;
