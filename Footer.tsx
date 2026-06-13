export function Footer() {
  return (
    <footer className="bg-[#111113] border-t border-[#D4AF37]/20 py-3 px-8 text-xs text-[#666] flex items-center justify-between">
      <div>© 2026 SCALPER • All Rights Reserved</div>
      <div className="flex items-center gap-6">
        <span>Market Status: <span id="market-status" className="text-emerald-400">OPEN</span></span>
        <span>Data: TradingView • CME Futures</span>
        <span>Version 1.2.4</span>
      </div>
    </footer>
  );
}
