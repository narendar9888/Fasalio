// frontend/src/Library/FasalioUI.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Info,
  PackageOpen,
  RefreshCw,
  X
} from 'lucide-react';
import { useFarmStore } from '../store/useFarmStore';

export const PrimaryButton = ({
  children,
  className = '',
  loading = false,
  disabled = false,
  type = 'button',
  ...props
}) => (
  <button
    type={type}
    disabled={disabled || loading}
    className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#174D36] hover:bg-[#113B29] disabled:opacity-55 disabled:cursor-not-allowed text-white font-semibold text-sm px-5 py-2.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D36] ${className}`}
    {...props}
  >
    {loading && (
      <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
    )}
    {children}
  </button>
);

export const SecondaryButton = ({
  children,
  className = '',
  type = 'button',
  ...props
}) => (
  <button
    type={type}
    className={`inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-[#EAF3E9]/50 text-[#202820] border border-[#E7EAE4] hover:border-[#65A765] font-semibold text-sm px-5 py-2.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D36] ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const FormInput = ({
  label,
  id,
  error,
  hint,
  icon: Icon,
  rightSlot,
  className = '',
  ...props
}) => {
  const inputId = id || props.name || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold text-[#202820]">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="w-4 h-4 text-[#747D75] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        )}
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          className={`w-full ${Icon ? 'pl-10' : 'px-3.5'} ${
            rightSlot ? 'pr-10' : 'pr-3.5'
          } py-2.5 rounded-xl border text-sm text-[#202820] placeholder:text-[#747D75]/75 bg-white transition-colors focus:outline-none focus:ring-2 ${
            error
              ? 'border-[#DC4545] focus:ring-[#DC4545]/25'
              : 'border-[#E7EAE4] focus:border-[#174D36] focus:ring-[#174D36]/15'
          }`}
          {...props}
        />
        {rightSlot && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightSlot}</div>
        )}
      </div>
      {error && <p className="text-xs font-medium text-[#DC4545]">{error}</p>}
      {!error && hint && <p className="text-xs text-[#747D75]">{hint}</p>}
    </div>
  );
};

export const Dropdown = ({ label, trigger, items = [], align = 'right' }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div ref={ref} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 rounded-xl border border-[#E7EAE4] bg-white px-3.5 py-2 text-xs font-semibold text-[#202820] hover:bg-[#F8F7F0] transition-colors cursor-pointer"
      >
        {trigger || <span>{label}</span>}
        <ChevronDown className={`w-3.5 h-3.5 text-[#747D75] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className={`absolute ${
            align === 'right' ? 'right-0' : 'left-0'
          } mt-2 w-56 rounded-2xl bg-white border border-[#E7EAE4] shadow-lg py-1.5 z-50`}
        >
          {items.map((item, idx) =>
            item.to ? (
              <Link
                key={idx}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-[#202820] hover:bg-[#EAF3E9]/60"
              >
                {item.icon && <item.icon className="w-4 h-4 text-[#747D75]" />}
                <span>{item.label}</span>
              </Link>
            ) : (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  item.onClick?.();
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-left hover:bg-[#F8F7F0] ${
                  item.danger ? 'text-[#DC4545]' : 'text-[#202820]'
                }`}
              >
                {item.icon && <item.icon className="w-4 h-4" />}
                <span>{item.label}</span>
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
};

export const LoadingSkeleton = ({ variant = 'cards', count = 6 }) => {
  if (variant === 'table') {
    return (
      <div className="bg-white rounded-2xl border border-[#E7EAE4] p-4 space-y-3 animate-pulse">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="h-12 bg-[#F8F7F0] rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl border border-[#E7EAE4] overflow-hidden animate-pulse"
        >
          <div className="h-48 bg-[#EAF3E9]/60" />
          <div className="p-5 space-y-3">
            <div className="h-4 w-24 bg-[#F8F7F0] rounded" />
            <div className="h-5 w-3/4 bg-[#E7EAE4] rounded" />
            <div className="h-4 w-1/2 bg-[#F8F7F0] rounded" />
            <div className="h-10 w-full bg-[#EAF3E9]/60 rounded-xl mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
};

export const EmptyState = ({
  title = 'No items found',
  description = 'Try adjusting your search or filter criteria.',
  actionLabel,
  onAction,
  actionLink,
  icon: Icon = PackageOpen
}) => (
  <div className="bg-white rounded-2xl border border-[#E7EAE4] p-10 sm:p-12 text-center space-y-3">
    <div className="w-12 h-12 rounded-2xl bg-[#EAF3E9] text-[#174D36] flex items-center justify-center mx-auto">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-base font-bold text-[#202820]">{title}</h3>
    <p className="text-sm text-[#747D75] max-w-md mx-auto">{description}</p>
    {actionLabel && onAction && (
      <PrimaryButton onClick={onAction} className="mt-2">
        {actionLabel}
      </PrimaryButton>
    )}
    {actionLabel && actionLink && (
      <Link
        to={actionLink}
        className="inline-flex items-center justify-center rounded-xl bg-[#174D36] hover:bg-[#113B29] text-white font-semibold text-sm px-5 py-2.5 mt-2 transition-colors"
      >
        {actionLabel}
      </Link>
    )}
  </div>
);

export const ErrorState = ({
  title = 'Unable to load data',
  description = 'An unexpected error occurred while communicating with Fasalio services.',
  onRetry
}) => (
  <div className="bg-white rounded-2xl border border-[#DC4545]/30 p-8 text-center space-y-3">
    <div className="w-12 h-12 rounded-2xl bg-[#DC4545]/10 text-[#DC4545] flex items-center justify-center mx-auto">
      <AlertCircle className="w-6 h-6" />
    </div>
    <h3 className="text-base font-bold text-[#202820]">{title}</h3>
    <p className="text-sm text-[#747D75] max-w-md mx-auto">{description}</p>
    {onRetry && (
      <SecondaryButton onClick={onRetry} className="mt-2">
        <RefreshCw className="w-4 h-4" />
        <span>Try Again</span>
      </SecondaryButton>
    )}
  </div>
);

export const ToastContainer = () => {
  const { toasts, dismissToast } = useFarmStore();
  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-[70] flex flex-col gap-2 max-w-sm w-full px-4 sm:px-0 pointer-events-none"
    >
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isInfo = toast.type === 'info';
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto bg-white rounded-2xl border shadow-lg p-3.5 flex items-start gap-3 ${
              isError
                ? 'border-[#DC4545]/40'
                : isInfo
                ? 'border-[#E7EAE4]'
                : 'border-[#278451]/35'
            }`}
          >
            {isError ? (
              <AlertCircle className="w-4 h-4 text-[#DC4545] shrink-0 mt-0.5" />
            ) : isInfo ? (
              <Info className="w-4 h-4 text-[#174D36] shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#278451] shrink-0 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              {toast.title && (
                <p className="text-xs font-bold text-[#202820]">{toast.title}</p>
              )}
              {toast.message && (
                <p className="text-xs text-[#747D75] mt-0.5 leading-snug">{toast.message}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-[#747D75] hover:text-[#202820]"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
