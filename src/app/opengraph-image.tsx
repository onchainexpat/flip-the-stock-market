import { ImageResponse } from 'next/og';

export const alt = 'Where to buy SPX6900: a buyer’s guide';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: '#ffd60a',
        color: '#111111',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          background: '#111111',
          color: '#ffffff',
          padding: '18px 56px',
          fontSize: 28,
          fontWeight: 900,
          letterSpacing: 1,
        }}
      >
        FLIP THE{' '}
        <span style={{ color: '#ffd60a', marginLeft: 10 }}>STOCK MARKET</span>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          padding: '40px 56px',
          flex: 1,
        }}
      >
        <div
          style={{
            fontSize: 150,
            fontWeight: 900,
            lineHeight: 0.9,
            letterSpacing: -6,
          }}
        >
          Where to buy SPX6900
        </div>
        <div style={{ fontSize: 38, marginTop: 28, maxWidth: 900 }}>
          Eight places compared, and what each one asks of you.
        </div>
      </div>
      <div style={{ display: 'flex', height: 14, background: '#111111' }} />
    </div>,
    size,
  );
}
