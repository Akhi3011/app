'use client';
import LenisProvider from './LenisProvider';
import AmbientBackground from './AmbientBackground';

export default function Providers({ children }) {
  return (
    <LenisProvider>
      <AmbientBackground />
      {children}
    </LenisProvider>
  );
}
