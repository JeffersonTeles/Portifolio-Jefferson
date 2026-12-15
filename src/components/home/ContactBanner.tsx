'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { siteConfig } from '@/config/site';
import styles from './Home.module.css';

export function ContactBanner() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <section id="contato" className={styles.contactSection}>
      <div className="container">
        <Reveal className={styles.contactLine}>
          <div>
            <h2>Uma ideia, um problema ou uma próxima etapa?</h2>
            <p>
              Escreva sobre o que você está construindo. O primeiro passo é entender o contexto,
              não escolher a solução antes da hora.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn btn--ghost inline-flex items-center gap-2"
              aria-label="Copiar e-mail de contato"
            >
              {copied ? (
                <>
                  <Check size={15} className="text-emerald-400" aria-hidden />
                  <span>Copiado!</span>
                </>
              ) : (
                <>
                  <Copy size={15} aria-hidden />
                  <span>Copiar e-mail</span>
                </>
              )}
            </button>
            <Link href="/contact" className="btn btn--primary btn--specular btn-shimmer">
              Fale Comigo <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
