'use client';

import Link from 'next/link';
import { useLayoutEffect, useRef, useState } from 'react';
import { CRITERIA, FITS, type FitKey, PLACES, type Place } from '../lib/places';
import { Disc } from './Disc';

function whyNot(p: Place, on: readonly FitKey[]) {
  return on.map((k) => p.misfit[k]).filter(Boolean) as string[];
}

export function FitBox({
  on,
  toggle,
}: {
  on: readonly FitKey[];
  toggle: (k: FitKey) => void;
}) {
  return (
    <fieldset className="fit">
      <legend>What fits you</legend>
      {FITS.map((f) => (
        <label key={f.key}>
          <input
            type="checkbox"
            checked={on.includes(f.key)}
            onChange={() => toggle(f.key)}
          />
          <span>{f.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

export function Cover({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState<FitKey[]>([]);

  const body = useRef<HTMLTableElement>(null);
  const tops = useRef(new Map<string, number>());

  const toggle = (k: FitKey) =>
    setOn((cur) =>
      cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k],
    );

  // Rows slide from where they were to where the new order puts them.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs when the ticked boxes change
  useLayoutEffect(() => {
    const rows =
      body.current?.querySelectorAll<HTMLElement>('tr[data-slug]') ?? [];
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const next = new Map<string, number>();
    for (const r of rows) {
      const slug = r.dataset.slug as string;
      const top = r.getBoundingClientRect().top + window.scrollY;
      next.set(slug, top);
      const was = tops.current.get(slug);
      if (!still && was !== undefined && Math.abs(was - top) > 1) {
        r.animate(
          [
            { transform: `translateY(${was - top}px)` },
            { transform: 'translateY(0)' },
          ],
          { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
        );
      }
    }
    tops.current = next;
  }, [on]);

  const fits = PLACES.filter((p) => whyNot(p, on).length === 0);
  const rest = PLACES.filter((p) => whyNot(p, on).length > 0);
  const lead = fits[0];

  const row = (p: Place, out: boolean) => {
    const reasons = whyNot(p, on);
    const isLead = !out && p === lead;
    return (
      <tr
        key={p.slug}
        data-slug={p.slug}
        className={`${isLead ? 'lead' : ''}${out ? ' out' : ''}`}
      >
        <th scope="row">
          {isLead && (
            <span className="flag">
              {p.slug === 'dcaspx'
                ? 'Our pick for small, regular buys'
                : 'First that fits what you ticked'}
            </span>
          )}
          <Link href={`/where-to-buy/${p.slug}`} className="place-name">
            {p.name}
          </Link>
          <span className="place-sub">{out ? reasons.join('. ') : p.sub}</span>
        </th>
        {CRITERIA.map((c) => (
          <td key={c.key} data-label={c.head} title={p.notes[c.key]}>
            <Disc level={p.ratings[c.key]} />
          </td>
        ))}
        <td className="go-cell">
          <a
            className={`btn${isLead ? ' btn-solid' : ''}`}
            href={p.url}
            target="_blank"
            rel={
              p.slug === 'dcaspx' ? 'noopener' : 'noopener noreferrer nofollow'
            }
          >
            {p.cta}
          </a>
        </td>
      </tr>
    );
  };

  return (
    <>
      <div className="cover">
        <div className="cover-copy">{children}</div>
        <FitBox on={on} toggle={toggle} />
      </div>
      <div className="chart-wrap" id="chart">
        <table className="chart" ref={body}>
          <caption className="sr-only">
            Places to buy SPX6900 and what each one asks of you
          </caption>
          <thead>
            <tr>
              <th scope="col">Place</th>
              {CRITERIA.map((c) => (
                <th scope="col" key={c.key} title={c.long}>
                  {c.head}
                </th>
              ))}
              <td />
            </tr>
          </thead>
          <tbody>
            {fits.map((p) => row(p, false))}
            {fits.length === 0 && (
              <tr className="none">
                <td colSpan={CRITERIA.length + 2}>
                  Nothing fits every box you ticked. Untick one to see the
                  closest places.
                </td>
              </tr>
            )}
          </tbody>
          {rest.length > 0 && (
            <tbody className="rest">
              <tr className="rest-head">
                <th scope="colgroup" colSpan={CRITERIA.length + 2}>
                  Does not fit what you ticked
                </th>
              </tr>
              {rest.map((p) => row(p, true))}
            </tbody>
          )}
        </table>
        <p className="sr-only" aria-live="polite">
          {on.length === 0
            ? ''
            : `${fits.length} of ${PLACES.length} places fit. ${lead ? `${lead.name} is first.` : ''}`}
        </p>
      </div>
    </>
  );
}
