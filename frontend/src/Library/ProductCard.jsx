// frontend/src/Library/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  ShieldCheck,
  Scale,
  Heart,
  ShoppingCart,
  Star
} from 'lucide-react';
import { formatINR } from '../utils/formatters';
import { useFarmStore } from '../store/useFarmStore';
import { useT } from '../utils/i18n';

const FALLBACK_PRODUCE_IMAGE =
  'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&auto=format&fit=crop&q=80';

export const ProductCard = ({
  product,
  onMakeOffer,
  onAddToCart,
  isOwner = false,
  viewMode = 'grid'
}) => {
  const { savedProductIds, toggleSaveProduct, addToCart } = useFarmStore();
  const { t } = useT();
  const isSaved = savedProductIds?.includes(product.id);
  const imageSrc = product.image || product.imageUrl || FALLBACK_PRODUCE_IMAGE;

  const handleCart = (e) => {
    e.preventDefault();
    if (onAddToCart) onAddToCart(product);
    else addToCart(product, product.minOrderQuantityKg || 100);
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-2xl border border-[#E7EAE4] p-4 flex flex-col sm:flex-row gap-4 fasalio-card-hover">
        <Link to={`/products/${product.id}`} className="sm:w-44 h-40 sm:h-32 rounded-xl overflow-hidden bg-[#F8F7F0] shrink-0">
          <img
            src={imageSrc}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_PRODUCE_IMAGE;
            }}
            className="w-full h-full object-cover"
          />
        </Link>

        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#747D75]">
                <span className="font-semibold text-[#174D36]">{product.category}</span>
                <span>·</span>
                <span>{product.grade || 'Grade A'}</span>
              </div>
              <Link to={`/products/${product.id}`}>
                <h3 className="text-base font-bold text-[#202820] hover:text-[#174D36] font-heading">
                  {product.name}
                </h3>
              </Link>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#747D75] mt-1">
                <Link
                  to={`/farmers/${product.farmerId || 'farmer-1'}`}
                  className="inline-flex items-center gap-1 hover:text-[#174D36] font-medium"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#278451]" />
                  <span>{product.farmerName}</span>
                </Link>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {product.location}
                </span>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="text-lg font-bold text-[#202820] font-heading">
                {formatINR(product.pricePerKg)}
              </span>
              <span className="text-xs text-[#747D75]"> / {product.unit || 'kg'}</span>
              <p className="text-xs text-[#747D75] mt-0.5">
                {(product.quantityAvailableKg || 0).toLocaleString('en-IN')} kg {t('availableLabel')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E7EAE4]">
            <button
              type="button"
              onClick={() => toggleSaveProduct(product.id)}
              className="text-xs font-medium text-[#747D75] hover:text-[#DC4545] inline-flex items-center gap-1 cursor-pointer"
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#DC4545] text-[#DC4545]' : ''}`} />
              <span>{isSaved ? t('savedLabel') : t('saveLabel')}</span>
            </button>

            <div className="flex items-center gap-2">
              {!isOwner && (
                <button
                  type="button"
                  onClick={handleCart}
                  className="px-3.5 py-2 rounded-xl bg-[#174D36] hover:bg-[#113B29] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>{t('addToCart')}</span>
                </button>
              )}
              <Link
                to={`/products/${product.id}`}
                className="px-3.5 py-2 rounded-xl border border-[#E7EAE4] hover:bg-[#F8F7F0] text-xs font-semibold text-[#202820]"
              >
                {t('viewDetails')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#E7EAE4] overflow-hidden flex flex-col justify-between fasalio-card-hover">
      {/* Thumbnail */}
      <div className="relative h-48 bg-[#F8F7F0] overflow-hidden">
        <Link to={`/products/${product.id}`} className="block w-full h-full">
          <img
            src={imageSrc}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_PRODUCE_IMAGE;
            }}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </Link>

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/95 text-[#202820] border border-[#E7EAE4]">
            {product.category || 'Produce'}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleSaveProduct(product.id);
            }}
            aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#DC4545] border-[#DC4545] text-white'
                : 'bg-white/95 border-[#E7EAE4] text-[#747D75] hover:text-[#DC4545]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#747D75]">
            <Link
              to={`/farmers/${product.farmerId || 'farmer-1'}`}
              className="font-medium text-[#202820] hover:text-[#174D36] inline-flex items-center gap-1 truncate"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#278451] shrink-0" />
              <span className="truncate">{product.farmerName || 'Verified Farmer'}</span>
            </Link>
            {product.rating && (
              <span className="inline-flex items-center gap-0.5 font-semibold text-[#202820] shrink-0">
                <Star className="w-3.5 h-3.5 fill-[#E9B949] text-[#E9B949]" />
                {product.rating}
              </span>
            )}
          </div>

          <Link to={`/products/${product.id}`} className="block">
            <h3 className="text-base font-bold text-[#202820] hover:text-[#174D36] transition-colors line-clamp-1 font-heading">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-[#747D75] flex items-center gap-1 truncate">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{product.location || 'India'}</span>
          </p>
        </div>

        {/* Price & Stock */}
        <div className="p-3 rounded-xl bg-[#F8F7F0] border border-[#E7EAE4] space-y-1.5 text-xs">
          <div className="flex items-baseline justify-between">
            <span className="text-[#747D75]">{t('priceLabel')}</span>
            <div>
              <span className="text-lg font-bold text-[#202820] font-heading">
                {formatINR(product.pricePerKg)}
              </span>
              <span className="text-[#747D75]"> / {product.unit || 'kg'}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1.5 border-t border-[#E7EAE4]">
            <span className="text-[#747D75]">{t('availableLabel')}</span>
            <span className="font-semibold text-[#202820]">
              {(product.quantityAvailableKg || 0).toLocaleString('en-IN')} {product.unit || 'kg'}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-1">
          {isOwner ? (
            <Link
              to="/farmer/offer-comparison"
              className="w-full py-2.5 rounded-xl bg-[#174D36] hover:bg-[#113B29] text-white font-semibold text-xs text-center inline-flex items-center justify-center gap-1.5"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>{t('compareOffers')} ({product.offersCount || 0})</span>
            </Link>
          ) : (
            <>
              <button
                type="button"
                onClick={handleCart}
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#174D36] hover:bg-[#113B29] text-white font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>{t('addToCart')}</span>
              </button>

              {onMakeOffer && (
                <button
                  type="button"
                  onClick={() => onMakeOffer(product)}
                  className="py-2.5 px-3 rounded-xl bg-[#EAF3E9] hover:bg-[#65A765]/25 text-[#174D36] font-semibold text-xs transition-colors cursor-pointer"
                >
                  {t('offerShort')}
                </button>
              )}

              <Link
                to={`/products/${product.id}`}
                className="py-2.5 px-3 rounded-xl border border-[#E7EAE4] bg-white hover:bg-[#F8F7F0] text-[#202820] font-semibold text-xs transition-colors"
              >
                {t('detailsShort')}
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
