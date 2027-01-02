// frontend/src/Library/FarmerCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Star, MapPin, ArrowRight } from 'lucide-react';
import { UserAvatar } from './UserAvatar';

export const FarmerCard = ({ farmer }) => {
  return (
    <div className="bg-white rounded-2xl border border-[#E7EAE4] p-5 fasalio-card-hover flex flex-col justify-between">
      <div>
        <div className="flex items-start gap-3.5">
          <UserAvatar src={farmer.avatar} name={farmer.name} size="lg" online={farmer.verified} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h4 className="text-sm font-bold text-[#202820] truncate font-heading">
                {farmer.name}
              </h4>
              {farmer.verified && (
                <ShieldCheck className="w-4 h-4 text-[#278451] shrink-0" title="Verified Farmer" />
              )}
            </div>
            <p className="text-xs font-semibold text-[#174D36] truncate">{farmer.farmName}</p>
            <p className="text-xs text-[#747D75] flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{farmer.location}</span>
            </p>
          </div>
        </div>

        <p className="text-xs text-[#747D75] mt-3 line-clamp-2 leading-relaxed">{farmer.bio}</p>

        <div className="mt-4 grid grid-cols-3 gap-2 bg-[#F8F7F0] p-2.5 rounded-xl border border-[#E7EAE4] text-center text-xs">
          <div>
            <span className="text-[11px] text-[#747D75] block">Rating</span>
            <span className="font-bold text-[#202820] inline-flex items-center gap-1 mt-0.5">
              <Star className="w-3 h-3 fill-[#E9B949] text-[#E9B949]" />
              {farmer.rating}
            </span>
          </div>
          <div>
            <span className="text-[11px] text-[#747D75] block">Farm Size</span>
            <span className="font-bold text-[#202820] block mt-0.5">
              {farmer.farmSizeAcres} ac
            </span>
          </div>
          <div>
            <span className="text-[11px] text-[#747D75] block">Orders</span>
            <span className="font-bold text-[#202820] block mt-0.5">
              {farmer.completedDeals}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E7EAE4] flex items-center justify-between">
        <span className="text-xs font-medium text-[#278451]">
          {farmer.verified ? 'Verified Grower' : 'Pending KYC'}
        </span>
        <Link
          to={`/farmers/${farmer.id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#174D36] hover:underline"
        >
          <span>View Profile</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};

export default FarmerCard;
