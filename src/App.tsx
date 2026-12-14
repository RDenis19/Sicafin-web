import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NewsPage } from './pages/NewsPage';
import { ProductPage } from './pages/ProductPage';
import { RegulatoryPage } from './pages/RegulatoryPage';
import { StatisticsPage } from './pages/StatisticsPage';
import { AboutPage, PartnersPage } from './pages/StoryPages';
import type { PageId } from './routes';

const pageComponents = {
  inicio: HomePage,
  producto: ProductPage,
  socios: PartnersPage,
  nosotros: AboutPage,
  novedades: NewsPage,
  estadisticas: StatisticsPage,
  normativa: RegulatoryPage,
  contacto: ContactPage,
};

export function App({ page }: { page: PageId }) {
  const Page = pageComponents[page];

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <SiteHeader page={page} />
      <main id="contenido" tabIndex={-1}><Page /></main>
      <SiteFooter page={page} />
    </>
  );
}
