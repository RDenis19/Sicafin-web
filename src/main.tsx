import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { isPageId } from './routes';
import './styles.css';

const root = document.getElementById('root');
const page = root?.dataset.page;

if (root && isPageId(page)) {
  const app = <App page={page} />;
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
