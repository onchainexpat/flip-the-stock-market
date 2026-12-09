# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: someone who has heard of SPX6900 and wants to buy some.** They arrive from a
search such as "where to buy SPX6900" or "how to buy SPX6900". Many have never used a
crypto wallet. Their questions, in order: where can I buy it, which place suits me, what
does it cost, and how do I avoid a fake token.

**Second: people who already hold SPX6900.** They come for the SPX6900 against S&P 500
comparison and the "what if it flips" calculator, and to share the site.

## Product Purpose

flipthestockmarket.com is a fan site for SPX6900 (S&P 6900), a memecoin whose running joke
is flipping the S&P 500. The site answers "where and how do I buy SPX6900" and sends
buyers to dcaspx.com first.

Success: the site ranks in Google for searches about buying SPX6900, and visitors click
through to dcaspx.com. Each link to dcaspx carries a utm tag so dcaspx's analytics can
count them.

## Positioning

- Community-made. SPX6900 has no team, and that is part of the point of the coin. The site
  is not an official site because there is no official anything.
- dcaspx.com is built by the same person as this site, and the site says so.
- The site compares every place to buy, honestly, with dcaspx featured first. It says when
  another place is the better choice (a large one-off buy is cheaper on a low-fee exchange).
- The one thing only this site has: the live SPX6900 against S&P 500 comparison and the
  calculator that shows what a holding would be worth at the S&P 500's market cap.

## Operating Context

- Next.js 14 app on Vercel, deployed by pushing `main`. The GitHub repo is public.
- Live data: SPX6900 price, 24 hour change and market cap from CoinGecko (`/api/coingecko`,
  cached in Upstash Redis); S&P 500 level (`/api/sp500`); S&P 500 market cap from a scraper
  (`/api/parsehub`, slickchart project).
- Buying happens elsewhere. This site holds no wallet connection and takes no money.

## Capabilities and Constraints

Places to buy that the site lists (links as on the old site):

- dcaspx.com: email sign-in, no seed phrase, gas covered, buys with USDC on Base, 0.5% fee
  per swap, debit card funding through Coinbase. Buys are tapped by hand, with reminders.
  Facts must match `dcaspx/src/lib/seo/buyFaq.ts`.
- Centralized exchanges: Coinbase, Kraken, Bybit, KuCoin. Bybit and KuCoin are not open to
  US residents.
- Onchain exchanges: Uniswap (Ethereum), Aerodrome (Base), Raydium (Solana).
- Wallets: Infinex, Rabby, Phantom.

Contract addresses: Ethereum `0xE0f63A424a4439cBE457D80E4f4b51aD25b2c56C`, Base
`0x50dA645f148798F68EF2d7dB7C1CB22A6819bb2C`, Solana
`J3NKxxXZcnNiMjKw9hYb2K4LUxgwB6t1FtPtQVsv3KFr`.

Kept from the old site: the SPX6900 against S&P 500 comparison and the calculator.
Removed in the December 2026 rebuild: holders chart, community wall and merch link,
sentiment panels, Share to X image, and all wallet-connect code.

Must not appear: price predictions, promises of returns, "official" claims, invented member
or holder counts, exchange fees quoted as exact numbers unless checked on the day.

## Brand Commitments

- Names: "SPX6900", "S&P 6900", "flip the stock market".
- Assets: `public/spx6900.png` (the coin), `public/spx500-logo-circle.png`.
- Voice: plain and a little dry. The joke is the premise, not the tone of the instructions.
- Every page carries a short "not financial advice" line.

## Evidence on Hand

- Live figures from the data routes above.
- No testimonials, member counts or press. Do not invent any.

## Product Principles

1. Answer the search first: where to buy, then which place fits, then how.
2. Be the honest comparison. Say who each place suits, including when it is not dcaspx.
3. Server-render everything a search engine should read.
4. Safety is content: contract addresses and the fake-token warning are on every buying page.
