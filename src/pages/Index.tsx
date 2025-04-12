import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import ProductSection from "@/components/ProductSection";
import IndustriesSection from "@/components/IndustriesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import { BlogsSection } from "@/components/BlogsSection";
import Footer from "@/components/Footer";
import AISolutionsHero from "@/components/AISolutionsHero";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Napps.in | Enterprise Software & SaaS Solutions</title>
        <meta name="description" content="Napps provides enterprise software solutions including inventory management with POS, SaaS products, and digital transformation services for businesses of all sizes." />
        <meta name="keywords" content="inventory management, POS system, software development, SaaS, enterprise software, digital transformation, software solutions, web development, mobile apps" />
        <meta property="og:title" content="Napps.in | Enterprise Software & SaaS Solutions" />
        <meta property="og:description" content="Transform your business with strategic software solutions, inventory management systems and SaaS products from Napps.in" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://napps.in" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Napps.in | Enterprise Software & SaaS Solutions" />
        <meta name="twitter:description" content="Transform your business with strategic software solutions, inventory management systems and SaaS products from Napps.in" />
        <link rel="canonical" href="https://napps.in" />
      </Helmet>

      <div className="min-h-screen bg-dark">
        <main>
          <HeroSection />
          <StatsSection />
          <AISolutionsHero />
          <FeaturedProjects />
          <ServicesSection />
          <ProcessSection />
          <ProductSection />
          <IndustriesSection />
          <TestimonialsSection />
          <BlogsSection />
          <ContactSection />
        </main>
      </div>
    </>
  );
};

export default Index;
