import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { AppRoute, Navbar } from './components/Navbar';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { MARKETING_SERVICES, MarketingService } from './data/agencyData';
import { AboutPage } from './pages/AboutPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { PricingPage } from './pages/PricingPage';
import { ServicesPage } from './pages/ServicesPage';

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/services',
  '/work',
  '/about',
  '/insights',
  '/pricing',
  '/contact',
];

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'RYN Marketing Agency — Digital Marketing, Video & Growth Agency India',
  '/services': 'Services — RYN Marketing Agency India',
  '/work': 'Case Studies — RYN Marketing Agency India',
  '/about': 'About Us — RYN Marketing Agency India',
  '/insights': 'Insights & Playbooks — RYN Marketing Agency India',
  '/pricing': 'INR Pricing & Plans — RYN Marketing Agency India',
  '/contact': 'Contact Us — RYN Marketing Agency India',
};

function normalizePath(pathname: string): AppRoute {
  const cleaned = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return VALID_ROUTES.includes(cleaned as AppRoute)
    ? (cleaned as AppRoute)
    : '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<AppRoute>(() =>
    normalizePath(window.location.pathname)
  );
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    'lead-generation',
    'ugc-ad-creation',
  ]);
  const [inspectedService, setInspectedService] =
    useState<MarketingService | null>(null);

  const navigate = useCallback((path: AppRoute) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentPath];
  }, [currentPath]);

  const handleToggleServiceInBrief = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleApplyCaseScope = (serviceNames: string[]) => {
    const matchedIds = MARKETING_SERVICES.filter((s) =>
      serviceNames.includes(s.title)
    ).map((s) => s.id);

    if (matchedIds.length > 0) {
      setSelectedServiceIds(matchedIds);
    }
    navigate('/contact');
  };

  const handleSelectModelAndContact = (modelId: string) => {
    if (modelId === 'growth-starter') {
      setSelectedServiceIds([
        'social-media-management',
        'content-creation',
        'graphic-design',
      ]);
    } else if (modelId === 'full-funnel') {
      setSelectedServiceIds([
        'lead-generation',
        'landing-pages-creation',
        'video-shoot-editing',
        'ugc-ad-creation',
        'ai-video-creation',
      ]);
    } else if (modelId === 'scale-partner') {
      setSelectedServiceIds(MARKETING_SERVICES.map((s) => s.id));
    }
    navigate('/contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFB] text-[#0B0D12]">
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">
        {currentPath === '/' && <HomePage onNavigate={navigate} />}

        {currentPath === '/services' && (
          <ServicesPage
            selectedServiceIds={selectedServiceIds}
            onToggleServiceInBrief={handleToggleServiceInBrief}
            onInspectService={(service) => setInspectedService(service)}
            onNavigate={navigate}
          />
        )}

        {currentPath === '/work' && (
          <CaseStudiesPage
            onApplyCaseScope={handleApplyCaseScope}
            onNavigate={navigate}
          />
        )}

        {currentPath === '/about' && <AboutPage onNavigate={navigate} />}

        {currentPath === '/insights' && <InsightsPage onNavigate={navigate} />}

        {currentPath === '/pricing' && (
          <PricingPage
            onSelectModelAndContact={handleSelectModelAndContact}
            onNavigate={navigate}
          />
        )}

        {currentPath === '/contact' && (
          <ContactPage
            selectedServiceIds={selectedServiceIds}
            onToggleServiceInBrief={handleToggleServiceInBrief}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <ServiceDetailModal
        service={inspectedService}
        isSelected={
          inspectedService ? selectedServiceIds.includes(inspectedService.id) : false
        }
        onClose={() => setInspectedService(null)}
        onToggleServiceInBrief={handleToggleServiceInBrief}
        onProceedToBrief={() => {
          setInspectedService(null);
          navigate('/contact');
        }}
      />
    </div>
  );
}
