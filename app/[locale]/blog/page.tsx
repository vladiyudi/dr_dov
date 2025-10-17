import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Mock blog posts - in production, fetch from file system or CMS
const blogPosts = [
  {
    slug: 'dental-hygiene-tips',
    title: '10 Essential Dental Hygiene Tips for a Healthy Smile',
    description: 'Learn the best practices for maintaining optimal oral health at home with our comprehensive guide to dental hygiene.',
    date: '2024-10-15',
    author: 'Dr. Dov Ber',
    image: null,
    category: 'Prevention',
  },
  {
    slug: 'dental-implants-guide',
    title: 'Complete Guide to Dental Implants: What You Need to Know',
    description: 'Everything you need to know about dental implants, from the initial procedure to long-term care and recovery.',
    date: '2024-10-10',
    author: 'Dr. Dov Ber',
    image: null,
    category: 'Implants',
  },
  {
    slug: 'teeth-whitening-options',
    title: 'Professional vs. At-Home Teeth Whitening: Which is Right for You?',
    description: 'Compare different teeth whitening methods and discover the best option for achieving your perfect smile.',
    date: '2024-10-05',
    author: 'Dr. Dov Ber',
    image: null,
    category: 'Cosmetic',
  },
  {
    slug: 'children-dental-care',
    title: 'Dental Care for Children: A Parent\'s Guide',
    description: 'Essential tips for maintaining your child\'s oral health from infancy through adolescence.',
    date: '2024-09-28',
    author: 'Dr. Dov Ber',
    image: null,
    category: 'Pediatric',
  },
  {
    slug: 'gum-disease-prevention',
    title: 'Understanding and Preventing Gum Disease',
    description: 'Learn about the causes, symptoms, and prevention strategies for maintaining healthy gums.',
    date: '2024-09-20',
    author: 'Dr. Dov Ber',
    image: null,
    category: 'Prevention',
  },
  {
    slug: 'modern-dental-technology',
    title: 'How Modern Technology is Revolutionizing Dentistry',
    description: 'Explore the latest technological advancements making dental treatments more comfortable and effective.',
    date: '2024-09-15',
    author: 'Dr. Dov Ber',
    image: null,
    category: 'Technology',
  },
];

export default function BlogPage() {
  const t = useTranslations('blog');

  return (
    <div className="flex flex-col py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">{t('title')}</h1>
          <p className="text-xl text-muted-foreground">
            {t('description')}
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {blogPosts.map((post) => (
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
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <time>{new Date(post.date).toLocaleDateString()}</time>
                    </div>
                    <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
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

        {/* Back to Home */}
        <div className="text-center mt-12">
          <Link href="/#blog">
            <Button variant="outline" size="lg">
              ← Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
