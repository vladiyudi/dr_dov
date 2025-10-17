import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Calendar, ArrowLeft, User } from 'lucide-react';
import { notFound } from 'next/navigation';

// Mock blog post data
const blogPosts: Record<string, any> = {
  'dental-hygiene-tips': {
    title: '10 Essential Dental Hygiene Tips for a Healthy Smile',
    description: 'Learn the best practices for maintaining optimal oral health at home.',
    date: '2024-10-15',
    author: 'Dr. Dov Ber',
    category: 'Prevention',
    content: `
# 10 Essential Dental Hygiene Tips for a Healthy Smile

Maintaining good oral hygiene is crucial for overall health and well-being. Here are ten essential tips to keep your smile healthy and bright.

## 1. Brush Twice Daily

Brush your teeth for at least two minutes, twice a day, using fluoride toothpaste. Make sure to brush all surfaces of your teeth - front, back, and chewing surfaces.

## 2. Don't Forget to Floss

Flossing daily removes plaque and food particles from between your teeth and under the gumline where your toothbrush can't reach.

## 3. Use Mouthwash

An antibacterial mouthwash can help reduce plaque, prevent or reduce gingivitis, and freshen breath.

## 4. Replace Your Toothbrush Regularly

Change your toothbrush every 3-4 months, or sooner if the bristles are frayed. A worn toothbrush won't clean your teeth effectively.

## 5. Watch Your Diet

Limit sugary and acidic foods and drinks. When you do consume them, brush your teeth afterward or rinse with water.

## 6. Stay Hydrated

Drinking water throughout the day helps wash away food particles and keeps your mouth moist, reducing the risk of cavities.

## 7. Visit Your Dentist Regularly

Schedule professional cleanings and check-ups at least twice a year to catch any issues early.

## 8. Don't Use Your Teeth as Tools

Avoid using your teeth to open packages, crack nuts, or hold objects. This can cause chips, cracks, or other damage.

## 9. Consider a Mouthguard

If you grind your teeth at night or play contact sports, a mouthguard can protect your teeth from damage.

## 10. Pay Attention to Warning Signs

Don't ignore bleeding gums, persistent bad breath, or tooth sensitivity. These could be signs of underlying issues that need professional attention.

## Conclusion

Following these simple tips can help you maintain excellent oral health for life. Remember, prevention is always better than treatment!

If you have any questions about your oral health, don't hesitate to schedule an appointment with our office.
    `,
  },
  'dental-implants-guide': {
    title: 'Complete Guide to Dental Implants',
    description: 'Everything you need to know about dental implants.',
    date: '2024-10-10',
    author: 'Dr. Dov Ber',
    category: 'Implants',
    content: '# Complete Guide to Dental Implants\n\nDental implants are a popular and effective solution for replacing missing teeth...',
  },
  'teeth-whitening-options': {
    title: 'Professional vs. At-Home Teeth Whitening',
    description: 'Compare different teeth whitening methods.',
    date: '2024-10-05',
    author: 'Dr. Dov Ber',
    category: 'Cosmetic',
    content: '# Professional vs. At-Home Teeth Whitening\n\nAchieving a brighter smile is a common goal...',
  },
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts[slug];

  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col py-20">
      <div className="container mx-auto px-4">
        <article className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link href="/blog">
            <Button variant="ghost" className="mb-8">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Button>
          </Link>

          {/* Header */}
          <header className="mb-8">
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <time>{new Date(post.date).toLocaleDateString()}</time>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{post.author}</span>
              </div>
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs">
                {post.category}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">{post.title}</h1>
            <p className="text-xl text-muted-foreground">{post.description}</p>
          </header>

          {/* Featured Image */}
          <div className="aspect-[21/9] bg-muted rounded-lg mb-8 flex items-center justify-center">
            <p className="text-muted-foreground">Featured Image</p>
          </div>

          {/* Content */}
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <div dangerouslySetInnerHTML={{ __html: post.content.split('\n').map((line: string) => `<p>${line}</p>`).join('') }} />
          </div>

          {/* Footer CTA */}
          <div className="mt-12 p-8 bg-muted/50 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Schedule an Appointment?</h3>
            <p className="text-muted-foreground mb-6">
              Contact us today to discuss your dental health needs
            </p>
            <Link href="/#contact">
              <Button size="lg">
                Book an Appointment
              </Button>
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug,
  }));
}
