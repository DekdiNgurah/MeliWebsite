import React from "react";
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Check, ArrowLeft, User } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface PortfolioItem {
    id: string;
    title: string;
    category: string;
    status: string;
    client: string;
    calendar: string;
    description: string;
    image: string;
}

const DetailPortfolio: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { t, language } = useLanguage();

    const portfolio: PortfolioItem[] = [
        {
            id: 'konsergo',
            title: language === 'id'
                ? 'Website Tiket Konser Online'
                : 'Online Concert Ticket Website',
            category: language === 'id' ? 'Desain UI/UX' : 'UI/UX Design',
            status: language === 'id' ? 'Aktif' : 'Active',
            client: 'KonserGo',
            calendar: language === 'id' ? '14 Maret 2024' : 'March 14, 2024',
            description: language === 'id'
                ? 'Desain UI/UX untuk sistem tiket konser online dengan sistem pembayaran dan juga sistem order.'
                : 'UI/UX design for an online concert ticket system with payment and order systems.',
            image: '../../konsergomockup.jpg',
        },
        {
            id: 'eytho2025',
            title: language === 'id'
                ? 'Website Informasi Lomba oleh Kampus Elizabeth International'
                : 'Competition Information Website by Elizabeth International Campus',
            category: language === 'id' ? 'Web & Sistem Kustom' : 'Custom Web & System',
            status: language === 'id' ? 'Aktif' : 'Active',
            client: 'Elizabeth International Campus',
            calendar: language === 'id' ? '23 Januari 2025' : 'January 23, 2025',
            description: language === 'id'
                ? 'Website ini merupakan website yang diperlombakan di kampus Elizabeth International dan meraih juara 3 tingkat Nasional!'
                : 'This website is a competition entry at Elizabeth International Campus and won 3rd place at the national level!',
            image: '../../eythomockup.png',
        },
        {
            id: 'literalink',
            title: language === 'id'
                ? 'Website Perpustakaan Online'
                : 'Online Library Website',
            category: language === 'id' ? 'Desain UI/UX' : 'UI/UX Design',
            status: language === 'id' ? 'Aktif' : 'Active',
            client: 'LiteraDigitalInk',
            calendar: language === 'id' ? '9 Februari 2025' : 'February 9, 2025',
            description: language === 'id'
                ? 'Desain UI/UX untuk perpustakaan online dengan fitur membaca e-book, simpan e-buku, dan download e-buku'
                : 'UI/UX Design for an online library with reading, saving, and downloading e-book features.',
            image: '../../literalinkmockup.jpg',
        },
        {
            id: 'arunainsancendekia',
            title: language === 'id'
                ? 'Website Toko Buku Online'
                : 'Online Bookstore Website',
            category: language === 'id' ? 'E-Commerce' : 'E-Commerce',
            status: language === 'id' ? 'Aktif' : 'Active',
            client: 'Aruna Insan Cendekia',
            calendar: language === 'id' ? '12 Mei 2025' : 'May 12, 2025',
            description: language === 'id'
                ? 'Website profesional untuk toko buku online dengan sistem pembayaran dan juga sistem order, lengkap dengan Admin Dashboard.'
                : 'Professional website for an online bookstore with payment and order systems, complete with an Admin Dashboard.',
            image: '../../arunainsancendekiamockup.png',
        },

        {
            id: 'ajikbalitransport',
            title: language === 'id'
                ? 'Website Jasa Transportasi'
                : 'Transportation Service Website',
            category: language === 'id' ? 'Web & Sistem Kustom' : 'Custom Web & System',
            status: language === 'id' ? 'Aktif' : 'Active',
            client: 'Ajik Bali Transport',
            calendar: language === 'id' ? '19 Agustus 2025' : 'August 19, 2025',
            description: language === 'id'
                ? 'Website penyedia jasa transportasi dengan tampilan desain modern dan berbagai fitur unggulan.'
                : 'Transportation service provider website with modern design and various superior features.',
            image: '../../ajikbalimockup.png',
        },
        {
            id: 'livlovinahotel',
            title: language === 'id'
                ? 'Website Sistem Reservasi Hotel'
                : 'Hotel Reservation System Website',
            category: language === 'id' ? 'Web & Sistem Kustom' : 'Custom Web & System',
            status: language === 'id' ? 'Aktif' : 'Active',
            client: 'Liv Lovina Hotel',
            calendar: language === 'id' ? '25 Oktober 2025' : 'October 25, 2025',
            description: language === 'id'
                ? 'Website profesional untuk sistem reservasi hotel dengan fitur manajemen kamar, pemesanan, dan payment gateway menggunakan Midtrans.'
                : 'Professional website for a hotel reservation system with room management, booking features, and Midtrans payment gateway.',
            image: '../../livlovinamockup.png',
        },
        {
            id: 'Trejul',
            title: language === 'id'
                ? 'Website Jurnaling Trading'
                : 'Trading Journal Website',
            category: language === 'id' ? 'Admin Dashboard' : 'Admin Dashboard',
            status: language === 'id' ? 'Aktif' : 'Active',
            client: 'RahhFx',
            calendar: language === 'id' ? '15 Januari 2026' : 'January 15, 2026',
            description: language === 'id'
                ? 'Website profesional untuk sistem jurnaling trading dengan fitur pencatatan history trading, dan win rate.'
                : 'Professional website for a trading journal system with history tracking and win rate features.',
            image: '../../trejulmockup.jpg',
        },
        {
            id: 'variskKancil',
            title: language === 'id'
                ? 'Website Broker Investasi Crypto'
                : 'Crypto Investment Broker Website',
            category: language === 'id' ? 'Web & Sistem Testing' : 'Testing Web & System',
            status: language === 'id' ? 'Aktif' : 'Active',
            client: 'VaRisk Kancil',
            calendar: language === 'id' ? '1 Februari 2026' : 'February 1, 2026',
            description: language === 'id'
                ? 'Website profesional untuk sistem broker investasi kripto yang spesifik dengan target audiens global dengan fitur manajemen akun, dan fundamental.'
                : 'Professional website for a specific crypto investment broker system targeting a global audience with account management and fundamental features.',
            image: '../../logonotext.png',
        },
    ]


    const porto = portfolio.find(s => s.id === id);

    if (!porto) {
        return (
            <div className="min-h-screen bg-background">
                <Navbar />
                <main className="pt-24 container-custom">
                    <div className="py-24 text-center">
                        <h2 className="text-2xl font-bold">{t('service.detail.notFound')}</h2>
                        <p className="text-muted-foreground mt-4">{t('service.detail.notFoundDesc')}</p>
                        <div className="mt-6">
                            <Button onClick={() => navigate('/portfolio')}>{t('service.detail.backNavigation')}</Button>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-6">
                <section className="section-padding">
                    <div className="container-custom">
                        <div className="grid md:grid-cols-2 space-x-0 space-y-10 md:space-y-0 md:space-x-12 lg:space-x-20 items-start">
                            {/* Basic Info */}
                            <div className="">
                                <div className="mb-10 cursor-pointer flex items-center" onClick={() => navigate('/portfolio')}>
                                    <ArrowLeft className="inline-block mr-2 w-5 h-5" />
                                    <p className="inline-block text-foreground text-sm font-semibold font-display">{t('service.detail.backNavigation')}{t('nav.portfolio')}</p>
                                </div>
                                <span className="px-4 py-1 text-sm text-primary rounded-full w-fit bg-primary/10">{porto.category}</span>
                                <h1 className="font-display text-4xl font-bold mt-4 mb-2">{porto.title}</h1>
                                <div className="flex items-center justify-start mb-3">
                                    <User className="w-4 h-4 text-primary mr-2" />
                                    <span className="text-base text-primary font-medium">{porto.client}</span>
                                </div>
                                <p className="text-muted-foreground mb-6">{porto.description}</p>
                                <div className="w-full h-fit p-3 rounded-lg shadow shadow-primary/20">
                                    <img src={porto.image} alt={porto.title} className="object-contain w-full h-full" />
                                </div>

                            </div>
                            {/* Summary Service */}
                            <div className="">
                                <p className="text-lg font-display font-bold mb-3">{t('porto.detail.summaryTitle')}</p>
                                <p className="text-muted-foreground mb-6">{t('porto.detail.summaryDesc')}</p>
                                <div className="border border-primary/30 rounded-lg p-4 bg-primary/5 mb-5">
                                    <p className="text-foreground/80 text-xs font-display font-semibold uppercase mb-1">{t('porto.detail.category')}</p>
                                    <h3 className="font-bold font-display text-lg">{porto.category}</h3>
                                </div>
                                <div className="border border-primary/30 rounded-lg p-4 bg-primary/5 mb-6">
                                    <p className="text-foreground/80 text-xs font-display font-semibold uppercase mb-1">{t('porto.detail.date')}</p>
                                    <h3 className="font-bold font-display text-lg">{porto.calendar}</h3>
                                </div>
                                <div className="border border-primary/30 rounded-lg p-4 bg-primary/5 mb-6">
                                    <p className="text-foreground/80 text-xs font-display font-semibold uppercase mb-1">{t('porto.detail.statusTitle')}</p>
                                    <h3 className="font-bold font-display text-lg">{porto.status}</h3>
                                </div>
                                {/* <Button variant="wassup" size="lg" asChild className="w-full mb-3">
                                    <a href={"https://wa.me/6281234567890?text="} rel="noopener noreferrer">
                                        <img src="/whatsapp.png" alt="WhatsApp" className="w-4 h-4" />
                                        <span>{t('hero.cta.consult') || 'Discuss via WhatsApp'}</span>
                                    </a>
                                </Button> */}
                                <Button variant="default" className="w-full mb-3" onClick={() => navigate('/contact')}>
                                    {t('hyperlink.contact')}
                                </Button>
                                <Button className="w-full" variant="outline" onClick={() => navigate('/portfolio')}>{t('hero.ctaOtherPortfolio')}</Button>
                            </div>

                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default DetailPortfolio;
