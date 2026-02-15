// import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import React, { useState, useMemo } from 'react';
import { Sparkles, Search, X, ArrowRight, User, Calendar } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';

interface PortfolioItemProps {
  id: string;
  title: string;
  category: string;
  client: string;
  calendar: string;
  description: string;
  image: string;
  delay: string;
}

const PortfolioItem: React.FC<PortfolioItemProps> = ({ id, title, category, client, calendar, description, image, delay }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div
      className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
      style={{ animationDelay: delay }}
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden">
        <img
          onClick={() => navigate(`/portfolio/${id}`)}
          src={image}
          alt=""
          className="
      w-full
      object-top
      will-change-transform
      transition-transform
      duration-1000
      [transition-timing-function: cubic-bezier(0.4,0,0.2,1)]
      group-hover:-translate-y-[400px]
      cursor-pointer
    "
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
          {category}
        </span>
        <span className="flex items-center text-muted-foreground text-sm mb-2">
          <User className='w-4 h-4 mr-2'></User>
          {client}
        </span>
        <span className="flex items-center text-muted-foreground text-sm mb-2">
          <Calendar className='w-4 h-4 mr-2'></Calendar>
          {calendar}
        </span>
        <h3 className="font-display font-bold text-xl mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm">{description}</p>
        <hr className='my-4' />
        <Link to={`/portfolio/${id}`}
          className="inline-flex items-center text-primary font-medium hover:underline"
        >
          {t('portfolio.view')}
          <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>

    </div>
  );
};


const Portfolio: React.FC = () => {
  const { t, language } = useLanguage();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');


  const portfolioItems = [
    {
      id: 'konsergo',
      title: language === 'id'
        ? 'Website Tiket Konser Online'
        : 'Online Concert Ticket Website',
      category: language === 'id' ? 'Desain UI/UX' : 'UI/UX Design',
      client: 'KonserGo',
      calendar: language === 'id' ? '14 Maret 2024' : 'March 14, 2024',
      description: language === 'id'
        ? 'Desain UI/UX untuk sistem tiket konser online dengan sistem pembayaran dan juga sistem order.'
        : 'UI/UX design for an online concert ticket system with payment and order systems.',
      image: '../../konsergo.jpg',
    },
    {
      id: 'eytho2025',
      title: language === 'id'
        ? 'Website Informasi Lomba oleh Kampus Elizabeth International'
        : 'Competition Information Website by Elizabeth International Campus',
      category: language === 'id' ? 'Web & Sistem Kustom' : 'Custom Web & System',
      client: 'Elizabeth International Campus',
      calendar: language === 'id' ? '23 Januari 2025' : 'January 23, 2025',
      description: language === 'id'
        ? 'Website ini merupakan website yang diperlombakan di kampus Elizabeth International dan meraih juara 3 tingkat Nasional!'
        : 'This website is a competition entry at Elizabeth International Campus and won 3rd place at the national level!',
      image: '../../eytho.jpg',
    },
    {
      id: 'literalink',
      title: language === 'id'
        ? 'Website Perpustakaan Online'
        : 'Online Library Website',
      category: language === 'id' ? 'Desain UI/UX' : 'UI/UX Design',
      client: 'LiteraDigitalInk',
      calendar: language === 'id' ? '9 Februari 2025' : 'February 9, 2025',
      description: language === 'id'
        ? 'Desain UI/UX untuk perpustakaan online dengan fitur membaca e-book, simpan e-buku, dan download e-buku'
        : 'UI/UX Design for an online library with reading, saving, and downloading e-book features.',
      image: '../../literalink.jpg',
    },
    {
      id: 'arunainsancendekia',
      title: language === 'id'
        ? 'Website Toko Buku Online'
        : 'Online Bookstore Website',
      category: language === 'id' ? 'E-Commerce' : 'E-Commerce',
      client: 'Aruna Insan Cendekia',
      calendar: language === 'id' ? '12 Mei 2025' : 'May 12, 2025',
      description: language === 'id'
        ? 'Website profesional untuk toko buku online dengan sistem pembayaran dan juga sistem order, lengkap dengan Admin Dashboard.'
        : 'Professional website for an online bookstore with payment and order systems, complete with an Admin Dashboard.',
      image: '../../arunainsancendekia.jpg',
    },
    {
      id: 'ajikbalitransport',
      title: language === 'id'
        ? 'Website Jasa Transportasi'
        : 'Transportation Service Website',
      category: language === 'id' ? 'Web & Sistem Kustom' : 'Custom Web & System',
      client: 'Ajik Bali Transport',
      calendar: language === 'id' ? '19 Agustus 2025' : 'August 19, 2025',
      description: language === 'id'
        ? 'Website penyedia jasa transportasi dengan tampilan desain modern dan berbagai fitur unggulan.'
        : 'Transportation service provider website with modern design and various superior features.',
      image: '../../ajikbalitransport.jpg',
    },
    {
      id: 'livlovinahotel',
      title: language === 'id'
        ? 'Website Sistem Reservasi Hotel'
        : 'Hotel Reservation System Website',
      category: language === 'id' ? 'Web & Sistem Kustom' : 'Custom Web & System',
      client: 'Liv Lovina Hotel',
      calendar: language === 'id' ? '25 Oktober 2025' : 'October 25, 2025',
      description: language === 'id'
        ? 'Website profesional untuk sistem reservasi hotel dengan fitur manajemen kamar, pemesanan, dan payment gateway menggunakan Midtrans.'
        : 'Professional website for a hotel reservation system with room management, booking features, and Midtrans payment gateway.',
      image: '../../livlovinahotel.jpg',
    },
    {
      id: 'Trejul',
      title: language === 'id'
        ? 'Website Jurnaling Trading'
        : 'Trading Journal Website',
      category: language === 'id' ? 'Admin Dashboard' : 'Admin Dashboard',
      client: 'RahhFx',
      calendar: language === 'id' ? '15 Januari 2026' : 'January 15, 2026',
      description: language === 'id'
        ? 'Website profesional untuk sistem jurnaling trading dengan fitur pencatatan history trading, dan win rate.'
        : 'Professional website for a trading journal system with history tracking and win rate features.',
      image: '../../Trejul.jpg',
    },
    {
      id: 'variskKancil',
      title: language === 'id'
        ? 'Website Broker Investasi Crypto'
        : 'Crypto Investment Broker Website',
      category: language === 'id' ? 'Testing Web & Sistem' : 'Web & System Testing',
      client: 'VaRisk Kancil',
      calendar: language === 'id' ? '1 Februari 2026' : 'February 1, 2026',
      description: language === 'id'
        ? 'Website profesional untuk sistem broker investasi kripto yang spesifik dengan target audiens global dengan fitur manajemen akun, dan fundamental.'
        : 'Professional website for a specific crypto investment broker system targeting a global audience with account management and fundamental features.',
      image: '../../portfoliodefaultimg.jpg',
    },

  ];

  const filteredItems = useMemo(() => {
    return portfolioItems.filter((item) => {
      const matchSearch = [item.title, item.client, item.category, item.description]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        activeCategory === 'all' ||
        item.category.toLowerCase().includes(activeCategory.toLowerCase());

      return matchSearch && matchCategory;
    });
  }, [search, activeCategory, portfolioItems]);


  const filters = [
    { key: 'all', label: t('category.allProjects') },
    { key: 'landing', label: t('category.landing') },
    { key: 'admin', label: t('category.admindashboard') },
    { key: 'e-commerce', label: t('category.ecommerce') },
    { key: 'ustom', label: t('category.customwebapp') },
    { key: 'company', label: t('category.compro') },
    { key: 'news', label: t('category.newsportal') },
    { key: 'testing', label: t('category.testing') },
    { key: 'ui/ux', label: t('category.uiux') },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-primary/5" />
          <div className="absolute bottom-10 right-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />

          <div className="container-custom relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
                {t('portfolio.title')}
              </h1>
              <p className="text-xl text-muted-foreground animate-fade-in-up mb-5" style={{ animationDelay: '0.1s' }}>
                {t('portfolio.subtitle')}
              </p>

              {/* Greeting Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 animate-fade-in mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">{t('portfolio.greeting')}</span>
              </div>

              <div className="relative w-full max-w-xl mx-auto animate-fade-in-up mb-3">
                {/* Search Icon */}
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />


                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t('portfolio.placeholder')}
                  className="
                    w-full
                    bg-secondary
                    pl-14
                    pr-12
                    py-4
                    border border-border
                    rounded-full
                    focus:outline-none
                    focus:ring-1
                    focus:ring-primary
                    text-muted-foreground
                    shadow-sm
                  "
                />

                {/* Clear Button */}
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
              <div className="w-full max-w-2xl space-x-3 flex mx-auto flex-wrap justify-center animate-fade-in-up">
                {filters.map((filter) => (
                  <Button
                    key={filter.key}
                    variant={activeCategory === filter.key ? 'hero' : 'outline'}
                    size="sm"
                    onClick={() => setActiveCategory(filter.key)}
                    className='mt-3 mb-1'
                  >
                    {filter.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

              {filteredItems.length === 0 && (
                <p className="text-center text-muted-foreground col-span-full">
                  {t('portfolio.noResults')}
                </p>
              )}

              {filteredItems.map((item, index) => (
                <PortfolioItem
                  key={index}
                  id={item.id}
                  title={item.title}
                  client={item.client}
                  calendar={item.calendar}
                  category={item.category}
                  description={item.description}
                  image={item.image}
                  delay={`${index * 0.1}s`}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
