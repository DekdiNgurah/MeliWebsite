import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const HeroSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/30" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="container-custom relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          {/* Content */}
          <div className="space-y-8">
            {/* Greeting Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 animate-fade-in">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">{t('hero.greeting')}</span>
            </div>

            {/* Main Title */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-6xl font-bold leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              {t('hero.title').split(' ').map((word, i) => (
                <span key={i} className={i === 2 || i === 3 ? 'gradient-text' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-lg text-muted-foreground max-w-xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {t('hero.subtitle')}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact" className="group">
                  {t('hero.cta.start')}
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/services">
                  {t('hero.cta.services')}
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-8 pt-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="flex -space-x-3">
                {[
                  '/person1.jpg',
                  '/person2.jpg',
                  '/person3.jpg',
                  '/person4.jpg',
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`Trusted client ${i + 1}`}
                    loading="lazy"
                    className="w-10 h-10 rounded-full object-cover border-2 border-background"
                  />
                ))}
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  {t('hero.clientTrust')}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t('hero.clientTrustDesc')}
                </p>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative animate-fade-in h-full flex items-center" style={{ animationDelay: '0.3s' }}>
            <div className="relative z-10 w-full h-full flex items-center">
              {/* Browser Mockup */}
              {/* <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/50">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                  <div className="w-3 h-3 rounded-full bg-green-400/60" />
                  <div className="flex-1 mx-4">
                    <div className="bg-background rounded-md px-3 py-1.5 text-xs text-muted-foreground">
                      meliwebsite.com
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 aspect-[4/3] flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-primary/20 flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-primary animate-float" />
                    </div>
                    <p className="text-lg font-medium text-foreground">Your Website Here</p>
                    <p className="text-sm text-muted-foreground">Beautiful. Modern. Fast.</p>
                  </div>
                </div>
              </div> */}
              <div className="w-full h-full flex items-center justify-center">
                <img
                  src="../../../heroimg.png"
                  alt="MeWi Website Illustration"
                  loading="lazy"
                  className="max-h-full w-auto max-w-[330px] z-10 md:z-0 sm:max-w-[200px] md:max-w-[480px] lg:max-w-[300px] xl:max-w-[550px] object-contain"
                />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 md:top-10 right-2 md:right-20 lg:right-2 bg-card rounded-xl shadow-card border border-border p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">
                      {t('hero.fastServices')}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t('hero.clientCount')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute z-10 md:z-0 top-60 md:top-80 left-2 md:left-20 lg:left-2 bg-card rounded-xl shadow-card border border-border p-4 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-lg">⭐</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">5.0 Rating</p>
                    <p className="text-xs text-muted-foreground">50+ reviews</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-3xl -z-10 transform scale-90" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
