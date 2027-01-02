// frontend/src/Library/StatsCard.jsx
import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export const StatsCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendLabel = 'vs last month',
  badge
}) => {
  const isPositive = trend > 0;
  const isNegative = trend < 0;

  return (
    <div className="bg-white rounded-2xl border border-[#E7EAE4] p-5 fasalio-card-hover flex flex-col justify-between">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-xs font-medium text-[#747D75] block">{title}</span>
          <p className="text-2xl font-bold text-[#202820] mt-1 font-heading">{value}</p>
        </div>

        {Icon && (
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#EAF3E9] text-[#174D36] shrink-0">
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-[#E7EAE4] flex items-center justify-between text-xs">
        {subtitle && <span className="text-[#747D75] truncate">{subtitle}</span>}

        {trend !== undefined && (
          <div className="flex items-center gap-1 font-semibold ml-auto">
            {isPositive ? (
              <span className="text-[#278451] flex items-center">
                <ArrowUpRight className="w-3.5 h-3.5" />+{trend}%
              </span>
            ) : isNegative ? (
              <span className="text-[#DC4545] flex items-center">
                <ArrowDownRight className="w-3.5 h-3.5" />
                {trend}%
              </span>
            ) : (
              <span className="text-[#747D75] flex items-center">
                <Minus className="w-3.5 h-3.5" />0%
              </span>
            )}
            <span className="text-[#747D75] font-normal hidden sm:inline">{trendLabel}</span>
          </div>
        )}

        {badge && (
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EAF3E9] text-[#174D36]">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
};

export const StatCard = StatsCard;
export default StatsCard;
