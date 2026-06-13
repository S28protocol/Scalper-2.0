'use client';

export default function StatisticsPage() {
  return (
    <div>
      <h1 className="text-4xl font-semibold tracking-tight mb-8">Performance Analytics</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Win Rate', value: '74%', sub: 'A+ Setups' },
          { label: 'Avg RR', value: '1:3.4', sub: 'Last 60 days' },
          { label: 'Profit Factor', value: '2.81', sub: 'All Time' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#111113] border border-[#D4AF37]/30 rounded-xl p-8">
            <div className="text-sm text-[#888] mb-2">{stat.label}</div>
            <div className="text-5xl font-mono text-[#D4AF37]">{stat.value}</div>
            <div className="text-xs text-emerald-400 mt-3">{stat.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
