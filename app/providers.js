'use client';
import Providers from '@/components/providers/Providers';

export default function AppProviders({ children }) {
  return <Providers>{children}</Providers>;
}

export { AppProviders as Providers };
