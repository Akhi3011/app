'use client';
import LenisProvider from './LenisProvider';
import AmbientBackground from './AmbientBackground';
import PremiumCursor from '@/components/ui-luxury/PremiumCursor';

export default function Providers({ children }) {
  return (
    <LenisProvider>
      <AmbientBackground />
      <PremiumCursor />
      {children}
    </LenisProvider>
  );
}
