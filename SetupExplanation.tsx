'use client';

interface Signal {
  reasons?: string[];
  confluence?: number;
}

export function SetupExplanation({ signal }: { signal: Signal | null }) {
  if (!signal || !signal.reasons) {
    return (
      <div className="bg-[#111113] border border-[#D4AF37]/30 rounded-xl p-8">
        <h3 className="text-lg font-medium mb-6 text-[#D4AF37]">WHY THIS IS A SETUP</h3>
        <div className="text-zinc-500">Awaiting high-confluence signal...</div>
      </div>
    );
  }

  return (
    <div className="bg-[#111113] border border-[#D4AF37]/30 rounded-xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-medium text-[#D4AF37]">WHY THIS IS A SETUP</h3>
        <div className="text-xs px-3 py-1 bg-[#2A2A2E] rounded-full font-mono">{signal.confluence}/6 CONFLUENCE</div>
      </div>

      <div className="space-y-4">
        {signal.reasons.map((reason, index) => (
          <div key={index} className="flex items-start gap-3 text-sm">
            <div className="text-emerald-400 mt-0.5">✓</div>
            <div>{reason}</div>
          </div>
        ))}
      </div>

      <div className="mt-10 pt-6 border-t border-[#D4AF37]/20 text-xs text-[#888]">
        All factors aligned with S28 Protocol rules. Expected 4-7 minute hold.
      </div>
    </div>
  );
}
