import { renderToString } from 'react-dom/server';
import { App } from './App';
import { pages, type PageId } from './routes';

export function renderPages() {
  return Object.entries(pages).map(([page, route]) => ({
    page,
    filename: route ? `${route}/index.html` : 'index.html',
    html: renderToString(<App page={page as PageId} />),
  }));
}
