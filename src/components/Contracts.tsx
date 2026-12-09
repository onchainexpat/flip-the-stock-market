import { CONTRACTS } from '../lib/site';
import { CopyAddress } from './CopyAddress';

export function Contracts() {
  return (
    <ul className="contracts">
      {CONTRACTS.map((c) => (
        <li key={c.chain}>
          <h3>{c.chain}</h3>
          <code>{c.address}</code>
          <p>
            {c.note}{' '}
            <a
              href={c.explorer}
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              View on {c.explorerName}
            </a>
          </p>
          <CopyAddress address={c.address} chain={c.chain} />
        </li>
      ))}
    </ul>
  );
}
