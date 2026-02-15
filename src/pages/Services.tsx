import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Palette, ShoppingCart, Code2, Wrench, Search, Layout, ArrowRight, Check, Bug } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';

interface ServiceDetailProps {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  price: string;
  features: string[];
  delay: string;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ id, icon, title, description, price, features, delay }) => {
  return (
    <Link to={`/services/${id}`} className="block">
      <div
        id={id}
        className="bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-300 hover-lift animate-fade-in-up scroll-mt-24"
        style={{ animationDelay: delay }}
      >
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground flex-shrink-0">
            {icon}
          </div>
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <h3 className="font-display font-bold text-2xl">{title}</h3>
              <span className="text-xl font-bold text-primary">{price}</span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

const Services: React.FC = () => {
  const { t, language } = useLanguage();

  const services = [
    // Landing Page
    {
      id: 'landing',
      icon: <Layout className="w-8 h-8" />,
      title: t('service.landing.title'),
      description: t('service.landing.desc'),
      price: t('service.landing.price'),
      features: language === 'id'
        ? ['Desain Responsif', 'SEO Dasar', 'Formulir Kontak', '2x Revisi Minor']
        : ['Responsive Design', 'Basic SEO', 'Contact Form', '2 Minor Revisi'],
    },
    // Web & System
    {
      id: 'customwebapp',
      icon: <Code2 className="w-8 h-8" />,
      title: t('service.customwebapp.title'),
      description: t('service.customwebapp.desc'),
      price: t('service.customwebapp.price'),
      features: language === 'id'
        ? ['Fitur Kustom', 'Desain UI/UX', 'Database', 'Desain Responsif', '3x Revisi Minor']
        : ['Custom Features', 'UI/UX Design', 'Database', 'Responsive Design', '3 Minor Revisi'],
    },
    // Company Profile
    {
      id: 'compro',
      icon: <Wrench className="w-8 h-8" />,
      title: t('service.compro.title'),
      description: t('service.compro.desc'),
      price: t('service.compro.price'),
      features: language === 'id'
        ? ['Halaman Lengkap', 'Desain Profesional', 'Desain UI/UX', '3x Revisi Minor', 'Integrasi Maps & Sosial Media', 'SEO & Sitemap']
        : ['Full Page', 'Profesional Design', 'UI/UX Design', '3 Minor Revisi', 'Maps & Social Media Integrations', 'SEO & Sitemap'],
    },
    // Admin Dashboard
    {
      id: 'admindashboard',
      icon: <Globe className="w-8 h-8" />,
      title: t('service.admindashboard.title'),
      description: t('service.admindashboard.desc'),
      price: t('service.admindashboard.price'),
      features: language === 'id'
        ? ['Desain Ekslusif', 'Manajemen Data Lengkap', 'Manajemen Role Pengguna', 'Dashboard Statistik & Insight', 'Filter, Urutkan & Pencarian Lanjutan', 'Sistem Keamanan Login', 'Eksport Data ke Excel & PDF']
        : ['Exclusive Design', 'Complete Data Management', 'User Role Management', 'Statistics & Insights Dashboard', 'Advanced Filtering, Sorting & Search', 'Secure Login System', 'Export Data to Excel & PDF'],
    },
    // News Portal
    {
      id: 'newsportal',
      icon: <Search className="w-8 h-8" />,
      title: t('service.newsportal.title'),
      description: t('service.newsportal.desc'),
      price: t('service.newsportal.price'),
      features: language === 'id'
        ? ['CMS Posting Jurnal & Artikel', 'Tampilan Cepat & Responsif', 'SEO Friendly untuk Artikel', 'Monetisasi Ads-ready', 'Manajemen Penulis / Editor', '3x Revisi Minor']
        : ['Journal & Article Posting CMS', 'Fast & Responsive Display', 'SEO Friendly for Articles', 'Ads-ready Monetization', 'Author/Editor Management', '3 Minor Revisi'],
    },
    // E-Commerce
    {
      id: 'ecommerce',
      icon: <ShoppingCart className="w-8 h-8" />,
      title: t('service.ecommerce.title'),
      description: t('service.ecommerce.desc'),
      price: t('service.ecommerce.price'),
      features: language === 'id'
        ? [
          'Katalog Produk',
          'Keranjang Belanja',
          'Fitur Pencarian Produk',
          'Payment Gateway atau Ke Whatsapp',
          'Manajemen Order', '5x Revisi Minor'
        ]
        : [
          'Product Catalog',
          'Shopping Cart',
          'Product Search Feature',
          'Payment Gateway or WhatsApp',
          'Order Management',
          '5 Minor Revisi'
        ],
    },
    // UI/UX Design
    {
      id: 'uiux',
      icon: <Palette className="w-8 h-8" />,
      title: t('web.uiux.title'),
      description: t('web.uiux.desc'),
      price: t('web.uiux.price'),
      features: language === 'id'
        ? [
          'User Research & Analisis Kebutuhan',
          'User Flow & Wireframe',
          'High Fidelity UI Design (Figma)',
          'Interactive Prototype',
          'Design System / Style Guide',
          '5x Revisi Minor'
        ]
        : [
          'User Research & Requirement Analysis',
          'User Flow & Wireframing',
          'High-Fidelity UI Design (Figma)',
          'Interactive Prototype',
          'Design System / Style Guide',
          '5 Minor Revisions'
        ],
    },
    // Web Testing
    {
      id: 'testing',
      icon: <Bug className="w-8 h-8" />,
      title: t('web.testing.title'),
      description: t('web.testing.desc'),
      price: t('web.testing.price'),
      features: language === 'id'
        ? [
          'Menguji sistem web anda',
          'Menguji layout web anda',
          'Kritik dan Saran'
        ]
        : [
          'Testing your web system',
          'Testing your web layout',
          'Critiques and Suggestions'
        ],
    },

  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />

          <div className="container-custom relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
                {t('services.title')}
              </h1>
              <p className="text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                {t('services.subtitle')}
              </p>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="space-y-6">
              {services.map((service, index) => (
                <ServiceDetail
                  key={service.id}
                  id={service.id}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  price={service.price}
                  features={service.features}
                  delay={`${index * 0.1}s`}
                />
              ))}
            </div>

            {/* CTA */}
            <div className="text-center mt-16">
              <p className="text-lg text-muted-foreground mb-6">
                {language === 'id'
                  ? 'Semua harga diatas tidak konstan, harga menyesuaikan dengan kompleksitas website. Tidak yakin mana yang tepat untuk Anda? Mari bicarakan!'
                  : "All prices above are not fixed, prices are adjusted according to website complexity. Not sure which one is right for you? Let's talk!"}
              </p>
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact" className="group">
                  {t('nav.contact')}
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
