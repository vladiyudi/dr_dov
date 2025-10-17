'use client';

import { useTranslations } from 'next-intl';
import { Star } from 'lucide-react';
import ShineBorder from '@/components/ui/shine-border';

const testimonials = [
  {
    id: '1',
    name: 'Sarah Cohen',
    text: 'Dr. Dov Ber completely transformed my smile! The professionalism and care I received were exceptional. Highly recommend!',
    rating: 5,
  },
  {
    id: '2',
    name: 'David Levi',
    text: 'The modern equipment and painless procedures made my dental implant experience so much better than expected.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Rachel Green',
    text: 'As someone who was afraid of dentists, Dr. Dov Ber made me feel comfortable and explained everything clearly.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const t = useTranslations('testimonials');

  return (
    <section id="testimonials" className="scroll-mt-16 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">{t('title')}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <ShineBorder
              key={testimonial.id}
              borderRadius={12}
              borderWidth={1.5}
              duration={14}
              color={["#8B5CF6", "#EC4899", "#EF4444", "#F59E0B", "#10B981", "#3B82F6"]}
              className="bg-card p-6 hover:shadow-md transition-shadow w-full"
            >
              <div className="flex mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">{testimonial.text}</p>
              <div className="font-semibold">{testimonial.name}</div>
            </ShineBorder>
          ))}
        </div>
      </div>
    </section>
  );
}
