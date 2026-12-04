import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, useSearchParams, Navigate } from "react-router-dom";
import { SubscriptionProvider } from "@/contexts/SubscriptionContext";
import { PrivacyProvider } from "@/contexts/PrivacyContext";
import { AuthProvider } from "@/hooks/useAuth";
import WaitlistLanding from "./waitlist/WaitlistLanding";
import ScoutPage from "./waitlist/pages/ScoutPage";
import ListPage from "./waitlist/pages/ListPage";
import CompassPage from "./waitlist/pages/CompassPage";
import ProfessionalsPage from "./waitlist/pages/ProfessionalsPage";
import CashBackPage from "./waitlist/pages/CashBackPage";
import AboutPage from "./waitlist/pages/AboutPage";
import ResourcesPage from "./waitlist/pages/ResourcesPage";
import ArticlePage from "./waitlist/pages/ArticlePage";
import GlossaryPage from "./waitlist/pages/GlossaryPage";
import AnalyzerPage from "./waitlist/pages/AnalyzerPage";
import MarketAnalysisPage from "./waitlist/pages/MarketAnalysisPage";
import RentVsBuyPage from "./waitlist/pages/RentVsBuyPage";
import Buyers from "./pages/Buyers";
import HomebuyingFinancialHealth from "./pages/HomebuyingFinancialHealth";
import HomebuyingResults from "./pages/HomebuyingResults";
import BuyersPrograms from "./pages/BuyersPrograms";
import TryItFree from "./pages/TryItFree";
import Welcome from "./pages/Welcome";
import News from "./pages/News";
import Auth from "./pages/Auth";
import ResetPassword from "./pages/ResetPassword";
import NotFound from "./pages/NotFound";
import SavedScenarios from "./pages/SavedScenarios";
import BuyersGuide from "./pages/guides/BuyersGuide";
import InvestorsGuide from "./pages/guides/InvestorsGuide";
import RealisticAffordability from "./pages/guides/RealisticAffordability";
import StateProgramsGuide from "./pages/guides/StateProgramsGuide";
import SmartBuyerStrategies from "./pages/guides/SmartBuyerStrategies";
import Onboarding from "./pages/Onboarding";
import DashboardRedirect from "./pages/DashboardRedirect";
import ClientDashboard from "./pages/dashboards/ClientDashboard";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import PropertySearch from "./pages/properties/PropertySearch";
import PropertyDetail from "./pages/properties/PropertyDetail";
import ClientPreferences from "./pages/dashboards/ClientPreferences";
import ClientSavedEstimates from "./pages/dashboards/ClientSavedEstimates";
import ClientSavedAnalyses from "./pages/dashboards/ClientSavedAnalyses";
import ProfileSettings from "./pages/settings/ProfileSettings";
import AccountSettings from "./pages/settings/AccountSettings";
import Trust from "./pages/Trust";
import Pricing from "./pages/Pricing";
import PaymentSuccess from "./pages/PaymentSuccess";
import { AIChatBot } from "./components/chat/AIChatBot";

// Market analysis needs a place; without one it goes back to the Analyzer search.
function AnalyzerMarketRoute() {
  const [params] = useSearchParams();
  if (!params.get("place")?.trim()) return <Navigate to="/analyzer" replace />;
  return <MarketAnalysisPage />;
}

// The waitlist marketing pages (Figma) have no chat bubble; every other page keeps it.
function ChatBotOffLanding() {
  const { pathname } = useLocation();
  const marketing = ["/", "/scout", "/list", "/compass", "/professionals", "/cash-back", "/equity", "/about"];
  return marketing.includes(pathname) || pathname.startsWith("/resources") || pathname.startsWith("/analyzer") ? null : <AIChatBot />;
}
import { GuidedTour } from "./components/onboarding/GuidedTour";

import HowItWorks from "./pages/HowItWorks";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <SubscriptionProvider>
          <PrivacyProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <ScrollToTop />
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<WaitlistLanding />} />
                <Route path="/buyers" element={<Buyers />} />
                <Route path="/homebuying-estimate/financial-health" element={<HomebuyingFinancialHealth />} />
                <Route path="/homebuying-estimate/results" element={<HomebuyingResults />} />
                <Route path="/buyers/programs" element={<BuyersPrograms />} />
                <Route path="/try-it-free" element={<TryItFree />} />
                <Route path="/welcome" element={<Welcome />} />
                <Route path="/resources" element={<ResourcesPage tab="blog" />} />
                <Route path="/resources/glossary" element={<GlossaryPage />} />
                <Route path="/resources/faq" element={<ResourcesPage tab="faq" />} />
                <Route path="/resources/:slug" element={<ArticlePage />} />
                <Route path="/list" element={<ListPage />} />
                <Route path="/compass" element={<CompassPage />} />
                <Route path="/professionals" element={<ProfessionalsPage />} />
                <Route path="/equity" element={<CashBackPage />} />
                <Route path="/cash-back" element={<CashBackPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/news" element={<News />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/analyzer" element={<AnalyzerPage />} />
                <Route path="/analyzer/market" element={<AnalyzerMarketRoute />} />
                <Route path="/analyzer/rent-vs-buy" element={<RentVsBuyPage />} />
                <Route path="/saved" element={<SavedScenarios />} />
                <Route path="/guides/buyers" element={<BuyersGuide />} />
                <Route path="/guides/investors" element={<InvestorsGuide />} />
                <Route path="/guides/realistic-affordability" element={<RealisticAffordability />} />
                <Route path="/guides/programs/:state" element={<StateProgramsGuide />} />
                <Route path="/guides/smart-buyer-strategies" element={<SmartBuyerStrategies />} />
                <Route path="/scout" element={<ScoutPage />} />
                <Route path="/how-it-works" element={<HowItWorks />} />

                <Route path="/onboarding" element={<Onboarding />} />
                

                {/* Protected dashboards */}
                <Route path="/dashboard" element={<DashboardRedirect />} />
                <Route
                  path="/dashboard/client"
                  element={
                    <ProtectedRoute>
                      <ClientDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/client/preferences"
                  element={
                    <ProtectedRoute>
                      <ClientPreferences />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/client/saved-estimates"
                  element={
                    <ProtectedRoute>
                      <ClientSavedEstimates />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/client/saved-analyses"
                  element={
                    <ProtectedRoute>
                      <ClientSavedAnalyses />
                    </ProtectedRoute>
                  }
                />

                {/* Settings pages */}
                <Route
                  path="/settings/profile"
                  element={
                    <ProtectedRoute>
                      <ProfileSettings />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/settings/account"
                  element={
                    <ProtectedRoute>
                      <AccountSettings />
                    </ProtectedRoute>
                  }
                />

                {/* Trust & security */}
                <Route path="/trust" element={<Trust />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/payment-success" element={<PaymentSuccess />} />

                {/* Property pages */}
                <Route path="/properties/search" element={<PropertySearch />} />
                <Route path="/properties/:id" element={<PropertyDetail />} />

                <Route path="*" element={<NotFound />} />
              </Routes>
              <ChatBotOffLanding />
              <GuidedTour />
            </BrowserRouter>
          </PrivacyProvider>
        </SubscriptionProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
