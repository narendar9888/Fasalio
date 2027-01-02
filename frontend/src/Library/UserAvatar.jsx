// frontend/src/Library/UserAvatar.jsx
import React, { useState, useEffect } from 'react';

const getInitials = (name = 'User') => {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'FS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

export const UserAvatar = ({
  src,
  name = 'User',
  size = 'md',
  className = '',
  online = false
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [src]);

  const sizeClasses = {
    xs: 'w-7 h-7 text-[10px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-9 h-9 text-xs',
    lg: 'w-11 h-11 text-sm'
  }[size] || 'w-9 h-9 text-xs';

  const showImage = Boolean(src) && !imgError;

  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      {showImage ? (
        <img
          src={src}
          alt={name}
          onError={() => setImgError(true)}
          className={`${sizeClasses} rounded-full object-cover ring-2 ring-[#65A765]/30 bg-[#EAF3E9]`}
        />
      ) : (
        <div
          aria-label={name}
          className={`${sizeClasses} rounded-full bg-[#174D36] text-white font-bold flex items-center justify-center ring-2 ring-[#65A765]/30 select-none shadow-2xs`}
        >
          {getInitials(name)}
        </div>
      )}

      {online && (
        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#278451] ring-2 ring-white" />
      )}
    </div>
  );
};

export default UserAvatar;
