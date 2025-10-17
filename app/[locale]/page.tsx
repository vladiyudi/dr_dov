import HeroSection from '@/components/sections/hero-section';
import AboutSection from '@/components/sections/about-section';
import ServicesSection from '@/components/sections/services-section';
import CredentialsSection from '@/components/sections/credentials-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import BlogPreviewSection from '@/components/sections/blog-preview-section';
import AppointmentSection from '@/components/sections/appointment-section';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <CredentialsSection />
      <TestimonialsSection />
      <BlogPreviewSection />
      <AppointmentSection />
    </div>
  );
}
