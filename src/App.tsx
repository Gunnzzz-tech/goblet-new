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
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './lib/auth-context';
import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';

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

    // Update document title based on route (optional)
    const updateTitle = () => {
      let pageTitle = 'Job Portal';

      switch (location.pathname) {
        case '/':
          pageTitle = 'Job Listings | Job Portal';
          break;
        case '/about-us':
          pageTitle = 'About Us | Job Portal';
          break;
        case '/pricing':
          pageTitle = 'Pricing | Job Portal';
          break;
        case '/contact':
          pageTitle = 'Contact Us | Job Portal';
          break;
        case '/refer':
          pageTitle = 'Refer & Earn | Job Portal';
          break;
        case '/employer/dashboard':
          pageTitle = 'Employer Dashboard | Job Portal';
          break;
        default:
          if (location.pathname.startsWith('/jobs/')) {
            pageTitle = 'Job Details | Job Portal';
          } else if (location.pathname.startsWith('/blog')) {
            pageTitle = 'Blog | Job Portal';
          }
      }

      document.title = pageTitle;
    };

    updateTitle();
  }, [location]);

  return null; // This component doesn't render anything
}

function App() {
  return (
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
              <Route path="pricing" element={<PricingPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="refer" element={<ReferAndEarn />} />
              <Route path="employer/dashboard" element={<EmployerDashboard />} />
              <Route path="blog" element={<BlogListing />} />
              <Route path="blog/:slug" element={<BlogPost />} />
            </Route>
            <Route path="/auth/callback" element={<AuthCallback />} />
          </Routes>
        </div>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;