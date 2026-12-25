'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Icon } from './Icons';
import './sunset.css';

export default function Sunset() {
  const t = useTranslations('hero');
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      el.classList.toggle('offscreen', !entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={'sunset' + (paused ? ' paused' : '')}>
      {/* Coordinates use the original pixel artwork's viewBox at all breakpoints. */}
      <svg aria-hidden="true" focusable="false" className="art" viewBox="0 0 2172 724">
        <defs>
          <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#6264b3" />
            <stop offset=".55" stopColor="#7966ae" />
            <stop offset="1" stopColor="#9868a6" />
          </linearGradient>
          <clipPath id="aircraft">
            <path d="M701 168h8l23 13 81-21h10l3 3 5 1 1 5-10 7-4 3-1-3-21 6v5l-9 4h-7l-2 2h-8v-4l-28 7h-28l-12-3v-5l13 2z" />
          </clipPath>
          <clipPath id="window-pane">
            <path d="M580 100 1197 120V270H580Z M1239 118 1910 60V184H1895V96H1820V184H1790V170H1705V184H1455V148H1394V184H1239Z" />
          </clipPath>
        </defs>
        <image id="desk" href="/work/curitiba.webp" width="2172" height="724" />
        <g className="flight" clipPath="url(#window-pane)">
          <rect x="695" y="155" width="143" height="48" rx="6" fill="url(#sky)" />
          <g className="plane">
            <use href="#desk" clipPath="url(#aircraft)" />
            <circle className="beacon" cx="703" cy="169" r="3" fill="#ff9c77" />
          </g>
        </g>
        <g className="windows" fill="#ffdc91">
          <path d="M892 274h5v5h-5z M918 301h4v6h-4z M1411 155h7v5h-7z M1436 178h5v4h-5z M1712 184h4v5h-4z M1828 154h7v5h-7z M2026 167h5v5h-5z M2080 152h4v4h-4z" />
          <path d="M846 348h5v6h-5z M904 282h4v5h-4z M1401 182h7v5h-7z M1444 169h5v5h-5z M1737 175h5v4h-5z M1844 147h8v5h-8z M1873 120h6v6h-6z M2000 172h5v4h-5z M2069 160h4v5h-4z" />
        </g>
        <rect className="caret" x="1232" y="439" width="10" height="2.5" fill="#c9c2ff" />
        <path
          className="trace"
          fill="none"
          stroke="#baffee"
          strokeWidth="4"
          pathLength="100"
          d="M1528 414 1540 406 1548 408 1561 397 1578 401 1597 384 1615 394 1636 375 1654 382 1680 354"
        />
        <g fill="#97acff" className="bars">
          {[12, 23, 14, 31, 16, 22, 13].map((h, i) => (
            <rect
              key={i}
              x={1534 + i * 20.8}
              y={295 - [15, 20, 29, 37, 28, 48, 33][i] - h}
              width="10"
              height={h}
              style={{ animationDelay: -i * 0.53 + 's' }}
            />
          ))}
        </g>
        <path className="keys" d="M1281 556H1640" stroke="#ffc278" strokeWidth="4" />
      </svg>
      <button
        type="button"
        className="motion"
        onClick={() => setPaused(!paused)}
        aria-label={t(paused ? 'play' : 'pause')}
        title={t(paused ? 'play' : 'pause')}
      >
        <Icon name={paused ? 'play' : 'pause'} size={15} />
      </button>
    </div>
  );
}
