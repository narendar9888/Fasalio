// frontend/src/Library/OrderCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import { formatINR, formatDate, formatQuantity } from '../utils/formatters';
import { StatusBadge } from './StatusBadge';
import { OrderTimeline } from './OrderTimeline';

export const OrderCard = ({ order, detailLink }) => (
  <div className="bg-white rounded-2xl border border-[#E7EAE4] p-5 space-y-4 fasalio-card-hover">
    <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#E7EAE4]">
      <div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold text-[#174D36] bg-[#EAF3E9] px-2.5 py-0.5 rounded-md">
            {order.orderNumber}
          </span>
          <StatusBadge status={order.status} />
        </div>
        <h3 className="text-base font-bold text-[#202820] mt-1.5 font-heading">
          {order.cropName}
        </h3>
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#747D75] mt-1">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {formatDate(order.orderDate)}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {order.farmerLocation || order.buyerLocation}
          </span>
        </div>
      </div>

      <div className="text-right">
        <span className="text-lg font-bold text-[#202820] font-heading block">
          {formatINR(order.totalAmountINR)}
        </span>
        <span className="text-xs text-[#747D75]">
          {formatQuantity(order.quantityKg)} at {formatINR(order.pricePerKg)}/kg
        </span>
      </div>
    </div>

    <OrderTimeline currentStatus={order.status} />

    <div className="pt-2 border-t border-[#E7EAE4] flex items-center justify-between text-xs">
      <span className="text-[#747D75]">
        Farmer: <strong className="text-[#202820]">{order.farmerName}</strong>
      </span>
      {detailLink && (
        <Link
          to={detailLink}
          className="inline-flex items-center gap-1 font-semibold text-[#174D36] hover:underline"
        >
          <span>Track Order</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  </div>
);

export default OrderCard;
