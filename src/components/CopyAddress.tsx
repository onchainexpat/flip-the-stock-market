'use client';

import { useState } from 'react';

export function CopyAddress({
  address,
  chain,
}: { address: string; chain: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setState('done');
    } catch {
      setState('failed');
    }
    setTimeout(() => setState('idle'), 2400);
  };

  return (
    <button
      type="button"
      className="btn btn-small"
      onClick={copy}
      aria-live="polite"
    >
      {state === 'done'
        ? 'Copied'
        : state === 'failed'
          ? 'Select and copy by hand'
          : `Copy ${chain} address`}
    </button>
  );
}
