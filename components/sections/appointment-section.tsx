'use client';

import { useTranslations } from 'next-intl';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants/site';
import AppointmentForm from '@/components/features/appointment-form';
import ShineBorder from '@/components/ui/shine-border';

export default function AppointmentSection() {
  const t = useTranslations('appointment');
  const tFooter = useTranslations('footer');

  return (
    <section id="contact" className="scroll-mt-16 py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">{t('title')}</h2>
          <p className="text-xl text-muted-foreground">
            {t('description')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{tFooter('address')}</h4>
                    <p className="text-muted-foreground">
                      {SITE_CONFIG.location.address || 'Ramat Gan, Israel'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{tFooter('phone')}</h4>
                    <p className="text-muted-foreground">{SITE_CONFIG.contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{tFooter('email')}</h4>
                    <p className="text-muted-foreground">{SITE_CONFIG.contact.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">{tFooter('hours')}</h4>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>Sunday - Thursday: {SITE_CONFIG.hours.sunday}</p>
                      <p>Friday: {SITE_CONFIG.hours.friday}</p>
                      <p>Saturday: {SITE_CONFIG.hours.saturday}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border">
              <p className="text-muted-foreground">Map Location</p>
            </div>
          </div>

          {/* Appointment Form */}
          <ShineBorder
            borderRadius={12}
            borderWidth={2}
            duration={14}
            color={["#8B5CF6", "#EC4899", "#EF4444", "#F59E0B", "#10B981", "#3B82F6"]}
            className="bg-card p-8 shadow-sm w-full"
          >
            <h3 className="text-2xl font-bold mb-6">Book an Appointment</h3>
            <AppointmentForm />
          </ShineBorder>
        </div>
      </div>
    </section>
  );
}
