// frontend/src/Library/Sidebar.jsx
import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  Scale,
  FileText,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  MessageSquare,
  User,
  Settings,
  Truck,
  ShieldCheck,
  Users,
  AlertTriangle,
  FileCheck,
  Receipt,
  Heart,
  Search,
  LogOut,
  MapPin,
  Sprout,
  Star,
  Warehouse,
  Wallet,
  X
} from 'lucide-react';
import { useFarmStore } from '../store/useFarmStore';
import { useT } from '../utils/i18n';
import { UserAvatar } from './UserAvatar';

export const Sidebar = ({ role = 'farmer', isOpen = true, onClose }) => {
  const navigate = useNavigate();
  const { currentUser, setRole, logoutSession, offers, cartItems, disputes, verificationQueue } =
    useFarmStore();
  const { t } = useT();

  const pendingOffersCount = offers.filter((o) => o.status === 'pending').length;
  const pendingDisputesCount = disputes.filter((d) => d.status !== 'Resolved').length;
  const pendingVerificationsCount = verificationQueue.length;

  const farmerNav = [
    { label: t('navOverview'), path: '/farmer', icon: LayoutDashboard, end: true },
    { label: t('navMyProducts'), path: '/farmer/listings', icon: Package },
    { label: t('navAddProduct'), path: '/farmer/add-product', icon: PlusCircle },
    {
      label: t('compareOffers'),
      path: '/farmer/offer-comparison',
      icon: Scale,
      highlight: true,
      badge: pendingOffersCount > 0 ? `${pendingOffersCount}` : undefined
    },
    { label: t('navOrders'), path: '/farmer/orders', icon: ShoppingBag },
    { label: t('navInventory'), path: '/farmer/inventory', icon: Warehouse },
    { label: t('navEarnings'), path: '/farmer/earnings', icon: Wallet },
    { label: t('navAnalytics'), path: '/farmer/analytics', icon: TrendingUp },
    { label: t('navReviews'), path: '/farmer/reviews', icon: Star },
    { label: t('navMessages'), path: '/farmer/messages', icon: MessageSquare },
    { label: t('navProfile'), path: '/farmer/profile', icon: User },
    { label: t('navSettings'), path: '/farmer/settings', icon: Settings }
  ];

  const buyerNav = [
    { label: t('navOverview'), path: '/buyer', icon: LayoutDashboard, end: true },
    { label: t('exploreMarketplace'), path: '/buyer/browse', icon: Search },
    { label: t('navOrders'), path: '/buyer/orders', icon: ShoppingBag },
    { label: t('savedLabel'), path: '/buyer/saved', icon: Heart },
    {
      label: 'Cart',
      path: '/buyer/cart',
      icon: ShoppingCart,
      badge: cartItems.length > 0 ? `${cartItems.length}` : undefined
    },
    { label: 'My Offers', path: '/buyer/offers', icon: Scale },
    { label: 'Requirements', path: '/buyer/requirements', icon: FileText },
    { label: t('navMessages'), path: '/buyer/messages', icon: MessageSquare },
    { label: t('navReviews'), path: '/buyer/reviews', icon: Star },
    { label: t('navProfile'), path: '/buyer/profile', icon: User },
    { label: t('navSettings'), path: '/buyer/settings', icon: Settings }
  ];

  const deliveryNav = [
    { label: 'Overview', path: '/delivery', icon: LayoutDashboard, end: true },
    { label: 'Assigned Deliveries', path: '/delivery/assigned', icon: Truck },
    { label: 'Pickup Details', path: '/delivery/pickup', icon: Package },
    { label: 'Live Tracking', path: '/delivery/tracking', icon: MapPin },
    { label: 'Delivery History', path: '/delivery/history', icon: FileText },
    { label: 'Profile', path: '/delivery/profile', icon: User }
  ];

  const adminNav = [
    { label: 'Overview', path: '/admin', icon: LayoutDashboard, end: true },
    { label: 'Users', path: '/admin/users', icon: Users },
    {
      label: 'Verification',
      path: '/admin/verifications',
      icon: ShieldCheck,
      badge: pendingVerificationsCount > 0 ? `${pendingVerificationsCount}` : undefined
    },
    { label: 'Products', path: '/admin/products', icon: Package },
    { label: 'Orders', path: '/admin/orders', icon: ShoppingBag },
    { label: 'Transactions', path: '/admin/transactions', icon: Receipt },
    {
      label: 'Disputes',
      path: '/admin/disputes',
      icon: AlertTriangle,
      badge: pendingDisputesCount > 0 ? `${pendingDisputesCount}` : undefined
    },
    { label: 'Reports', path: '/admin/reports', icon: FileCheck },
    { label: 'Settings', path: '/admin/settings', icon: Settings }
  ];

  const navItems = {
    farmer: farmerNav,
    buyer: buyerNav,
    delivery: deliveryNav,
    admin: adminNav
  }[role] || farmerNav;

  const roleTitle = {
    farmer: t('dashboardRoleFarmer'),
    buyer: t('dashboardRoleBuyer'),
    delivery: t('dashboardRoleDelivery'),
    admin: t('dashboardRoleAdmin')
  }[role] || 'Workspace';

  const handleLogout = async () => {
    await logoutSession();
    onClose?.();
    navigate('/login');
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-20 bg-black/30 lg:hidden"
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-[#E7EAE4] flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col min-h-0 flex-1">
          <div className="px-4 py-4 border-b border-[#E7EAE4] flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#174D36] flex items-center justify-center text-white">
                <Sprout className="w-4 h-4" />
              </div>
              <div>
                <span className="text-base font-bold text-[#202820] font-heading block leading-none">
                  {t('brand')}
                </span>
                <span className="text-[11px] font-medium text-[#747D75]">{roleTitle}</span>
              </div>
            </Link>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sidebar"
                className="lg:hidden p-1.5 rounded-lg text-[#747D75] hover:bg-[#F8F7F0]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Account Summary Card */}
          <div className="mx-3 my-3 p-3 rounded-2xl bg-[#F8F7F0] border border-[#E7EAE4] flex items-center gap-3">
            <UserAvatar src={currentUser?.avatar} name={currentUser?.name || 'User'} size="md" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[#202820] truncate">{currentUser?.name}</p>
              <p className="text-[11px] text-[#747D75] truncate">
                {currentUser?.farmName || currentUser?.companyName || roleTitle}
              </p>
            </div>
          </div>

          {/* Navigation Links (4px rhythm) */}
          <nav className="flex-1 overflow-y-auto px-3 py-1 space-y-1 no-scrollbar">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-[#174D36] text-white font-semibold'
                        : item.highlight
                        ? 'bg-[#EAF3E9]/70 text-[#174D36] hover:bg-[#EAF3E9] font-semibold'
                        : 'text-[#747D75] hover:text-[#202820] hover:bg-[#F8F7F0]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-2.5 truncate">
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : ''}`} />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge && (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-[#E9B949]/30 text-[#202820]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Role Switcher & Logout */}
        <div className="p-3 border-t border-[#E7EAE4] bg-[#F8F7F0]/70 space-y-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { id: 'farmer', label: 'Farmer', path: '/farmer' },
              { id: 'buyer', label: 'Buyer', path: '/buyer' }
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setRole(r.id);
                  navigate(r.path);
                  onClose?.();
                }}
                className={`py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  role === r.id
                    ? 'bg-[#174D36] text-white'
                    : 'bg-white border border-[#E7EAE4] text-[#747D75] hover:text-[#202820]'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-[#E7EAE4] bg-white hover:bg-[#DC4545]/5 text-xs font-semibold text-[#DC4545] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
