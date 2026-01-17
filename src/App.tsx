import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/Landing';
import JobListing from './components/JobListing';
import JobDetails from './components/JobDetails';
import PricingPage from './pages/Pricing';
import ContactPage from './pages/Contact';
import EmployerDashboard from './pages/EmployerDashboard';
import ReferAndEarn from './pages/ReferAndEarn';
import AuthCallback from './components/AuthCallback';
import BlogListing from './pages/BlogListing';
import BlogPost from './pages/BlogPost';
import PostJob from './pages/PostJob'; // Import the new page
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CookiePolicy from './pages/CookiePolicy';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './lib/auth-context';
import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { HelmetProvider } from 'react-helmet-async';

const queryClient = new QueryClient();

// GTM Pageview Tracker Component
function GTMPageViewTracker() {
  const location = useLocation();

  useEffect(() => {
    // Send pageview to GTM when route changes
    if (window.dataLayer) {
      window.dataLayer.push({
        event: 'pageview',
        page: {
          url: location.pathname + location.search + location.hash,
          title: document.title,
        },
      });
    }
  }, [location]);

  return null;
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <div className="min-h-screen bg-background">
            {/* GTM Pageview Tracker */}
            <GTMPageViewTracker />
            <Analytics />

            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<JobListing />} />
                <Route path="jobs" element={<JobListing />} />
                <Route path="about-us" element={<LandingPage />} />
                <Route path="jobs/:slug" element={<JobDetails />} />
                {/* <Route path="pricing" element={<PricingPage />} /> */}
                <Route path="contact" element={<ContactPage />} />
                <Route path="refer" element={<ReferAndEarn />} />
                <Route path="employer/dashboard" element={<EmployerDashboard />} />
                <Route path="blog" element={<BlogListing />} />
                <Route path="blog/:slug" element={<BlogPost />} />
                <Route path="post-job" element={<PostJob />} />
                <Route path="terms-of-service" element={<TermsOfService />} />
                <Route path="privacy-policy" element={<PrivacyPolicy />} />
                <Route path="cookie-policy" element={<CookiePolicy />} />
              </Route>
              <Route path="/auth/callback" element={<AuthCallback />} />
            </Routes>
          </div>
        </AuthProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
