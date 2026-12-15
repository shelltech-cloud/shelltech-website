// Locale routing helpers and UI string dictionaries (EN / PT-BR).
// Locales are path-prefixed (/en/..., /pt-br/...); routing is manual so the
// site stays fully static (GitHub Pages) — locale is derived from the URL.

export const locales = ['en', 'pt-br'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function localeFromPathname(pathname: string): Locale {
  return pathname.startsWith('/pt-br') ? 'pt-br' : 'en';
}

/** Same page, other locale. Falls back to the locale home when the path has no
 *  third segment (e.g. the root redirect page). */
export function swapLocaleInPath(pathname: string, to: Locale): string {
  const withoutTrailing = pathname.replace(/\/+$/, '') || '/';
  const segments = withoutTrailing.split('/').filter(Boolean);
  if (segments.length === 0) return `/${to}/`;
  if (segments.length === 1) return `/${to}/`;
  return `/${to}/${segments.slice(1).join('/')}/`;
}

/** Alternate-locale URLs for hreflang tags. */
export function localeHrefs(pathname: string, origin: string): Record<Locale, string> {
  return {
    en: origin + swapLocaleInPath(pathname || '/en/', 'en'),
    'pt-br': origin + swapLocaleInPath(pathname || '/en/', 'pt-br'),
  };
}

export const ui = {
  en: {
    langName: 'English',
    otherLangName: 'Português',
    otherLangCode: 'PT',
    langCode: 'EN',
    navServices: 'Services',
    navProjects: 'Projects',
    navAbout: 'About',
    navContact: 'Contact',
    navHire: 'Hire me',
    skipToContent: 'Skip to content',
    toggleMenu: 'Toggle menu',
    footerTagline:
      'Cloud & hosted services support, integration and automation. Contract work for teams that run serious workloads.',
    footerSite: 'Site',
    footerContact: 'Get in touch',
    footerBuilt: 'Built with Astro & Tailwind CSS.',
    heroEyebrow: 'Cloud & Infrastructure Engineering',
    heroHeadline: 'Your stack should just work.',
    heroBody:
      'I keep the cloud and hosted services small teams depend on running — support, integration and automation, done by the person you actually talk to. Contract work, senior output, no agency overhead.',
    heroCtaPrimary: 'Start a conversation',
    heroCtaSecondary: 'See what I do',
    servicesTitle: 'Services',
    servicesIntro:
      'Deep, hands-on support across the cloud, identity and service-desk stack — scoped to what your team actually needs.',
    servicesLink: 'Service details & engagement models →',
    projectsTitle: 'Selected work',
    projectsLink: 'All projects →',
    projectsAllTitle: 'Projects',
    projectsEmpty: 'No published case studies yet — the first ones are in the works.',
    aboutTitle: 'About',
    contactTitle: 'Contact',
    ctaTitle: 'Have an infrastructure problem?',
    ctaBody:
      "Tell me what's slow, fragile or expensive. You'll get an honest assessment and a concrete plan — often the same week.",
    ctaButton: 'Get in touch',
    notFoundTitle: 'Page not found',
    notFoundHeading: 'This page moved or never existed.',
    notFoundBody:
      "The link is broken, but the infrastructure isn't. Try the homepage or the services overview.",
    notFoundHome: 'Homepage',
    notFoundServices: 'Services',
    langRedirectTitle: 'Shelltech — Cloud & Infrastructure Engineering',
    langRedirectBody: 'Choose your language / Escolha seu idioma:',
    langRedirectEn: 'English',
    langRedirectPt: 'Português (Brasil)',
  },
  'pt-br': {
    langName: 'Português',
    otherLangName: 'English',
    otherLangCode: 'EN',
    langCode: 'PT',
    navServices: 'Serviços',
    navProjects: 'Projetos',
    navAbout: 'Sobre',
    navContact: 'Contato',
    navHire: 'Fale comigo',
    skipToContent: 'Ir para o conteúdo',
    toggleMenu: 'Abrir menu',
    footerTagline:
      'Suporte, integração e automação para serviços em nuvem e hospedados. Trabalho por contrato para equipes que operam cargas sérias.',
    footerSite: 'Site',
    footerContact: 'Contato',
    footerBuilt: 'Feito com Astro & Tailwind CSS.',
    heroEyebrow: 'Engenharia de Nuvem & Infraestrutura',
    heroHeadline: 'Sua operação simplesmente funciona.',
    heroBody:
      'Mantenho os serviços em nuvem e hospedados dos quais pequenas equipes dependem funcionando — suporte, integração e automação, feitos pela pessoa com quem você realmente fala. Trabalho por contrato, entrega sênior, sem intermediários.',
    heroCtaPrimary: 'Iniciar uma conversa',
    heroCtaSecondary: 'Ver o que faço',
    servicesTitle: 'Serviços',
    servicesIntro:
      'Suporte prático e profundo em nuvem, identidade e service desk — dimensionado para o que sua equipe realmente precisa.',
    servicesLink: 'Detalhes dos serviços e modelos de contrato →',
    projectsTitle: 'Trabalhos selecionados',
    projectsLink: 'Todos os projetos →',
    projectsAllTitle: 'Projetos',
    projectsEmpty: 'Nenhum case publicado ainda — os primeiros estão a caminho.',
    aboutTitle: 'Sobre',
    contactTitle: 'Contato',
    ctaTitle: 'Tem um problema de infraestrutura?',
    ctaBody:
      'Conte o que está lento, frágil ou caro. Você recebe uma avaliação honesta e um plano concreto — muitas vezes na mesma semana.',
    ctaButton: 'Entre em contato',
    notFoundTitle: 'Página não encontrada',
    notFoundHeading: 'Esta página mudou ou nunca existiu.',
    notFoundBody:
      'O link está quebrado, mas a infraestrutura não. Tente a página inicial ou a visão geral de serviços.',
    notFoundHome: 'Página inicial',
    notFoundServices: 'Serviços',
    langRedirectTitle: 'Shelltech — Engenharia de Nuvem & Infraestrutura',
    langRedirectBody: 'Escolha seu idioma / Choose your language:',
    langRedirectEn: 'English',
    langRedirectPt: 'Português (Brasil)',
  },
};

export function t(locale: Locale) {
  return ui[locale];
}