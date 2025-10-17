import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants/site';

export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('navigation');

  const navItems = [
    { href: '/', label: tNav('home') },
    { href: '/about', label: tNav('about') },
    { href: '/credentials', label: tNav('credentials') },
    { href: '/blog', label: tNav('blog') },
  ];

  return (
    <footer className="border-t bg-background">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold mb-4">{SITE_CONFIG.doctor}</h3>
            <p className="text-sm text-muted-foreground">
              {SITE_CONFIG.description}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">{t('phone')}</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>
                  {SITE_CONFIG.location.city}, {SITE_CONFIG.location.country}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{SITE_CONFIG.contact.email}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-4">{t('hours')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex justify-between">
                <span>Sunday - Thursday:</span>
                <span>{SITE_CONFIG.hours.sunday}</span>
              </li>
              <li className="flex justify-between">
                <span>Friday:</span>
                <span>{SITE_CONFIG.hours.friday}</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday:</span>
                <span>{SITE_CONFIG.hours.saturday}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. {t('rights')}.
          </p>
        </div>
      </div>
    </footer>
  );
}
