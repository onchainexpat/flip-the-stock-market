import Link from 'next/link';

export default function NotFound() {
  return (
    <article className="page">
      <header className="page-head">
        <h1>That page is not in this issue</h1>
        <p className="deck">
          The address may have changed when the site was rebuilt.
        </p>
        <Link className="btn btn-solid btn-big" href="/">
          See where to buy SPX6900
        </Link>
      </header>
    </article>
  );
}
