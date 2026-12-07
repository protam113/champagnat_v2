'use client';

// src/components/layout/DefaultLayout/index.tsx
import { DefaultLayoutProps } from '@/src/types';
import Footer from './footer';
import { TopHeader } from './header';
import Navbar from './nav';

export const PublicLayout: React.FC<DefaultLayoutProps> = ({ children }) => {
  return (
    <div className="relative ">
      <TopHeader />
      <Navbar />
      <main>{children}</main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};
