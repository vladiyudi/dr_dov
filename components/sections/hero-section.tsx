'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import Particles from '@/components/ui/particles';
import AnimatedGradientText from '@/components/ui/animated-gradient-text';
import AnimatedShinyText from '@/components/ui/shiny-text';
import NumberTicker from '@/components/ui/number-ticker';
import RainbowButton from '@/components/ui/rainbow-button';
import RippleButton from '@/components/ui/ripple-button';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HeroSection() {
  const t = useTranslations('hero');

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-10"
      >
        <source
          src="https://res.cloudinary.com/dzdoelpvw/video/upload/v1760705785/Oct_17__1525_29s_202510171553_nx8i0_rl2gsd.mp4"
          type="video/mp4"
        />
      </video>

      {/* Particles Background */}
      <Particles
        className="absolute inset-0 z-0"
        quantity={100}
        ease={80}
        color="#C0C0C0"
        refresh={false}
      />

      {/* Gradient Overlay - ensures text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background z-0" />

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-16 text-center">
        <AnimatedGradientText className="mb-8">
          <Sparkles className="h-4 w-4 mr-2" />
          <span className="text-sm font-medium">
            {t('location')}
          </span>
          <ArrowRight className="ml-2 h-4 w-4" />
        </AnimatedGradientText>

        <AnimatedShinyText className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 max-w-none" shimmerWidth={200}>
          {t('subtitle')}
        </AnimatedShinyText>

        <h2 className="text-2xl sm:text-3xl md:text-4xl text-muted-foreground font-medium mb-6">
          {t('title')}
        </h2>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          {t('description')}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/appointment">
            <RainbowButton className="gap-2">
              {t('cta')}
              <ArrowRight className="h-5 w-5" />
            </RainbowButton>
          </Link>
          <Link href="/about">
            <RippleButton className="text-base px-8 py-2 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors">
              Learn More
            </RippleButton>
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="space-y-2">
            <p className="text-4xl font-bold text-primary">
              <NumberTicker value={15} />+
            </p>
            <p className="text-sm text-muted-foreground">Years Experience</p>
          </div>
          <div className="space-y-2">
            <p className="text-4xl font-bold text-primary">
              <NumberTicker value={5000} delay={0.2} />+
            </p>
            <p className="text-sm text-muted-foreground">Happy Patients</p>
          </div>
          <div className="space-y-2">
            <p className="text-4xl font-bold text-primary">
              <NumberTicker value={100} delay={0.4} />%
            </p>
            <p className="text-sm text-muted-foreground">Modern Technology</p>
          </div>
        </div>
      </div>
    </section>
  );
}
