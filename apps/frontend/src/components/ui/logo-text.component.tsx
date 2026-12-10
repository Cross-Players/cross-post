import React from 'react';

export const LogoTextComponent = () => {
  return (
    <div className="flex items-center gap-[10px]">
      <img
        src="/onepost-icon.png"
        alt=""
        width={33}
        height={33}
        className="rounded-[8px]"
      />
      <span className="text-[24px] font-[700] leading-none">Onepost</span>
    </div>
  );
};
