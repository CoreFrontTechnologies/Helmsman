import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ApproachPage } from './pages/ApproachPage';
import { WorkPage } from './pages/WorkPage';
import { InsightsOverviewPage } from './pages/InsightsOverviewPage';
import { InsightArticlePage } from './pages/InsightArticlePage';
import { AboutPage } from './pages/AboutPage';
import { FaqsPage } from './pages/FaqsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyLegalPage } from './pages/PrivacyLegalPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesOverviewPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/approach" element={<ApproachPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/insights" element={<InsightsOverviewPage />} />
          <Route path="/insights/:slug" element={<InsightArticlePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faqs" element={<FaqsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-and-legal" element={<PrivacyLegalPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
