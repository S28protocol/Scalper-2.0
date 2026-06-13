'use client';

import { AlertTriangle, Clock, Target } from 'lucide-react';

interface Signal {
  direction: string;
  score: number;
  grade: string;
  entry: string;
  stop: string;
  target1: string;
  target2: string;
  rr: string;
  duration: string;
  confluence?: number;
}

export function SignalCard({ signal, isLoading }: { signal: Signal | null; isLoading: boolean }) {
  if (isLoading) {
    return (
      <div className="signal-card rounded-2xl p-10 min-h-[520px] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-[#D4AF37] border-t-transparent rounded-full mx-auto mb-6"></div>
          <div className="text-[#D4AF37]">S28 PROTOCOL ANALYZING...</div>
        </div>
      </div>
    );
  }

  if (!signal) return null;

  const isWait = signal.direction === 'WAIT';
  const color = isWait ? 'text-zinc-400' : signal.direction === 'LONG' ? 'text-emerald-400' : 'text-red-400';

  return (
    <div className="signal-card rounded-2xl p-10 relative overflow-hidden min-h-[520px]">
      <div className="absolute top-8 right-8">
        <div className={`text-xs tracking-[3px] font-mono px-4 py-1 rounded-full border ${isWait ? 'border-zinc-500 text-zinc-400' : signal.direction === 'LONG' ? 'border-emerald-500/50 text-emerald-400' : 'border-red-500/50 text-red-400'}`}>
          {signal.direction}
        </div>
      </div>

      <div className="mb-8">
        <div className="uppercase tracking-[4px] text-xs text-[#666] mb-1">S28 DECISION</div>
        <div className={`text-[120px] font-bold leading-none tracking-[-6px] ${color}`}>
          {signal.direction}
        </div>
      </div>

      <div className="flex gap-8 mb-12">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#666]">SCORE</div>
          <div className="text-6xl font-mono tabular-nums">{signal.score}</div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-[#666]">GRADE</div>
          <div className="text-6xl font-bold text-[#D4AF37]">{signal.grade}</div>
        </div>
      </div>

      {!isWait && (
        <div className="grid grid-cols-2 gap-x-12 gap-y-8 text-sm">
          <div>
            <div className="text-[#666] mb-1">ENTRY</div>
            <div className="font-mono text-lg">{signal.entry}</div>
          </div>
          <div>
            <div className="text-[#666] mb-1">STOP LOSS</div>
            <div className="font-mono text-lg text-red-400">{signal.stop}</div>
          </div>
          <div>
            <div className="text-[#666] mb-1">TARGET 1</div>
            <div className="font-mono text-lg text-emerald-400">{signal.target1}</div>
          </div>
          <div>
            <div className="text-[#666] mb-1">TARGET 2</div>
            <div className="font-mono text-lg text-emerald-400">{signal.target2}</div>
          </div>
          <div>
            <div className="text-[#666] mb-1">RISK:REWARD</div>
            <div className="font-mono text-xl text-[#D4AF37]">{signal.rr}</div>
          </div>
          <div>
            <div className="text-[#666] mb-1 flex items-center gap-1">
              <Clock size={14} /> EXPECTED DURATION
            </div>
            <div className="font-mono text-lg">{signal.duration}</div>
          </div>
        </div>
      )}

      {isWait && (
        <div className="text-center py-12 text-zinc-500">
          <AlertTriangle className="mx-auto mb-4" size={48} />
          <div className="text-xl">No High-Quality Setup Detected</div>
          <div className="text-sm mt-2">S28 is monitoring for confluence across 6 engines</div>
        </div>
      )}

      <div className="absolute bottom-8 right-8 text-xs font-mono text-[#666]">
        CONFLUENCE {signal.confluence}/6
      </div>
    </div>
  );
}
