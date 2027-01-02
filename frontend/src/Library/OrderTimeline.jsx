// frontend/src/Library/OrderTimeline.jsx
import React from 'react';
import { Check, Package, Truck, CheckCircle2, Clock } from 'lucide-react';

const ORDER_STEPS = [
  { key: 'Order Placed', label: 'Order Placed', icon: Clock },
  { key: 'Confirmed', label: 'Confirmed', icon: Check },
  { key: 'Processing', label: 'Processing', icon: Package },
  { key: 'Shipped', label: 'Shipped', icon: Truck },
  { key: 'Delivered', label: 'Delivered', icon: CheckCircle2 }
];

function mapOrderStatusToStepIndex(status = '') {
  const s = String(status).toLowerCase();
  if (s.includes('delivered') || s.includes('completed') || s.includes('disbursed')) return 4;
  if (s.includes('shipped') || s.includes('transit') || s.includes('picked')) return 3;
  if (s.includes('processing') || s.includes('prepar') || s.includes('packed')) return 2;
  if (s.includes('confirm') || s.includes('locked')) return 1;
  return 0;
}

export const OrderTimeline = ({ currentStatus }) => {
  const activeIdx = mapOrderStatusToStepIndex(currentStatus);

  return (
    <div className="w-full py-2">
      <div className="grid grid-cols-5 gap-2 relative">
        {ORDER_STEPS.map((step, idx) => {
          const completed = idx <= activeIdx;
          const isCurrent = idx === activeIdx;
          const Icon = step.icon;

          return (
            <div key={step.key} className="flex flex-col items-center text-center relative">
              {idx < ORDER_STEPS.length - 1 && (
                <div
                  className={`hidden sm:block absolute top-4 left-1/2 w-full h-0.5 ${
                    idx < activeIdx ? 'bg-[#174D36]' : 'bg-[#E7EAE4]'
                  }`}
                />
              )}

              <div
                className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${
                  completed
                    ? 'bg-[#174D36] border-[#174D36] text-white'
                    : 'bg-white border-[#E7EAE4] text-[#747D75]'
                } ${isCurrent ? 'ring-4 ring-[#EAF3E9]' : ''}`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span
                className={`mt-2 text-[11px] font-semibold leading-tight ${
                  completed ? 'text-[#202820]' : 'text-[#747D75]'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTimeline;
