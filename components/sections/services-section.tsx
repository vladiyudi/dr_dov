import { useTranslations } from 'next-intl';
import { BentoGrid, BentoCard } from '@/components/ui/bento-grid';
import { Smile, Shield, Zap, Award, Heart, Sparkles } from 'lucide-react';

const services = [
  {
    Icon: Smile,
    name: 'Cosmetic Dentistry',
    description: 'Transform your smile with veneers, whitening, and aesthetic treatments',
    href: '/services/cosmetic',
    cta: 'Learn More',
    className: 'col-span-1 md:col-span-2',
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20" />
    ),
  },
  {
    Icon: Shield,
    name: 'Preventive Care',
    description: 'Regular checkups and cleanings to maintain optimal oral health',
    href: '/services/preventive',
    cta: 'Book Now',
    className: 'col-span-1',
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20" />
    ),
  },
  {
    Icon: Zap,
    name: 'Emergency Care',
    description: 'Immediate treatment for dental emergencies',
    href: '/services/emergency',
    cta: 'Contact Us',
    className: 'col-span-1',
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-orange-500/20" />
    ),
  },
  {
    Icon: Award,
    name: 'Implants & Restorations',
    description: 'Advanced implant solutions using the latest technology',
    href: '/services/implants',
    cta: 'Explore',
    className: 'col-span-1 md:col-span-2',
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20" />
    ),
  },
  {
    Icon: Heart,
    name: 'Pediatric Dentistry',
    description: 'Gentle care for your children dental health',
    href: '/services/pediatric',
    cta: 'Learn More',
    className: 'col-span-1',
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-rose-500/20" />
    ),
  },
  {
    Icon: Sparkles,
    name: 'Advanced Technology',
    description: 'State-of-the-art equipment for precise treatments',
    href: '/technology',
    cta: 'Discover',
    className: 'col-span-1',
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-yellow-500/20" />
    ),
  },
];

export default function ServicesSection() {
  const t = useTranslations('services');

  return (
    <section id="services" className="scroll-mt-16 py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">{t('title')}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('description')}
          </p>
        </div>

        <BentoGrid>
          {services.map((service) => (
            <BentoCard key={service.name} {...service} />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
