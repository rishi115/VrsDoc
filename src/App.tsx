import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import GettingStartedPage from "./pages/GettingStartedPage";
import PanelPage from "./pages/PanelPage";
import FeaturePage from "./pages/FeaturePage";
import ReleasesPage from "./pages/ReleasesPage";
import FAQsPage from "./pages/FAQsPage";
import DocsHomePage from "./pages/DocsHomePage";
import DocsViewPage from "./pages/DocsViewPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/getting-started" element={<GettingStartedPage />} />
          <Route path="/panels/:panelId" element={<PanelPage />} />
          <Route path="/panels/:panelId/features/:featureId" element={<FeaturePage />} />
          <Route path="/releases" element={<ReleasesPage />} />
          <Route path="/faqs" element={<FAQsPage />} />
          
          {/* Documentation Routes */}
          <Route path="/docs" element={<DocsHomePage />} />
          <Route path="/docs/:categoryId" element={<DocsViewPage />} />
          <Route path="/docs/:categoryId/*" element={<DocsViewPage />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
