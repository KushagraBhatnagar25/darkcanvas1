import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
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

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <BrowserRouter>
        <TooltipProvider>
          <Toaster />
          <Sonner />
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
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TooltipProvider>
      </BrowserRouter>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
