import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Disc } from '../../../components/Disc';
import { JsonLd } from '../../../components/JsonLd';
import { CRITERIA, PLACES, getPlace } from '../../../lib/places';
import { CONTRACTS, FACTS_CHECKED, breadcrumbJsonLd } from '../../../lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return PLACES.map((p) => ({ slug: p.slug }));
}

const on = (name: string) =>
  name === 'dcaspx.com' ? 'with dcaspx.com' : `on ${name}`;

export function generateMetadata({
  params,
}: { params: { slug: string } }): Metadata {
  const p = getPlace(params.slug);
  if (!p) {
    return {};
  }
  const title = `How to Buy SPX6900 ${on(p.name)}`;
  const description = `What you need to buy SPX6900 ${on(p.name)}, the steps, what it costs, and who should use another place instead.`;
  return {
    title,
    description,
    alternates: { canonical: `/where-to-buy/${p.slug}` },
    openGraph: {
      title,
      description,
      url: `/where-to-buy/${p.slug}`,
      type: 'article',
    },
  };
}

export default function PlacePage({ params }: { params: { slug: string } }) {
  const p = getPlace(params.slug);
  if (!p) {
    notFound();
  }
  const contract = CONTRACTS.find((c) => c.chain === p.network);
  const others = PLACES.filter((x) => x.slug !== p.slug);

  return (
    <article className="page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Where to buy SPX6900', path: '/' },
          { name: p.name, path: `/where-to-buy/${p.slug}` },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: `How to buy SPX6900 ${on(p.name)}`,
          step: p.steps.map((s, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            text: s,
          })),
        }}
      />
      <header className="page-head">
        <nav aria-label="Breadcrumb" className="crumb">
          <Link href="/">Where to buy SPX6900</Link>
        </nav>
        <h1>How to buy SPX6900 {on(p.name)}</h1>
        <p className="deck">
          {p.kindLabel}. {p.suits}
        </p>
        <a
          className="btn btn-solid btn-big"
          href={p.url}
          target="_blank"
          rel={
            p.slug === 'dcaspx' ? 'noopener' : 'noopener noreferrer nofollow'
          }
        >
          {p.cta}
        </a>
      </header>

      <div className="prose-grid">
        <div className="prose">
          <h2>What you need</h2>
          <ul>
            {p.need.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>

          <h2>The steps</h2>
          <ol className="steps">
            {p.steps.map((s) => (
              <li key={s}>
                <p>{s}</p>
              </li>
            ))}
          </ol>

          <h2>What it costs</h2>
          <p>{p.costs}</p>

          <h2>Who it suits</h2>
          <p>{p.suits}</p>

          <h2>Who should skip it</h2>
          <p>{p.skip}</p>

          {contract && (
            <>
              <h2>The address to check</h2>
              <p>
                {p.name} trades SPX6900 on {contract.chain}. The contract
                address there is <code>{contract.address}</code>. If a token
                with the same name shows a different address, it is not SPX6900.
              </p>
            </>
          )}
          <p className="checked">Facts checked {FACTS_CHECKED.label}.</p>
        </div>

        <aside className="ratings" aria-labelledby="ratings-h">
          <h2 id="ratings-h">{p.name} on the chart</h2>
          <ul>
            {CRITERIA.map((c) => (
              <li key={c.key}>
                <Disc level={p.ratings[c.key]} label={c.head} />
                <div>
                  <strong>{c.head}</strong>
                  {p.notes[c.key] && <span>{p.notes[c.key]}</span>}
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <nav className="others" aria-labelledby="others-h">
        <h2 id="others-h">The other places</h2>
        <ul>
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/where-to-buy/${o.slug}`}>{o.name}</Link>
              <span>{o.sub}</span>
            </li>
          ))}
        </ul>
        <Link className="btn" href="/#chart">
          Back to the full chart
        </Link>
      </nav>
    </article>
  );
}
