'use client';
import { cn } from '@/lib/utils';

export default function LuxuryDivider({ className, label }) {
  return (
    <div className={cn('flex items-center gap-6 my-12', className)}>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-latte/30 to-transparent" />
      {label && <span className="eyebrow text-latte/70">{label}</span>}
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-latte/30 to-transparent" />
    </div>
  );
}
