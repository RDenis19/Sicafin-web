export const pages = {
  "inicio": "",
  "producto": "producto",
  "socios": "socios",
  "nosotros": "nosotros",
  "novedades": "novedades",
  "estadisticas": "estadisticas",
  "normativa": "marco-regulatorio",
  "contacto": "contacto"
} as const;

export type PageId = keyof typeof pages;

export function isPageId(value: unknown): value is PageId {
  return typeof value === 'string' && Object.hasOwn(pages, value);
}

export function pageHref(from: PageId, to: PageId, fragment?: string) {
  const root = pages[from] ? '../' : './';
  const target = pages[to] ? `${pages[to]}/` : '';
  return `${root}${target}${fragment ? `#${fragment}` : ''}`;
}

export function mediaHref(page: PageId, filename: string) {
  return `${pageHref(page, 'inicio')}media/${filename}`;
}

export function docHref(page: PageId, filename: string) {
  return `${pageHref(page, 'inicio')}docs/${filename}`;
}
