// frontend/src/Library/Navbar.jsx
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Sprout,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  ShoppingCart,
  Bell,
  LogOut,
  ShoppingBag,
  Globe
} from 'lucide-react';
import { useFarmStore } from '../store/useFarmStore';
import { useT } from '../utils/i18n';
import { UserAvatar } from './UserAvatar';

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const { t, locale, setLocale } = useT();

  const {
    currentRole,
    currentUser,
    isAuthenticated,
    setRole,
    logoutSession,
    cartItems,
    notifications
  } = useFarmStore();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const publicLinks = [
    { label: t('navHome'), path: '/' },
    { label: t('navMarketplace'), path: '/marketplace' },
    { label: t('navHowItWorks'), path: '/how-it-works' },
    { label: t('navAbout'), path: '/about' },
    { label: t('navContact'), path: '/contact' }
  ];

  const handleRoleQuickSwitch = (role, targetRoute) => {
    setRole(role);
    setProfileMenuOpen(false);
    setMobileMenuOpen(false);
    navigate(targetRoute);
  };

  const handleLogout = async () => {
    await logoutSession();
    setProfileMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E7EAE4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Fasalio Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-[#174D36] flex items-center justify-center text-white">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-[#202820] font-heading block leading-none">
              {t('brand')}
            </span>
            <span className="text-[11px] text-[#747D75] font-medium hidden sm:block">
              {t('brandSubtitle')}
            </span>
          </div>
        </Link>

        {/* Center Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {publicLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EAF3E9] text-[#174D36] font-semibold'
                    : 'text-[#747D75] hover:text-[#202820] hover:bg-[#F8F7F0]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Language Switcher (English / हिन्दी) */}
          <button
            type="button"
            onClick={() => setLocale(locale === 'en' ? 'hi' : 'en')}
            aria-label={locale === 'en' ? 'Switch to Hindi' : 'Switch to English'}
            title={locale === 'en' ? 'हिन्दी में देखें' : 'View in English'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#E7EAE4] bg-[#F8F7F0]/80 text-xs font-semibold text-[#202820] hover:bg-[#EAF3E9] hover:border-[#65A765]/40 transition-colors cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#174D36]" />
            <span>{locale === 'en' ? 'EN · हिं' : 'हिन्दी · EN'}</span>
          </button>

          {/* Buyer Cart Icon */}
          <Link
            to="/buyer/cart"
            aria-label="Cart"
            className="relative p-2 rounded-xl border border-[#E7EAE4] text-[#202820] hover:bg-[#F8F7F0] transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#174D36] text-white text-[10px] font-bold flex items-center justify-center">
                {cartItems.length}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to={`/${currentRole}/orders`}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E7EAE4] text-xs font-semibold text-[#202820] hover:bg-[#F8F7F0]"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#174D36]" />
                <span>Orders</span>
              </Link>

              <Link
                to={`/${currentRole}/messages`}
                aria-label="Notifications"
                className="relative p-2 rounded-xl border border-[#E7EAE4] text-[#202820] hover:bg-[#F8F7F0]"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#E9B949]" />
                )}
              </Link>
            </>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-2 rounded-xl text-sm font-semibold text-[#202820] hover:bg-[#F8F7F0] transition-colors"
              >
                {t('navLogin')}
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-xl bg-[#174D36] hover:bg-[#113B29] text-white text-sm font-semibold transition-colors"
              >
                {t('navGetStarted')}
              </Link>
            </div>
          )}

          {/* Account / Workspace Switcher Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileMenuOpen((v) => !v)}
              className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-xl border border-[#E7EAE4] bg-[#F8F7F0]/60 hover:bg-[#EAF3E9]/50 transition-colors cursor-pointer"
            >
              <UserAvatar src={currentUser?.avatar} name={currentUser?.name || 'User'} size="xs" />
              <span className="hidden sm:inline text-xs font-semibold text-[#202820]">
                {currentUser?.name?.split(' ')[0] || 'Account'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#747D75]" />
            </button>

            {profileMenuOpen && (
              <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-white border border-[#E7EAE4] shadow-lg p-2 space-y-1 z-50">
                <div className="px-3 py-2 border-b border-[#E7EAE4] mb-1">
                  <p className="text-xs font-bold text-[#202820] truncate">{currentUser?.name}</p>
                  <p className="text-[11px] text-[#747D75] capitalize">
                    {isAuthenticated ? `${currentRole} session` : `Demo ${currentRole} view`}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleRoleQuickSwitch('farmer', '/farmer')}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#202820] hover:bg-[#EAF3E9]/60 text-left cursor-pointer"
                >
                  <LayoutDashboard className="w-3.5 h-3.5 text-[#174D36]" />
                  <span>{t('navFarmerPortal')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleQuickSwitch('buyer', '/buyer')}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#202820] hover:bg-[#EAF3E9]/60 text-left cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#174D36]" />
                  <span>{t('navBuyerPortal')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleQuickSwitch('delivery', '/delivery')}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#202820] hover:bg-[#EAF3E9]/60 text-left cursor-pointer"
                >
                  <LayoutDashboard className="w-3.5 h-3.5 text-[#747D75]" />
                  <span>{t('navDeliveryPortal')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleQuickSwitch('admin', '/admin')}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#202820] hover:bg-[#EAF3E9]/60 text-left cursor-pointer"
                >
                  <LayoutDashboard className="w-3.5 h-3.5 text-[#747D75]" />
                  <span>{t('navAdminPortal')}</span>
                </button>

                {isAuthenticated && (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#DC4545] hover:bg-[#DC4545]/10 text-left border-t border-[#E7EAE4] mt-1 pt-2 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t('navSignOut')}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-xl border border-[#E7EAE4] text-[#202820] hover:bg-[#F8F7F0] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E7EAE4] px-4 py-4 space-y-2">
          {publicLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                location.pathname === link.path
                  ? 'bg-[#EAF3E9] text-[#174D36] font-semibold'
                  : 'text-[#202820] hover:bg-[#F8F7F0]'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-2 border-t border-[#E7EAE4] grid grid-cols-2 gap-2">
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-center rounded-xl border border-[#E7EAE4] text-sm font-semibold text-[#202820]"
            >
              {t('navLogin')}
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-center rounded-xl bg-[#174D36] text-white text-sm font-semibold"
            >
              {t('navGetStarted')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
