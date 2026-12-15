import { siteConfig } from './site';

export interface HubLinkItem {
  id: string;
  label: string;
  description?: string;
  href: string;
  icon: 'globe' | 'folder' | 'github' | 'linkedin' | 'instagram' | 'facebook' | 'youtube' | 'file' | 'mail' | 'message';
  external?: boolean;
  featured?: boolean;
}

export const hubLinks: HubLinkItem[] = [
  {
    id: 'portfolio',
    label: 'Portfólio Completo',
    description: 'Conheça minha trajetória, stack e serviços',
    href: '/',
    icon: 'globe',
    featured: true,
  },
  {
    id: 'projetos',
    label: 'Projetos em Destaque',
    description: 'Automação, interfaces web e sistemas',
    href: '/projetos',
    icon: 'folder',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    description: 'Experiência profissional e networking',
    href: siteConfig.social.linkedin,
    icon: 'linkedin',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    description: 'Repositórios, código e contribuições',
    href: siteConfig.social.github,
    icon: 'github',
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    description: '@jeffersonteles',
    href: 'https://www.instagram.com/',
    icon: 'instagram',
    external: true,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    description: 'Vídeos, projetos e demonstrações',
    href: 'https://www.youtube.com/',
    icon: 'youtube',
    external: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    description: 'Perfil e atualizações',
    href: 'https://www.facebook.com/',
    icon: 'facebook',
    external: true,
  },
  {
    id: 'resume',
    label: 'Currículo em PDF',
    description: 'Baixar versão atualizada',
    href: siteConfig.resumePath,
    icon: 'file',
    external: true,
  },
  {
    id: 'contact',
    label: 'Falar Comigo',
    description: 'Enviar mensagem direta pelo site',
    href: '/contact',
    icon: 'message',
  },
  {
    id: 'email',
    label: 'E-mail',
    description: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: 'mail',
    external: true,
  },
];
