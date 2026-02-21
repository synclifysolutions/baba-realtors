import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import OurLayouts from "./pages/OurLayouts";
import LayoutDetail from "./pages/LayoutDetail";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import ScrollToTop from "./components/ScrollToTop";
import FloatingActions from "./components/FloatingActions";
import ScrollProgress from "./components/ScrollProgress";
import About from "./pages/About";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Preloader />
        <ScrollProgress />
        <Navbar />
        <Routes>
          <Route path="/"                 element={<Index />} />
          <Route path="/layouts"          element={<OurLayouts />} />
          <Route path="/layouts/:id"      element={<LayoutDetail />} />
          <Route path="/contact"          element={<Contact />} />
          <Route path="*"                 element={<NotFound />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <Footer />
        <FloatingActions />
        <ScrollToTop />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
