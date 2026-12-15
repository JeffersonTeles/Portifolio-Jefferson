import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Facebook,
  FileText,
  FolderKanban,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MessageSquare,
  Youtube,
} from 'lucide-react';
import { hubLinks, type HubLinkItem } from '../../src/config/links';
import { siteConfig } from '../../src/config/site';
import { LinksBackgroundShowcase } from '../../src/components/LinksBackgroundShowcase';

export const metadata: Metadata = {
  title: `Links | ${siteConfig.name}`,
  description: `Central de links de ${siteConfig.name}: portfólio, projetos, GitHub, LinkedIn e contato.`,
};

const iconMap: Record<HubLinkItem['icon'], typeof Globe> = {
  globe: Globe,
  folder: FolderKanban,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  file: FileText,
  mail: Mail,
  message: MessageSquare,
};

export default function LinksPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16 overflow-hidden">
      {/* Live Motion & Landing Pages Background */}
      <LinksBackgroundShowcase />

      <div className="w-full max-w-md space-y-8 relative z-10">
        {/* Profile Header */}
        <header className="text-center space-y-3">
          <div className="mx-auto w-24 h-24 rounded-full border-2 border-white/25 overflow-hidden shadow-xl ring-4 ring-white/5 relative">
            <Image
              src="/images/profile.jpg"
              alt={siteConfig.name}
              fill
              sizes="96px"
              className="object-cover object-[50%_28%]"
              priority
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              {siteConfig.name}
            </h1>
            <p className="text-sm opacity-75 mt-1">
              Suporte técnico, automação e interfaces web
            </p>
          </div>
        </header>

        {/* Links List */}
        <nav aria-label="Links principais" className="space-y-3">
          {hubLinks.map((item) => {
            const Icon = iconMap[item.icon];
            const cardClass = `group flex items-center justify-between gap-4 w-full rounded-2xl border px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
              item.featured
                ? 'border-white/25 bg-white/10 hover:bg-white/15'
                : 'border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/20'
            }`;

            const content = (
              <>
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0 text-left">
                    <span className="block font-semibold text-sm truncate">
                      {item.label}
                    </span>
                    {item.description && (
                      <span className="block text-xs opacity-65 truncate mt-0.5">
                        {item.description}
                      </span>
                    )}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </>
            );

            if (item.external) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClass}
                >
                  {content}
                </a>
              );
            }

            return (
              <Link key={item.id} href={item.href} className={cardClass}>
                {content}
              </Link>
            );
          })}
        </nav>

        <footer className="text-center text-xs opacity-50 pt-4">
          {siteConfig.name} · /links
        </footer>
      </div>
    </main>
  );
}
