'use client';

import { useTranslations } from 'next-intl';
import { Award, Users, Heart, Zap } from 'lucide-react';
import ShineBorder from '@/components/ui/shine-border';

export default function AboutSection() {
  const t = useTranslations('about');

  const values = [
    {
      icon: Heart,
      title: 'Patient-Centered Care',
      description: 'Every treatment plan is tailored to your unique needs and goals',
    },
    {
      icon: Zap,
      title: 'Cutting-Edge Technology',
      description: 'We invest in the latest dental technology for precise, comfortable treatments',
    },
    {
      icon: Award,
      title: 'Excellence in Dentistry',
      description: 'Committed to the highest standards of dental care and continuous education',
    },
    {
      icon: Users,
      title: 'Family Atmosphere',
      description: 'We treat our patients like family in a warm, welcoming environment',
    },
  ];

  return (
    <section id="about" className="scroll-mt-16 py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">{t('title')}</h2>
          <p className="text-xl text-muted-foreground">
            {t('description')}
          </p>
        </div>

        {/* Bio Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-20">
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-muted">
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-muted-foreground">Doctor's Photo</p>
            </div>
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-bold">Meet Dr. Dov Ber</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Dr. Dov Ber brings over 15 years of expertise in modern dentistry to Ramat Gan.
                Graduating with honors from the prestigious Tel Aviv University School of Dental Medicine,
                he has dedicated his career to providing exceptional dental care.
              </p>
              <p>
                His passion for dentistry goes beyond just treating teeth – it's about creating
                beautiful, healthy smiles that last a lifetime. Dr. Ber believes in using the most
                advanced technology and materials available to ensure the best possible outcomes for his patients.
              </p>
              <p>
                Committed to continuous learning, Dr. Ber regularly attends international conferences
                and training programs to stay at the forefront of dental innovations. His gentle approach
                and attention to detail have earned him the trust of thousands of satisfied patients.
              </p>
            </div>
            <div className="pt-4">
              <h4 className="font-semibold mb-2">Specializations:</h4>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>Cosmetic Dentistry</li>
                <li>Dental Implants</li>
                <li>Advanced Restorative Dentistry</li>
                <li>Digital Smile Design</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold mb-8 text-center">Our Values</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-card border rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-semibold text-lg mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
