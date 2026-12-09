// Live figures for the SPX6900 against S&P 500 comparison. Every part can
// fail on its own and comes back null, so a page still renders without it.

export type Market = {
  spxPrice: number | null;
  spxChange: number | null;
  spxCap: number | null;
  snpLevel: number | null;
  snpChange: number | null;
  snpCap: number | null;
  multiple: number | null;
  priceAtFlip: number | null;
  doublings: number | null;
};

async function spx() {
  try {
    const headers: HeadersInit = {};
    if (process.env.COINGECKO_API) {
      headers['x-cg-demo-api-key'] = process.env.COINGECKO_API;
    }
    const r = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=spx6900&vs_currencies=usd&include_market_cap=true&include_24hr_change=true',
      { headers, next: { revalidate: 600 } },
    );
    if (!r.ok) {
      return null;
    }
    const d = (await r.json())?.spx6900;
    if (typeof d?.usd !== 'number') {
      return null;
    }
    return {
      price: d.usd as number,
      change:
        typeof d.usd_24h_change === 'number'
          ? (d.usd_24h_change as number)
          : null,
      cap:
        typeof d.usd_market_cap === 'number'
          ? (d.usd_market_cap as number)
          : null,
    };
  } catch {
    return null;
  }
}

async function snp() {
  try {
    const r = await fetch(
      'https://query2.finance.yahoo.com/v8/finance/chart/%5EGSPC',
      {
        headers: { 'User-Agent': 'Mozilla/5.0' },
        next: { revalidate: 3600 },
      },
    );
    if (!r.ok) {
      return null;
    }
    const meta = (await r.json())?.chart?.result?.[0]?.meta;
    const price = meta?.regularMarketPrice;
    const prev = meta?.chartPreviousClose;
    if (typeof price !== 'number') {
      return null;
    }
    return {
      level: price as number,
      change:
        typeof prev === 'number' && prev > 0
          ? ((price - prev) / prev) * 100
          : null,
    };
  } catch {
    return null;
  }
}

// The S&P 500's total market cap is not published as a free feed, so it is
// estimated from the index level. The index is market cap divided by a divisor
// that moves slowly, so cap and level keep close to a fixed ratio. Anchor:
// $53.033 trillion at a close of 6,296.79 on 18 July 2025.
const SNP_CAP_PER_POINT = 53.033e12 / 6296.79;

export async function getMarket(): Promise<Market> {
  const [a, b] = await Promise.all([spx(), snp()]);
  const spxCap = a?.cap ?? null;
  const cap = b ? b.level * SNP_CAP_PER_POINT : null;
  const multiple = spxCap && cap && spxCap > 0 ? cap / spxCap : null;
  return {
    spxPrice: a?.price ?? null,
    spxChange: a?.change ?? null,
    spxCap,
    snpLevel: b?.level ?? null,
    snpChange: b?.change ?? null,
    snpCap: cap,
    multiple,
    priceAtFlip: multiple && a?.price ? multiple * a.price : null,
    doublings: multiple && multiple > 1 ? Math.ceil(Math.log2(multiple)) : null,
  };
}

export function usd(v: number | null, digits = 2) {
  if (v === null) {
    return 'unavailable';
  }
  return `$${v.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
}

export function cap(v: number | null) {
  if (v === null) {
    return 'unavailable';
  }
  if (v >= 1e12) {
    return `$${(v / 1e12).toFixed(2)} trillion`;
  }
  if (v >= 1e9) {
    return `$${(v / 1e9).toFixed(2)} billion`;
  }
  if (v >= 1e6) {
    return `$${(v / 1e6).toFixed(1)} million`;
  }
  return usd(v, 0);
}

export function pct(v: number | null) {
  if (v === null) {
    return '';
  }
  return `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
}

export function times(v: number | null) {
  if (v === null) {
    return 'unavailable';
  }
  const r = v >= 10000 ? Math.round(v / 1000) * 1000 : Math.round(v);
  return `${r.toLocaleString('en-US')} times`;
}

// A figure derived from the estimated S&P 500 market cap, at the precision
// the estimate supports (three significant figures).
export function approx(v: number) {
  if (v >= 1e12) return `about $${(v / 1e12).toPrecision(3)} trillion`;
  if (v >= 1e9) return `about $${(v / 1e9).toPrecision(3)} billion`;
  if (v >= 1e6) return `about $${(v / 1e6).toPrecision(3)} million`;
  const r = Number(v.toPrecision(3));
  return `about $${r.toLocaleString('en-US', { maximumFractionDigits: r < 100 ? 2 : 0 })}`;
}
