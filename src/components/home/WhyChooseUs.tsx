import React from 'react';
import { Star, Shield, Clock, Wallet, Zap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, delay }) => {
  return (
    <div
      className="text-center p-6 animate-fade-in-up"
      style={{ animationDelay: delay }}
    >
      <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground mb-4 shadow-glow">
        {icon}
      </div>
      <h3 className="font-display font-semibold text-lg mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
};

const WhyChooseUs: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: <Star className="w-7 h-7" />,
      title: t('why.friendly.title'),
      description: t('why.friendly.desc'),
    },
    {
      icon: <Shield className="w-7 h-7" />,
      title: t('why.quality.title'),
      description: t('why.quality.desc'),
    },
    {
      icon: <Clock className="w-7 h-7" />,
      title: t('why.support.title'),
      description: t('why.support.desc'),
    },
    {
      icon: <Wallet className="w-7 h-7" />,
      title: t('why.price.title'),
      description: t('why.price.desc'),
    },
    {
      icon: <Zap className="w-7 h-7" />,
      title: t('why.seo.title'),
      description: t('why.seo.desc'),
    },
  ];

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {t('why.title')}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t('why.subtitle')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={`${index * 0.1}s`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
