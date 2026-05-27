import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from '../layouts/Layout';
import { LandingPage } from '../features/landing/LandingPage';
import { SpendAuditForm } from '../features/audit/SpendAuditForm';
import { ResultsDashboard } from '../features/dashboard/ResultsDashboard';

export const AppRoutes: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/audit" element={<SpendAuditForm />} />
        <Route path="/dashboard/:slug" element={<ResultsDashboard />} />
        <Route path="/share/:slug" element={<ResultsDashboard />} />
        
        {/* Fallback route */}
        <Route
          path="*"
          element={
            <div className="max-w-md mx-auto text-center py-20 space-y-4">
              <h2 className="text-3xl font-display font-extrabold text-slate-800">404</h2>
              <p className="text-slate-500">Page not found.</p>
              <Link to="/" className="btn-primary inline-flex mt-4">
                Back to Home
              </Link>
            </div>
          }
        />
      </Routes>
    </Layout>
  );
};

// Inline Link helper to avoid circular route imports
import { Link as RouterLink } from 'react-router-dom';
const Link = RouterLink;
