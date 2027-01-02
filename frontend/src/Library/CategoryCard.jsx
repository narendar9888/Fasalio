// frontend/src/Library/CategoryCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const CategoryCard = ({ name, countLabel, icon: Icon, to }) => (
  <Link
    to={to}
    className="group bg-white rounded-2xl border border-[#E7EAE4] p-5 fasalio-card-hover flex flex-col justify-between gap-4"
  >
    <div className="w-11 h-11 rounded-xl bg-[#EAF3E9] text-[#174D36] flex items-center justify-center group-hover:bg-[#174D36] group-hover:text-white transition-colors">
      {Icon && <Icon className="w-5 h-5" />}
    </div>
    <div>
      <h3 className="text-base font-bold text-[#202820] font-heading">{name}</h3>
      <div className="mt-1 flex items-center justify-between text-xs text-[#747D75]">
        <span>{countLabel}</span>
        <ArrowRight className="w-3.5 h-3.5 text-[#174D36] opacity-70 group-hover:translate-x-0.5 transition-transform" />
      </div>
    </div>
  </Link>
);

export default CategoryCard;
