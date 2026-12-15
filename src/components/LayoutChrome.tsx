'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { ScrollProgress } from './ui/ScrollProgress';

export function LayoutChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isLinksPage = pathname === '/links';

  if (isLinksPage) {
    return <>{children}</>;
  }

  return (
    <>
      <ScrollProgress />
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <Navbar />
      <main id="conteudo">{children}</main>
      <Footer />
    </>
  );
}
