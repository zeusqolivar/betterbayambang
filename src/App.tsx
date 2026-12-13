import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import BudgetPage from './pages/BudgetPage';
import GovernmentPage from './pages/GovernmentPage';
import OrdinancesPage from './pages/OrdinancesPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import SearchPage from './pages/SearchPage';
import { AboutPage, NotFoundPage, SitemapPage, StatisticsPage, TourismPage, TransparencyHubPage } from './pages/InfoPages';
import { BarangayDetailPage, DepartmentDetailPage, IssuanceDetailPage, ProjectDetailPage, ServiceDetailPage } from './pages/DetailPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/government" element={<GovernmentPage />} />
          <Route path="/government/elected-officials" element={<GovernmentPage />} />
          <Route path="/government/departments" element={<GovernmentPage />} />
          <Route path="/government/departments/:slug" element={<DepartmentDetailPage />} />
          <Route path="/government/barangays" element={<GovernmentPage />} />
          <Route path="/government/barangays/:slug" element={<BarangayDetailPage />} />
          <Route path="/transparency" element={<TransparencyHubPage />} />
          <Route path="/transparency/financial" element={<BudgetPage />} />
          <Route path="/transparency/procurement" element={<BudgetPage />} />
          <Route path="/transparency/infrastructure" element={<ProjectsPage />} />
          <Route path="/transparency/infrastructure/:slug" element={<ProjectDetailPage />} />
          <Route path="/openlgu" element={<OrdinancesPage />} />
          <Route path="/openlgu/:slug" element={<IssuanceDetailPage />} />
          <Route path="/statistics" element={<StatisticsPage section="demographics" />} />
          <Route path="/statistics/competitiveness" element={<StatisticsPage section="competitiveness" />} />
          <Route path="/statistics/municipal-income" element={<StatisticsPage section="income" />} />
          <Route path="/tourism" element={<TourismPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/sitemap" element={<SitemapPage />} />
          <Route path="/budget" element={<Navigate to="/transparency/financial" replace />} />
          <Route path="/ordinances" element={<Navigate to="/openlgu" replace />} />
          <Route path="/projects" element={<Navigate to="/transparency/infrastructure" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
