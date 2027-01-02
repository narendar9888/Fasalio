// frontend/src/Library/MobileBottomNav.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Scale,
  ShoppingBag,
  ShoppingCart,
  Search,
  Truck,
  User
} from 'lucide-react';

export const MobileBottomNav = ({ role = 'farmer' }) => {
  const navByRole = {
    farmer: [
      { label: 'Overview', to: '/farmer', icon: LayoutDashboard, end: true },
      { label: 'Products', to: '/farmer/listings', icon: Package },
      { label: 'Offers', to: '/farmer/offer-comparison', icon: Scale },
      { label: 'Orders', to: '/farmer/orders', icon: ShoppingBag },
      { label: 'Profile', to: '/farmer/profile', icon: User }
    ],
    buyer: [
      { label: 'Overview', to: '/buyer', icon: LayoutDashboard, end: true },
      { label: 'Market', to: '/buyer/browse', icon: Search },
      { label: 'Cart', to: '/buyer/cart', icon: ShoppingCart },
      { label: 'Orders', to: '/buyer/orders', icon: ShoppingBag },
      { label: 'Profile', to: '/buyer/profile', icon: User }
    ],
    delivery: [
      { label: 'Overview', to: '/delivery', icon: LayoutDashboard, end: true },
      { label: 'Trips', to: '/delivery/assigned', icon: Truck },
      { label: 'Tracking', to: '/delivery/tracking', icon: Scale },
      { label: 'Profile', to: '/delivery/profile', icon: User }
    ],
    admin: [
      { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
      { label: 'Users', to: '/admin/users', icon: User },
      { label: 'Orders', to: '/admin/orders', icon: ShoppingBag }
    ]
  };

  const items = navByRole[role] || navByRole.farmer;

  return (
    <nav
      aria-label="Mobile Dashboard Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E7EAE4] px-2 py-1.5 flex items-center justify-around"
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-xl text-[11px] font-medium min-w-[56px] ${
                isActive ? 'text-[#174D36] bg-[#EAF3E9]/70 font-semibold' : 'text-[#747D75]'
              }`
            }
          >
            <Icon className="w-4 h-4" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export default MobileBottomNav;
