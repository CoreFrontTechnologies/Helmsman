import React from 'react';

export type EvidenceGrade = 'High' | 'Medium' | 'Low' | 'Missing';

interface EvidenceBadgeProps {
  grade: EvidenceGrade;
  dark?: boolean;
}

export const EvidenceBadge: React.FC<EvidenceBadgeProps> = ({ grade, dark = false }) => {
  const styles: Record<EvidenceGrade, string> = dark
    ? {
        High: 'bg-teal/30 text-[#A7D3D6] border-teal/50',
        Medium: 'bg-brass/20 text-[#E5C992] border-brass/40',
        Low: 'bg-signal/20 text-[#F1AA89] border-signal/40',
        Missing: 'bg-white/5 text-slate border-white/15 border-dashed',
      }
    : {
        High: 'bg-teal/10 text-teal border-teal/30',
        Medium: 'bg-brass/15 text-[#7D6231] border-brass/40',
        Low: 'bg-signal/12 text-[#9F4920] border-signal/35',
        Missing: 'bg-ivory text-slate border-border border-dashed',
      };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-mono font-medium uppercase tracking-wider rounded border ${styles[grade]}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          grade === 'High'
            ? 'bg-teal'
            : grade === 'Medium'
            ? 'bg-brass'
            : grade === 'Low'
            ? 'bg-signal'
            : 'bg-slate/60'
        }`}
      />
      {grade}
    </span>
  );
};
