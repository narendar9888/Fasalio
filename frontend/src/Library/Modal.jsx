// frontend/src/Library/Modal.jsx
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const Modal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-lg',
  showClose = true
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#202820]/50 transition-opacity"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className={`relative bg-white rounded-2xl shadow-xl border border-[#E7EAE4] w-full ${maxWidth} z-10 overflow-hidden flex flex-col max-h-[90vh]`}
          >
            {/* Header */}
            {(title || showClose) && (
              <div className="px-6 py-4 border-b border-[#E7EAE4] flex items-start justify-between bg-[#F8F7F0]">
                <div>
                  {title && <h3 className="font-heading text-lg font-bold text-[#202820] leading-snug">{title}</h3>}
                  {subtitle && <p className="text-xs text-[#747D75] mt-0.5">{subtitle}</p>}
                </div>

                {showClose && (
                  <button
                    onClick={onClose}
                    aria-label="Close modal"
                    className="p-1.5 rounded-xl text-[#747D75] hover:text-[#202820] hover:bg-white border border-transparent hover:border-[#E7EAE4] transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            {/* Scrollable Content Body */}
            <div className="p-6 overflow-y-auto">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
