// frontend/src/Library/OfferCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  CheckCircle,
  Truck,
  ShieldCheck,
  Star,
  Clock,
  ArrowRight,
  TrendingUp,
  XCircle,
  MessageSquare
} from 'lucide-react';
import { formatINR } from '../utils/formatters';
import { StatusBadge } from './StatusBadge';

export const OfferCard = ({
  offer,
  onAccept,
  onReject,
  onCounter,
  onChat,
  isProcessing = false
}) => {
  const isPending = offer.status === 'pending';
  const isAccepted = offer.status === 'accepted';
  const isRejected = offer.status === 'rejected';

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18 }}
      className={`rounded-2xl p-5 sm:p-6 transition-all duration-200 relative flex flex-col justify-between ${
        isAccepted
          ? 'bg-[#EAF3E9]/60 border-2 border-[#278451] shadow-sm'
          : offer.isRecommendedOffer
          ? 'bg-white border-2 border-[#E9B949] shadow-md ring-2 ring-[#E9B949]/20'
          : offer.isHighestGrossPrice
          ? 'bg-white border-2 border-[#174D36] shadow-sm ring-2 ring-[#174D36]/10'
          : 'bg-white border border-[#E7EAE4] shadow-2xs hover:shadow-md'
      }`}
    >
      {/* Top Tag & Status Line */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap gap-1.5 items-center">
          {offer.isRecommendedOffer && (
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E9B949]/20 text-[#202820] border border-[#E9B949]/50 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#174D36]" />
              <span>Recommended Deal</span>
            </span>
          )}

          {offer.isHighestGrossPrice && (
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#174D36] text-white flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-[#EAF3E9]" />
              <span>Highest Rate (₹{offer.offeredPricePerKg}/kg)</span>
            </span>
          )}

          {offer.badges?.map((b, i) => (
            <span
              key={i}
              className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F8F7F0] text-[#202820] border border-[#E7EAE4]"
            >
              {b}
            </span>
          ))}
        </div>

        <StatusBadge status={offer.status} />
      </div>

      {/* Buyer Header */}
      <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[#E7EAE4]">
        <div>
          <h4 className="font-heading text-base font-bold text-[#202820] leading-snug">
            {offer.buyerCompany}
          </h4>
          <p className="text-xs text-[#747D75] mt-1 flex items-center gap-2 flex-wrap">
            <span>By {offer.buyerName}</span>
            <span>•</span>
            <span className="px-2 py-0.5 rounded-md bg-[#F8F7F0] text-[#202820] font-semibold text-[11px] border border-[#E7EAE4]">
              {offer.buyerType}
            </span>
            <span>•</span>
            <span>{offer.buyerLocation}</span>
          </p>
        </div>

        <div className="text-right shrink-0">
          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#E9B949]/15 border border-[#E9B949]/40 text-[#202820] text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-[#E9B949] text-[#E9B949]" />
            <span>{offer.buyerRating}</span>
          </div>
          <span className="block text-[11px] text-[#747D75] mt-0.5 font-medium">
            {offer.buyerCompletedDeals || 14} deals completed
          </span>
        </div>
      </div>

      {/* Financial Breakdown Card */}
      <div className="py-4 space-y-3">
        {/* Net Take-Home Highlight */}
        <div className="bg-[#F8F7F0] rounded-xl p-4 border border-[#E7EAE4] space-y-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-medium text-[#747D75]">Net Take-Home Yield:</span>
            <span className="font-heading text-2xl font-bold text-[#202820] tracking-tight">
              {formatINR(offer.netFarmerEarningsINR)}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-[#E7EAE4] text-center">
            <div>
              <span className="block text-[10px] uppercase font-semibold text-[#747D75]">Offered Rate</span>
              <span className="text-xs font-bold text-[#202820]">
                {formatINR(offer.offeredPricePerKg)}/kg
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase font-semibold text-[#747D75]">Order Quantity</span>
              <span className="text-xs font-bold text-[#202820]">
                {(offer.requestedQuantityKg || 0).toLocaleString('en-IN')} kg
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase font-semibold text-[#747D75]">Transport Deduction</span>
              <span
                className={`text-xs font-bold ${
                  offer.estimatedTransportCostINR === 0 ? 'text-[#278451]' : 'text-[#202820]'
                }`}
              >
                {offer.estimatedTransportCostINR === 0
                  ? '₹0 (Farm-Gate)'
                  : `- ${formatINR(offer.estimatedTransportCostINR)}`}
              </span>
            </div>
          </div>
        </div>

        {/* Terms Breakdown */}
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F8F7F0]/70 border border-[#E7EAE4]">
            <span className="text-[#747D75] flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#747D75]" />
              Pickup Logistics:
            </span>
            <span className="font-semibold text-[#202820] text-right truncate max-w-[210px]">
              {offer.pickupType}
            </span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#EAF3E9]/50 border border-[#E7EAE4]">
            <span className="text-[#174D36] flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#278451]" />
              Payment Security:
            </span>
            <span className="font-bold text-[#174D36] text-[11px] truncate max-w-[210px]">
              {offer.paymentTerms}
            </span>
          </div>

          {offer.notes && (
            <p className="p-2.5 rounded-xl bg-[#F8F7F0] border border-[#E7EAE4] text-[11px] text-[#747D75] italic">
              &ldquo;{offer.notes}&rdquo;
            </p>
          )}

          <div className="flex items-center justify-between text-[11px] text-[#747D75] pt-1">
            <span className="flex items-center gap-1 font-medium">
              <Clock className="w-3 h-3" />
              Expires in {offer.expiresInHours || 24} hours
            </span>
            <span className="font-semibold text-[#202820]">Total Gross: {formatINR(offer.totalOrderValueINR)}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-3 border-t border-[#E7EAE4] flex items-center gap-2">
        {isAccepted ? (
          <div className="w-full text-center py-2.5 bg-[#EAF3E9] text-[#174D36] rounded-xl font-bold text-xs flex items-center justify-center gap-2 border border-[#65A765]/40">
            <CheckCircle className="w-4 h-4 text-[#278451]" />
            <span>Contract Accepted • Protected Settlement Ready</span>
          </div>
        ) : isRejected ? (
          <div className="w-full text-center py-2 bg-[#DC4545]/10 text-[#DC4545] rounded-xl font-bold text-xs">
            Offer Declined
          </div>
        ) : (
          <>
            <motion.button
              whileTap={{ scale: 0.97 }}
              disabled={isProcessing}
              onClick={() => onAccept && onAccept(offer)}
              className={`flex-1 py-2.5 px-3.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer ${
                offer.isRecommendedOffer
                  ? 'bg-[#E9B949] hover:bg-[#d9a838] text-[#202820]'
                  : 'bg-[#174D36] hover:bg-[#123d2b] text-white'
              }`}
            >
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Accept Deal</span>
            </motion.button>

            {onCounter && (
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => onCounter(offer)}
                className="py-2.5 px-3 rounded-xl border border-[#E7EAE4] bg-white hover:bg-[#F8F7F0] text-[#202820] text-xs font-semibold transition cursor-pointer"
              >
                Counter
              </motion.button>
            )}

            {onChat && (
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => onChat(offer)}
                title="Message Buyer"
                aria-label="Message Buyer"
                className="p-2.5 rounded-xl border border-[#E7EAE4] bg-white hover:bg-[#F8F7F0] text-[#202820] transition cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
              </motion.button>
            )}

            {onReject && (
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => onReject(offer.id)}
                title="Decline Offer"
                aria-label="Decline Offer"
                className="p-2.5 rounded-xl text-[#747D75] hover:text-[#DC4545] hover:bg-[#DC4545]/10 transition cursor-pointer"
              >
                <XCircle className="w-4 h-4" />
              </motion.button>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
};

export default OfferCard;