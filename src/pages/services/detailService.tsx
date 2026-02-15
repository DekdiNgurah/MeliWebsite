import React from "react";
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Check, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

type FeatureItem = {
	title: string
	description: string
}

interface ServiceItem {
	id: string;
	title: string;
	description: string;
	price: string;
	waLink: string;
	features: FeatureItem[];
}

const DetailService: React.FC = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const { t, language } = useLanguage();

	const services: ServiceItem[] = [
		{
			id: 'landing',
			title: t('service.landing.title'),
			description: t('service.landing.desc'),
			price: t('service.landing.price'),
			waLink: 'https://wa.link/f6mfon',
			features: language === 'id'
				? [
					{ title: 'Desain Responsif', description: 'Tampilan optimal di semua perangkat desktop, tablet, dan mobile' },
					{ title: 'SEO Dasar', description: 'Optimasi struktur dasar agar mudah ditemukan di Google' },
					{ title: 'Formulir Kontak', description: 'Form untuk menerima pesan langsung dari pengunjung website' },
					{ title: '2x Revisi Minor', description: 'Dua kali revisi kecil untuk penyesuaian desain/konten' },
				]
				: [
					{ title: 'Responsive Design', description: 'Optimized layout for desktop, tablet, and mobile devices' },
					{ title: 'Basic SEO', description: 'Basic optimization to help your site rank on search engines' },
					{ title: 'Contact Form', description: 'Form to receive messages directly from visitors' },
					{ title: '2 Minor Revisions', description: 'Two small revisions for design or content adjustments' },
				],
		},

		{
			id: 'customwebapp',
			title: t('service.customwebapp.title'),
			description: t('service.customwebapp.desc'),
			price: t('service.customwebapp.price'),
			waLink: 'https://wa.link/83uinn',
			features: language === 'id'
				? [
					{ title: 'Fitur Kustom', description: 'Fungsi khusus sesuai kebutuhan bisnis anda' },
					{ title: 'Desain UI/UX', description: 'Antarmuka modern yang mudah digunakan pengguna' },
					{ title: 'Database', description: 'Penyimpanan data terstruktur dan aman' },
					{ title: 'Desain Responsif', description: 'Tampilan fleksibel di semua ukuran layar' },
					{ title: '3x Revisi Minor', description: 'Tiga kali revisi kecil setelah pengerjaan' },
				]
				: [
					{ title: 'Custom Features', description: 'Tailored functionality based on your business needs' },
					{ title: 'UI/UX Design', description: 'Modern and user-friendly interface' },
					{ title: 'Database', description: 'Structured and secure data storage system' },
					{ title: 'Responsive Design', description: 'Flexible layout for all screen sizes' },
					{ title: '3 Minor Revisions', description: 'Three small revisions after development' },
				],
		},

		{
			id: 'compro',
			title: t('service.compro.title'),
			description: t('service.compro.desc'),
			price: t('service.compro.price'),
			waLink: 'https://wa.link/0t9yck',
			features: language === 'id'
				? [
					{ title: 'Halaman Lengkap', description: 'Struktur halaman lengkap sesuai kebutuhan perusahaan' },
					{ title: 'Desain Profesional', description: 'Tampilan elegan dan terpercaya untuk brand anda' },
					{ title: 'UI/UX', description: 'Navigasi nyaman dan pengalaman pengguna maksimal' },
					{ title: '3x Revisi Minor', description: 'Penyesuaian kecil tanpa biaya tambahan' },
					{ title: 'Integrasi Maps & Sosial Media', description: 'Terhubung dengan Google Maps dan platform sosial' },
					{ title: 'SEO & Sitemap', description: 'Membantu website lebih mudah diindeks mesin pencari' },
				]
				: [
					{ title: 'Full Page', description: 'Complete page structure based on your company needs' },
					{ title: 'Professional Design', description: 'Elegant and trustworthy look for your brand' },
					{ title: 'UI/UX', description: 'Smooth navigation and better user experience' },
					{ title: '3 Minor Revisions', description: 'Minor adjustments at no extra cost' },
					{ title: 'Maps & Social Integrations', description: 'Connected to maps and social platforms' },
					{ title: 'SEO & Sitemap', description: 'Helps search engines index your website easily' },
				],
		},

		{
			id: 'admindashboard',
			title: t('service.admindashboard.title'),
			description: t('service.admindashboard.desc'),
			price: t('service.admindashboard.price'),
			waLink: 'https://wa.link/fht02v',
			features: language === 'id'
				? [
					{ title: 'Desain Eksklusif', description: 'Desain premium khusus untuk identitas bisnis anda' },
					{ title: 'Manajemen Data Lengkap', description: 'Kelola data dengan sistem dashboard terpusat' },
					{ title: 'Manajemen Role Pengguna', description: 'Hak akses berbeda untuk setiap user/admin' },
					{ title: 'Dashboard Statistik', description: 'Monitoring performa dengan grafik dan laporan' },
					{ title: 'Keamanan Login', description: 'Sistem autentikasi aman dan terenkripsi' },
				]
				: [
					{ title: 'Exclusive Design', description: 'Premium design tailored to your business identity' },
					{ title: 'Complete Data Management', description: 'Centralized dashboard to manage all data' },
					{ title: 'User Role Management', description: 'Different access levels for each user/admin' },
					{ title: 'Statistics Dashboard', description: 'Performance monitoring with charts and reports' },
					{ title: 'Secure Login', description: 'Encrypted and secure authentication system' },
				],
		},

		{
			id: 'newsportal',
			title: t('service.newsportal.title'),
			description: t('service.newsportal.desc'),
			price: t('service.newsportal.price'),
			waLink: 'https://wa.link/oz11x4',
			features: language === 'id'
				? [
					{ title: 'CMS Posting', description: 'Mudah membuat dan mengelola artikel' },
					{ title: 'Tampilan Cepat', description: 'Loading website cepat untuk pengalaman terbaik' },
					{ title: 'SEO Friendly', description: 'Struktur ramah mesin pencari' },
					{ title: 'Monetisasi', description: 'Siap dipasang iklan atau adsense' },
					{ title: 'Manajemen Penulis', description: 'Kelola banyak penulis dalam satu sistem' },
				]
				: [
					{ title: 'Posting CMS', description: 'Easily create and manage articles' },
					{ title: 'Fast Display', description: 'Fast loading for better user experience' },
					{ title: 'SEO Friendly', description: 'Search engine optimized structure' },
					{ title: 'Ads-ready', description: 'Ready for ads or monetization systems' },
					{ title: 'Author Management', description: 'Manage multiple writers in one system' },
				],
		},

		{
			id: 'ecommerce',
			title: t('service.ecommerce.title'),
			description: t('service.ecommerce.desc'),
			price: t('service.ecommerce.price'),
			waLink: 'https://wa.link/jktkdl',
			features: language === 'id'
				? [
					{ title: 'Katalog Produk', description: 'Menampilkan daftar produk dengan detail lengkap' },
					{ title: 'Keranjang Belanja', description: 'Pelanggan dapat menyimpan produk sebelum checkout' },
					{ title: 'Pencarian Produk', description: 'Memudahkan pelanggan menemukan produk' },
					{ title: 'Payment Gateway', description: 'Mendukung pembayaran otomatis dan aman' },
					{ title: 'Manajemen Order', description: 'Kelola pesanan dan status transaksi' },
				]
				: [
					{ title: 'Product Catalog', description: 'Display products with complete details' },
					{ title: 'Shopping Cart', description: 'Customers can save items before checkout' },
					{ title: 'Product Search', description: 'Helps customers find products easily' },
					{ title: 'Payment Gateway', description: 'Secure automated payment system' },
					{ title: 'Order Management', description: 'Manage orders and transaction status' },
				],
		},

		{
			id: 'uiux',
			title: t('web.uiux.title'),
			description: t('web.uiux.desc'),
			price: t('web.uiux.price'),
			waLink: 'https://wa.link/gv8o3m',
			features: language === 'id'
				? [
					{
						title: 'User Research',
						description: 'Analisis kebutuhan pengguna dan bisnis untuk menentukan solusi desain yang tepat'
					},
					{
						title: 'User Flow & Wireframe',
						description: 'Menyusun alur pengguna dan kerangka tampilan sebelum masuk ke desain visual'
					},
					{
						title: 'High-Fidelity UI Design',
						description: 'Desain antarmuka modern, konsisten, dan siap digunakan di Figma'
					},
					{
						title: 'Interactive Prototype',
						description: 'Prototype interaktif untuk simulasi pengalaman pengguna sebelum development'
					},
					{
						title: 'Design System',
						description: 'Panduan warna, typography, dan komponen agar desain konsisten dan scalable'
					},
					{
						title: 'Developer Handoff',
						description: 'File dan spesifikasi siap serah terima ke developer untuk implementasi cepat'
					},
				]
				: [
					{
						title: 'User Research',
						description: 'Analyze user and business needs to define the right design solution'
					},
					{
						title: 'User Flow & Wireframe',
						description: 'Create user journeys and layout structures before visual design'
					},
					{
						title: 'High-Fidelity UI Design',
						description: 'Modern and consistent interface design built and organized in Figma'
					},
					{
						title: 'Interactive Prototype',
						description: 'Clickable prototype to simulate real user experience before development'
					},
					{
						title: 'Design System',
						description: 'Color, typography, and components guidelines for scalable consistency'
					},
					{
						title: 'Developer Handoff',
						description: 'Ready-to-use files and specs for smooth developer implementation'
					},
				],

		},

		{
			id: 'testing',
			title: t('web.testing.title'),
			description: t('web.testing.desc'),
			price: t('web.testing.price'),
			waLink: 'https://wa.link/9fz7ik',
			features: language === 'id'
				? [
					{ title: 'Pengujian Sistem', description: 'Mengecek fungsi dan performa sistem web' },
					{ title: 'Pengujian Layout', description: 'Memastikan tampilan konsisten di semua device' },
					{ title: 'Kritik & Saran', description: 'Rekomendasi perbaikan untuk meningkatkan kualitas website' },
				]
				: [
					{ title: 'System Testing', description: 'Check system functions and performance' },
					{ title: 'Layout Testing', description: 'Ensure consistent display on all devices' },
					{ title: 'Critiques & Suggestions', description: 'Improvement recommendations for better quality' },
				],
		},
	]


	const service = services.find(s => s.id === id);

	if (!service) {
		return (
			<div className="min-h-screen bg-background">
				<Navbar />
				<main className="pt-24 container-custom">
					<div className="py-24 text-center">
						<h2 className="text-2xl font-bold">{t('service.detail.notFound')}</h2>
						<p className="text-muted-foreground mt-4">{t('service.detail.notFoundDesc')}</p>
						<div className="mt-6">
							<Button onClick={() => navigate('/services')}>{t('service.detail.backNavigation')}{t('nav.services')}</Button>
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
								<div className="mb-10 cursor-pointer flex items-center" onClick={() => navigate('/services')}>
									<ArrowLeft className="inline-block mr-2 w-5 h-5" />
									<p className="inline-block text-foreground text-sm font-display">{t('service.detail.backNavigation')}{t('nav.services')}</p>
								</div>
								<span className="px-4 py-1 text-sm text-primary rounded-full w-fit bg-primary/10">{t('service.detail.title')}</span>
								<h1 className="font-display text-4xl font-bold mt-4 mb-4">{service.title}</h1>
								{/* <p className="text-xl text-primary font-bold mb-6">{service.price}</p> */}
								<p className="text-muted-foreground mb-6">{service.description}</p>

								<p className="text-foreground mb-4 font-bold text-lg">{t('service.detail.features')}</p>

								<div className="grid sm:grid-cols-2 gap-4 mb-8">
									{service.features.map((f, i) => (
										<div key={i} className="flex items-start gap-3">
											<div className="p-2 rounded-full bg-primary/10 flex items-center justify-center mt-1">
												<Check className="w-3 h-3 text-primary" />
											</div>
											<div key={f.title} className="text-foreground">
												<h4 className="font-bold">{f.title}</h4>
												<p className="text-sm text-muted-foreground">{f.description}</p>
											</div>
										</div>
									))}
								</div>
							</div>
							{/* Summary Service */}
							<div className="">
								<p className="text-lg font-display font-bold mb-3">{t('service.detail.summary')}</p>
								<p className="text-muted-foreground mb-6">{t('service.detail.summaryDesc')}</p>
								<div className="border border-primary/30 rounded-lg p-4 bg-primary/5 mb-5">
									<p className="text-foreground/80 text-xs font-display font-semibold uppercase mb-1">{t('service.detail.title')}</p>
									<h3 className="font-bold font-display text-lg">{service.title}</h3>
								</div>
								<div className="border border-primary/30 rounded-lg p-4 bg-primary/5 mb-6">
									<p className="text-foreground/80 text-xs font-display font-semibold uppercase mb-1">{t('service.detail.priceTitle')}</p>
									<h3 className="font-bold font-display text-lg">{service.price}</h3>
								</div>
								<Button variant="wassup" size="lg" asChild className="w-full mb-3">
									<a href={service.waLink} rel="noopener noreferrer">
										<img src="/whatsapp.png" alt="WhatsApp" className="w-4 h-4" />
										<span>{t('hero.cta.consult') || 'Discuss via WhatsApp'}</span>
									</a>
								</Button>
								<Button className="w-full" variant="outline" onClick={() => navigate('/services')}>{t('hero.ctaOtherService')}</Button>
							</div>

						</div>
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
};

export default DetailService;
