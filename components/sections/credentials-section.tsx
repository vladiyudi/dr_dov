'use client';

import { useTranslations } from 'next-intl';
import { GraduationCap, Award, Verified, BookOpen } from 'lucide-react';
import ShineBorder from '@/components/ui/shine-border';

export default function CredentialsSection() {
  const t = useTranslations('credentials');

  const credentials = [
    {
      id: '1',
      type: 'degree',
      title: 'Doctor of Dental Medicine (DMD)',
      institution: 'Tel Aviv University',
      year: '2008',
      description: 'Graduated with honors',
    },
    {
      id: '2',
      type: 'certification',
      title: 'Advanced Implantology Certification',
      institution: 'International Congress of Oral Implantologists',
      year: '2012',
    },
    {
      id: '3',
      type: 'certification',
      title: 'Cosmetic Dentistry Certification',
      institution: 'American Academy of Cosmetic Dentistry',
      year: '2014',
    },
    {
      id: '4',
      type: 'certification',
      title: 'Digital Dentistry & CAD/CAM',
      institution: 'European Association of Dental Technology',
      year: '2018',
    },
  ];

  const education = [
    {
      year: '2020-Present',
      title: 'Continuing Education',
      description: 'Regular attendance at international dental conferences and workshops',
    },
    {
      year: '2016',
      title: 'Advanced Periodontics Course',
      description: 'Specialized training in advanced gum disease treatment',
    },
    {
      year: '2010',
      title: 'Residency Program',
      description: 'Advanced General Dentistry, Rabin Medical Center',
    },
  ];

  const memberships = [
    'Israeli Dental Association',
    'International Congress of Oral Implantologists',
    'American Academy of Cosmetic Dentistry',
    'European Association of Dental Technology',
  ];

  return (
    <section id="credentials" className="scroll-mt-16 py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">{t('title')}</h2>
          <p className="text-xl text-muted-foreground">
            {t('description')}
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold mb-8 text-center">Degrees & Certifications</h3>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {credentials.map((credential) => (
              <ShineBorder
                key={credential.id}
                borderRadius={12}
                borderWidth={1.5}
                duration={14}
                color={["#8B5CF6", "#EC4899", "#EF4444", "#F59E0B", "#10B981", "#3B82F6"]}
                className="bg-card p-6 hover:shadow-lg transition-shadow w-full"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    {credential.type === 'degree' ? (
                      <GraduationCap className="h-6 w-6 text-primary" />
                    ) : (
                      <Verified className="h-6 w-6 text-primary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg mb-1">{credential.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      {credential.institution}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Award className="h-3 w-3" />
                      <span>{credential.year}</span>
                    </div>
                    {credential.description && (
                      <p className="mt-2 text-sm text-muted-foreground italic">
                        {credential.description}
                      </p>
                    )}
                  </div>
                </div>
              </ShineBorder>
            ))}
          </div>
        </div>

        {/* Education Timeline */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold mb-12 text-center">Continuing Education</h3>
          <div className="max-w-3xl mx-auto space-y-6">
            {education.map((item, index) => (
              <div
                key={index}
                className="flex gap-4 bg-card border rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex-shrink-0 w-24 text-sm font-semibold text-primary">
                  {item.year}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Memberships */}
        <div>
          <h3 className="text-3xl font-bold mb-8 text-center">Professional Memberships</h3>
          <div className="max-w-2xl mx-auto grid sm:grid-cols-2 gap-4">
            {memberships.map((membership, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-card border rounded-lg p-4"
              >
                <BookOpen className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-sm">{membership}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
