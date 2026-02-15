import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Palette, Rocket, ShoppingCart, Code2, Wrench, Search, Briefcase, Bug } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  // price: string;
  delay: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, href, delay }) => {
  const { t } = useLanguage();
  return (
    <div
      className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-300 hover-lift animate-fade-in-up"
      style={{ animationDelay: delay }}
    >
      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
        {icon}
      </div>
      <h3 className="font-display font-semibold text-lg mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{description}</p>
      <a href={href} className="font-semibold text-primary cursor-pointer">
        {t('services.learn_more')}
        <ArrowRight className="w-4 h-4 inline-block transition-transform group-hover:translate-x-1" />
      </a>
    </div>
  );
};

const ServicesPreview: React.FC = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: <Rocket className="w-6 h-6" />,
      title: t('service.landing.title'),
      description: t('service.landing.desc'),
      href: '/services/landing',
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: t('service.customwebapp.title'),
      description: t('service.customwebapp.desc'),
      href: '/services/customwebapp',
    },
    {
      icon: <Wrench className="w-6 h-6" />,
      title: t('service.compro.title'),
      description: t('service.compro.desc'),
      href: '/services/compro',
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: t('service.admindashboard.title'),
      description: t('service.admindashboard.desc'),
      href: '/services/admindashboard',
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: t('service.newsportal.title'),
      description: t('service.newsportal.desc'),
      href: '/services/newsportal',
    },
    {
      icon: <ShoppingCart className="w-6 h-6" />,
      title: t('service.ecommerce.title'),
      description: t('service.ecommerce.desc'),
      href: '/services/ecommerce',
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: t('web.uiux.title'),
      description: t('web.uiux.desc'),
      href: '/services/uiux',
    },
    {
      icon: <Bug className="w-6 h-6" />,
      title: t('web.testing.title'),
      description: t('web.testing.desc'),
      href: '/services/testing',
    },
  ];

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {t('services.title')}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              href={service.href}
              delay={`${index * 0.1}s`}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="hero" size="lg" asChild>
            <Link to="/services" className="group">
              {t('nav.services')}
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
