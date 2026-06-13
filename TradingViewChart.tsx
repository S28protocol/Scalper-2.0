'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    TradingView?: any;
  }
}

export function TradingViewChart({ symbol = 'ES1!' }: { symbol?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/tv.js';
    script.async = true;
    script.onload = () => {
      if (window.TradingView && containerRef.current) {
        new window.TradingView.widget({
          container: containerRef.current,
          locale: 'en',
          symbol: symbol,
          interval: '1',
          timezone: 'Etc/UTC',
          theme: 'dark',
          style: '1',
          toolbar_bg: '#111113',
          enable_publishing: false,
          hide_top_toolbar: false,
          hide_legend: false,
          save_image: false,
          studies: ['MASimple@tv-basicstudies'],
          overrides: {
            'mainSeriesProperties.candleStyle.upColor': '#22C55E',
            'mainSeriesProperties.candleStyle.downColor': '#EF4444',
            'paneProperties.background': '#111113',
            'paneProperties.gridProperties.color': '#2A2A2E',
          },
          width: '100%',
          height: '100%',
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup if needed
    };
  }, [symbol]);

  return (
    <div className="w-full h-full">
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}
