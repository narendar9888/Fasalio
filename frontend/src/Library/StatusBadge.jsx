// frontend/src/Library/StatusBadge.jsx
import React from 'react';
import { CheckCircle2, Clock, Truck, ShieldCheck, XCircle, Star } from 'lucide-react';

export const StatusBadge = ({ status, size = 'sm' }) => {
  if (!status) return null;

  const normalized = String(status).toLowerCase();
  let colorClass = 'bg-[#F8F7F0] text-[#747D75] border-[#E7EAE4]';
  let Icon = null;

  if (
    normalized.includes('active') ||
    normalized.includes('verified') ||
    normalized.includes('accepted') ||
    normalized.includes('delivered') ||
    normalized.includes('completed') ||
    normalized.includes('disbursed') ||
    normalized.includes('approved') ||
    normalized.includes('resolved')
  ) {
    colorClass = 'bg-[#EAF3E9] text-[#278451] border-[#65A765]/30';
    Icon = CheckCircle2;
  } else if (
    normalized.includes('pending') ||
    normalized.includes('packing') ||
    normalized.includes('processing') ||
    normalized.includes('review') ||
    normalized.includes('negotiation') ||
    normalized.includes('counter')
  ) {
    colorClass = 'bg-[#E9B949]/20 text-[#202820] border-[#E9B949]/50';
    Icon = Clock;
  } else if (
    normalized.includes('transit') ||
    normalized.includes('shipped') ||
    normalized.includes('picked') ||
    normalized.includes('confirmed')
  ) {
    colorClass = 'bg-[#EAF3E9] text-[#174D36] border-[#174D36]/25';
    Icon = Truck;
  } else if (normalized.includes('escrow') || normalized.includes('secured')) {
    colorClass = 'bg-[#174D36] text-white border-[#174D36]';
    Icon = ShieldCheck;
  } else if (
    normalized.includes('rejected') ||
    normalized.includes('sold out') ||
    normalized.includes('cancel') ||
    normalized.includes('suspended')
  ) {
    colorClass = 'bg-[#DC4545]/10 text-[#DC4545] border-[#DC4545]/30';
    Icon = XCircle;
  } else if (normalized.includes('recommended')) {
    colorClass = 'bg-[#E9B949] text-[#202820] border-[#E9B949]';
    Icon = Star;
  }

  const sizeClass =
    size === 'xs'
      ? 'text-[10px] px-2 py-0.5'
      : size === 'md'
      ? 'text-xs px-3 py-1'
      : 'text-[11px] px-2.5 py-0.5';

  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold rounded-full border ${colorClass} ${sizeClass}`}
    >
      {Icon && <Icon className={size === 'xs' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />}
      <span>{status}</span>
    </span>
  );
};

export default StatusBadge;
