import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const CTASection: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-glow" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute bottom-10 right-10 w-60 h-60 bg-white/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
            <Sparkles className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">
              {language === 'id' ? 'Siap Memulai?' : "Ready to Start?"}
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            {language === 'id'
              ? 'Mari Wujudkan Website Impian Anda'
              : "Let's Bring Your Dream Website to Life"}
          </h2>

          <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
            {language === 'id'
              ? 'Hubungi saya hari ini untuk konsultasi gratis. Saya sangat ingin mendengar tentang proyek Anda!'
              : "Contact me today for a free consultation. I'd love to hear about your project!"}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Button
              size="xl"
              className="bg-white text-primary hover:bg-white/90 font-semibold shadow-lg"
              asChild
            >
              <Link to="/contact" className="group">
                {t('hero.cta.start')}
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="border-2 border-white text-white bg-transparent hover:bg-white/10 font-semibold"
              asChild
            >
              <Link to="/portfolio">
                {t('nav.portfolio')}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
