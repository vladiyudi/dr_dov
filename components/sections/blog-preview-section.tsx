'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import RippleButton from '@/components/ui/ripple-button';
import { Calendar, ArrowRight } from 'lucide-react';

// Mock blog posts - will be replaced with actual MDX posts
const mockBlogPosts = [
  {
    slug: 'dental-hygiene-tips',
    title: '10 Essential Dental Hygiene Tips for a Healthy Smile',
    description: 'Learn the best practices for maintaining optimal oral health at home.',
    date: '2024-10-15',
    image: null,
  },
  {
    slug: 'dental-implants-guide',
    title: 'Complete Guide to Dental Implants: What You Need to Know',
    description: 'Everything you need to know about dental implants, from procedure to recovery.',
    date: '2024-10-10',
    image: null,
  },
  {
    slug: 'teeth-whitening-options',
    title: 'Professional vs. At-Home Teeth Whitening: Which is Right for You?',
    description: 'Compare different teeth whitening methods and find the best option for your smile.',
    date: '2024-10-05',
    image: null,
  },
];

export default function BlogPreviewSection() {
  const t = useTranslations('blog');

  return (
    <section id="blog" className="scroll-mt-16 py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">{t('title')}</h2>
          <p className="text-xl text-muted-foreground">
            {t('description')}
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-10">
          {mockBlogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group"
            >
              <article className="bg-card border rounded-lg overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
                <div className="aspect-[16/9] bg-muted flex items-center justify-center">
                  <p className="text-muted-foreground text-sm">Blog Image</p>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar className="h-4 w-4" />
                    <time>{new Date(post.date).toLocaleDateString()}</time>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-1">
                    {post.description}
                  </p>
                  <div className="flex items-center gap-2 text-primary font-medium text-sm">
                    {t('readMore')}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link href="/blog">
            <RippleButton className="text-base px-8 py-2 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors">
              View All Articles
              <ArrowRight className="ml-2 h-5 w-5" />
            </RippleButton>
          </Link>
        </div>
      </div>
    </section>
  );
}
