import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Instagram } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  const quickLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/services', label: t('nav.services') },
    { path: '/portfolio', label: t('nav.portfolio') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const serviceLinks = [
    { path: '/services/landing', label: t('service.landing.title') },
    { path: '/services/customwebapp', label: t('service.customwebapp.title') },
    { path: '/services/compro', label: t('service.compro.title') },
    { path: '/services/admindashboard', label: t('service.admindashboard.title') },
    { path: '/services/newsportal', label: t('service.newsportal.title') },
    { path: '/services/ecommerce', label: t('service.ecommerce.title') },
    { path: '/services/uiux', label: t('web.uiux.title') },
    { path: '/services/testing', label: t('web.testing.title') },
  ];

  return (
    <footer className="bg-foreground text-background/80">
      <div className="container-custom py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center">
                <img src="/public/logotransparent.png" alt="Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-display font-bold text-xl text-background">
                Meli<span className="text-primary">Website</span>
              </span>
            </Link>
            <p className="text-background/60 mb-6">
              {t('footer.tagline')}
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/meliwebsite/"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              
            </div>
            
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg text-background mb-4">
              {t('footer.quick.title')}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-background/60 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-lg text-background mb-4">
              {t('footer.services.title')}
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-background/60 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg text-background mb-4">
              {t('footer.contact.title')}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <span className="text-background/60">meliwebsiteofc@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <a href="https://wa.link/lilaoc">
                  <span className="text-background/60">+62 858 5752 3446</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-5 h-5 text-primary" />
                <a href="https://www.instagram.com/meliwebsite/">
                  <span className="text-background/60">@meliwebsite</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-background/60">Bali, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/40 text-sm">
              © {new Date().getFullYear()} Meli Website. {t('footer.rights')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
