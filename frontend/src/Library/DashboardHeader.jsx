// frontend/src/Library/DashboardHeader.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Bell, ExternalLink, Scale, ShoppingCart, Globe } from 'lucide-react';
import { useFarmStore } from '../store/useFarmStore';
import { useT } from '../utils/i18n';

export const DashboardHeader = ({
  role = 'farmer',
  breadcrumbs = [],
  onOpenMobileSidebar
}) => {
  const { notifications, cartItems } = useFarmStore();
  const { t, locale, setLocale } = useT();
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-[#E7EAE4] px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 rounded-xl border border-[#E7EAE4] text-[#202820] hover:bg-[#F8F7F0] cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#747D75] truncate">
          <Link to={`/${role}`} className="hover:text-[#174D36] capitalize">
            {role}
          </Link>
          {breadcrumbs.map((part, idx) => (
            <React.Fragment key={idx}>
              <span>/</span>
              <span className="text-[#202820] font-semibold capitalize truncate">
                {part.replace(/-/g, ' ')}
              </span>
            </React.Fragment>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setLocale(locale === 'en' ? 'hi' : 'en')}
          aria-label={locale === 'en' ? 'Switch to Hindi' : 'Switch to English'}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#E7EAE4] bg-[#F8F7F0]/80 text-xs font-semibold text-[#202820] hover:bg-[#EAF3E9] transition-colors cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5 text-[#174D36]" />
          <span>{locale === 'en' ? 'EN · हिं' : 'हिन्दी · EN'}</span>
        </button>

        {role === 'farmer' && (
          <Link
            to="/farmer/offer-comparison"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#E9B949]/20 border border-[#E9B949] text-[#202820] hover:bg-[#E9B949]/35 text-xs font-semibold transition-colors"
          >
            <Scale className="w-3.5 h-3.5 text-[#174D36]" />
            <span>{t('compareOffers')}</span>
          </Link>
        )}

        {role === 'buyer' && (
          <Link
            to="/buyer/cart"
            className="relative p-2 rounded-xl border border-[#E7EAE4] bg-white hover:bg-[#F8F7F0] text-[#202820] transition-colors"
            aria-label="Shopping cart"
          >
            <ShoppingCart className="w-4 h-4" />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#174D36] text-white text-[10px] font-bold flex items-center justify-center">
                {cartItems.length}
              </span>
            )}
          </Link>
        )}

        <Link
          to={role === 'farmer' ? '/farmer/messages' : '/buyer/messages'}
          className="relative p-2 rounded-xl border border-[#E7EAE4] bg-white hover:bg-[#F8F7F0] text-[#202820] transition-colors"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#E9B949]" />
          )}
        </Link>

        <Link
          to="/marketplace"
          title={t('exploreMarketplace')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E7EAE4] bg-white hover:bg-[#F8F7F0] text-xs font-semibold text-[#202820] transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 text-[#747D75]" />
          <span className="hidden md:inline">{t('navMarketplace')}</span>
        </Link>
      </div>
    </header>
  );
};

export default DashboardHeader;
