import { Helmet, HelmetProvider } from 'react-helmet-async';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useScrollToTop } from "./hooks/useScrollToTop";
import { ScrollToTopLayout } from "./layouts/ScrollToTopLayout";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import ResetPassword from "./pages/ResetPassword";
import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminBlogs from "./pages/AdminBlogs";
import AdminProducts from "./pages/AdminProducts";
import AdminDemoWorks from "./pages/AdminDemoWorks";
import AdminTestimonials from "./pages/AdminTestimonials";
import AdminClients from "./pages/AdminClients";
import AdminContacts from "./pages/AdminContacts";
import SettingsPage from "./pages/SettingsPage";
import BlogForm from "./pages/admin/BlogForm";
import ProductForm from "./pages/admin/ProductForm";
import DemoWorkForm from "./pages/admin/DemoWorkForm";
import TestimonialForm from "./pages/admin/TestimonialForm";
import ClientForm from "./pages/admin/ClientForm";
import ContactResponse from "./pages/admin/ContactResponse";
import AdminForm from "./pages/admin/AdminForm";
import Blog from "./pages/Blog";
import Blogs from "./pages/Blogs";
import Company from "./pages/Company";
import AboutUs from "./pages/AboutUs";
import OurTeam from "./pages/OurTeam";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import WebDevelopment from "./pages/WebDevelopment";
import MobileApps from "./pages/MobileApps";
import CloudServices from "./pages/CloudServices";
import AISolutions from "./pages/AISolutions";
import Resources from "./pages/Resources";
import CaseStudies from "./pages/CaseStudies";
import FAQ from "./pages/FAQ";
import Support from "./pages/Support";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import CookiePolicy from "./pages/CookiePolicy";
import Security from "./pages/Security";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Products from "@/pages/Products";

//  import'./App.css'


const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <Helmet>
          <title>Napps.in - Enterprise Software Solutions</title>
          <meta name="description" content="Napps provides enterprise software solutions for businesses of all sizes." />
          <meta name="keywords" content="enterprise software, software development, SaaS, digital transformation, software solutions" />
          <meta property="og:title" content="Napps - Enterprise Software Solutions" />
          <meta property="og:description" content="Transform your business with strategic software solutions from Napps" />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://napps.in" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Napps.in - Enterprise Software Solutions" />
          <meta name="twitter:description" content="Transform your business with strategic software solutions from Napps" />
          <link rel="canonical" href="https://napps.in" />
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <link rel="mask-icon" href="/favicon.svg" color="#3E8B47" />
          <meta name="theme-color" content="#1A1A1A" />
          <style>{`
            body {
              padding-top: 84px;
            }
          `}</style>
        </Helmet>

        <Router>
          <ScrollToTopLayout>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/admin/reset-password" element={<ResetPassword />} />
                
                  {/* Admin routes */}
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="blogs" element={<AdminBlogs />} />
                    <Route path="blogs/new" element={<BlogForm />} />
                    <Route path="products" element={<AdminProducts />} />
                    <Route path="products/new" element={<ProductForm />} />
                    <Route path="demo-works" element={<AdminDemoWorks />} />
                    <Route path="demo-works/new" element={<DemoWorkForm />} />
                    <Route path="testimonials" element={<AdminTestimonials />} />
                    <Route path="testimonials/new" element={<TestimonialForm />} />
                    <Route path="clients" element={<AdminClients />} />
                    <Route path="clients/new" element={<ClientForm />} />
                    <Route path="contact-submissions" element={<AdminContacts />} />
                    <Route path="contact-submissions/:id" element={<ContactResponse />} />
                    <Route path="admins" element={<AdminUsers />} />
                    <Route path="admins/new" element={<AdminForm />} />
                    <Route path="settings" element={<SettingsPage />} />
                  </Route>
                
                  {/* Public routes */}
                  <Route path="/blogs" element={<Blogs />} />
                  <Route path="/blog/:id" element={<Blog />} />
                  <Route path="/company" element={<Company />} />
                  <Route path="/about" element={<AboutUs />} />
                  <Route path="/team" element={<OurTeam />} />
                  <Route path="/careers" element={<Careers />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/web-development" element={<WebDevelopment />} />
                  <Route path="/mobile-apps" element={<MobileApps />} />
                  <Route path="/cloud-services" element={<CloudServices />} />
                  <Route path="/ai-solutions" element={<AISolutions />} />
                  <Route path="/resources" element={<Resources />} />
                  <Route path="/case-studies" element={<CaseStudies />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/support" element={<Support />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/terms-of-service" element={<TermsOfService />} />
                  <Route path="/cookie-policy" element={<CookiePolicy />} />
                  <Route path="/security" element={<Security />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
            </TooltipProvider>
          </ScrollToTopLayout>
        </Router>
      </HelmetProvider>
    </QueryClientProvider>
  );
}

export default App;
