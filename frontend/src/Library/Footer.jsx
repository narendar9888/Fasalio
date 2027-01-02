// frontend/src/Library/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';
import { useT } from '../utils/i18n';

export const Footer = () => {
  const { t } = useT();
  return (
    <footer className="bg-[#202820] text-[#E7EAE4] border-t border-[#2d362d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Brand Overview */}
        <div className="lg:col-span-2 space-y-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#174D36] flex items-center justify-center text-white">
              <Sprout className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-white font-heading">{t('brand')}</span>
          </Link>

          <p className="text-sm text-[#b9c1b9] leading-relaxed max-w-md">
            {t('tagline')} {t('heroDesc')}
          </p>

          <div className="space-y-2 text-xs text-[#b9c1b9]">
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#65A765] shrink-0" />
              <span>Kundli Agri Corridor, Sonipat, Haryana 131028</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#65A765] shrink-0" />
              <span>Kisan Support Desk: +91 1800-120-3456 (Mon–Sat)</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#65A765] shrink-0" />
              <span>support@fasalio.in</span>
            </p>
          </div>
        </div>

        {/* Marketplace Links */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-white font-heading">{t('footerMarketplace')}</h4>
          <ul className="space-y-2 text-xs text-[#b9c1b9]">
            <li><Link to="/marketplace" className="hover:text-white transition-colors">{t('exploreMarketplace')}</Link></li>
            <li><Link to="/marketplace?category=Vegetables" className="hover:text-white transition-colors">Fresh Vegetables</Link></li>
            <li><Link to="/marketplace?category=Fruits" className="hover:text-white transition-colors">Orchard Fruits</Link></li>
            <li><Link to="/marketplace?category=Grains%20%26%20Pulses" className="hover:text-white transition-colors">Grains &amp; Pulses</Link></li>
            <li><Link to="/how-it-works" className="hover:text-white transition-colors">{t('navHowItWorks')}</Link></li>
          </ul>
        </div>

        {/* Platform Portals */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-white font-heading">{t('footerPlatform')}</h4>
          <ul className="space-y-2 text-xs text-[#b9c1b9]">
            <li><Link to="/farmer" className="hover:text-white transition-colors">{t('navFarmerPortal')}</Link></li>
            <li><Link to="/farmer/offer-comparison" className="hover:text-[#E9B949] text-[#E9B949] font-semibold transition-colors">{t('compareOffers')}</Link></li>
            <li><Link to="/buyer" className="hover:text-white transition-colors">{t('navBuyerPortal')}</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">{t('navAbout')}</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">{t('navContact')}</Link></li>
          </ul>
        </div>

        {/* Trust Notice */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-white font-heading">{t('footerTrust')}</h4>
          <div className="p-3.5 rounded-2xl bg-[#2a342a] border border-[#3a463a] space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#EAF3E9]">
              <ShieldCheck className="w-4 h-4 text-[#65A765]" />
              <span>Verified Produce Standards</span>
            </div>
            <p className="text-xs text-[#b9c1b9] leading-relaxed">
              Transparent offer comparison, digital order tracking, and INR farm-gate pricing.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#2d362d] py-5 px-4 text-xs text-[#9ca59c]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} {t('footerRights')}</span>
          <span>{t('footerSubNote')}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
