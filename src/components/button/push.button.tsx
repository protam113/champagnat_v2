'use client';
// components/PushButton.tsx
import { PushButtonProps } from '@/src/types';
import { useRouter } from 'next/navigation';
import React from 'react';

export const PushButton: React.FC<PushButtonProps> = ({ href, label }) => {
  const router = useRouter();

  const handlePush = () => {
    router.push(href); // Chuyển hướng đến trang chỉ định
  };

  return (
    <header className="bg-primary-500 py-3 rounded-lg flex items-center justify-between">
      <h2 className="text-white font-semibold pl-4">{label}</h2>
      <button
        className="text-white hover:text-primary-50 font-semibold pr-4 hover:opacity-80 transition-opacity duration-200"
        onClick={handlePush}
      >
        Xem thêm
      </button>
    </header>
  );
};
