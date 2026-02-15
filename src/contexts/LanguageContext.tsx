import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'id';

interface Translations {
  [key: string]: {
    en: string;
    id: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.home': { en: 'Home', id: 'Beranda' },
  'nav.about': { en: 'About', id: 'Tentang' },
  'nav.services': { en: 'Services', id: 'Layanan' },
  'nav.portfolio': { en: 'Portfolio', id: 'Portofolio' },
  'nav.contact': { en: 'Contact', id: 'Kontak' },
  'nav.search': { en: 'Search...', id: 'Cari...' },
  'nav.searchPlaceholder': { en: 'What kind of services are you lookin for?', id: 'Cari layanan apa?' },

  // hyperlink buttons
  'pricing.basic.cta_link': { en: 'https://wa.link/59gt5j', id: 'https://wa.link/59gt5j' },
  'pricing.pro.cta_link': { en: 'https://wa.link/sw7ek6', id: 'https://wa.link/59gt5j' },
  'pricing.business.cta_link': { en: 'https://wa.link/aob8hp', id: 'https://wa.link/59gt5j' },
  'hyperlink.contact': { en: 'Get your own version now', id: 'Dapatkan versimu sekarang' },

  // info tag 
  'pricing.tag.basic': { en: 'Basic', id: 'Dasar' },
  'pricing.tag.pro': { en: 'Pro (Most recommended)', id: 'Pro (Paling direkomendasikan)' },
  'pricing.tag.business': { en: 'Advanced', id: 'Lanjutan' },

  // Hero
  'hero.greeting': { en: "Your digital solution 🙌🏻", id: "Solusi digitalmu 🙌🏻" },
  'hero.title': { en: 'Your Friendly & Professional Website Partner', id: 'Mitra Website Ramah & Profesional Anda' },
  'hero.subtitle': { en: "We craft professional custom websites and digital solutions for businesses, SMEs, institutions, and companies backed by proven strategy, modern design, and strong engineering.", id: "Kami menciptakan website khusus dan solusi digital profesional untuk bisnis, UKM, institusi, dan perusahaan dengan strategi terbukti, desain modern, dan teknologi yang kuat." },
  'hero.cta.start': { en: 'Get Started', id: 'Mulai Sekarang' },
  'hero.cta.consult': { en: 'Discuss on WhatsApp', id: 'Diskusi di WhatsApp' },
  'hero.cta.services': { en: 'View Services', id: 'Lihat Layanan' },
  'hero.clientTrust': { en: '50+ Happy Clients', id: '50+ Klien Senang' },
  'hero.clientTrustDesc': { en: 'Everyone\'s trust', id: 'Kepercayaan semua orang' },
  'hero.fastServices': { en: 'Fast services!', id: 'Layanan cepat!' },
  'hero.clientCount': { en: '24/7 Services', id: 'Layanan 24/7' },
  'hero.ctaOtherService': { en: 'Other Services', id: 'Layanan Lainnya' },
  'hero.ctaOtherPortfolio': { en: 'Other Portfolio', id: 'Portofolio Lainnya' },

  // Services
  'services.title': { en: 'What We Can Do For You', id: 'Yang Bisa Kami Bantu' },
  'services.subtitle': { en: 'From stunning design to powerful web, We\'ve got you covered.', id: 'Dari desain memukau hingga web yang powerful, kami siap membantu.' },
  'services.learn_more': { en: 'View detail', id: 'Lihat selengkapnya' },

  'service.landing.title': { en: 'Landing Pages Websites', id: 'Website Halaman Landing' },
  'service.landing.desc': { en: 'Suitable for service/product promotion, faster focus, neat, and user-friendly.', id: 'Cocok untuk promosi jasa/produk, fokus lebih cepat, rapi, dan user-friendly.' },
  'service.landing.price': { en: 'From $29.5', id: 'Mulai Rp 500.000' },

  'service.admindashboard.title': { en: 'Admin Dashboard Websites', id: 'Website Dashboard Admin' },
  'service.admindashboard.desc': { en: 'Professional admin dashboard websites that can help you in managing any data.', id: 'Website dashboard admin profesional yang dapat membantu anda dalam mengelola data, manajemen data, dan sortir data apapun.' },
  'service.admindashboard.price': { en: 'From $118', id: 'Mulai Rp 2jt' },

  'service.ecommerce.title': { en: 'E-Commerce Website', id: 'Website Toko Online' },
  'service.ecommerce.desc': { en: 'E-commerce website with secure payment integration, structured data management, shopping cart, and admin dashboard as well.', id: 'Toko online lengkap dengan integrasi pembayaran aman, pengelolaan data yang terstruktur, keranjang belanja, dan dashboard admin.' },
  'service.ecommerce.price': { en: 'From $295', id: 'Mulai Rp 5jt' },

  'service.customwebapp.title': { en: 'Custom Web & System', id: 'Web & Sistem Kustom' },
  'service.customwebapp.desc': { en: 'Solution for you who need a specific system and more specific for your business.', id: 'Solusi untuk anda yang membutuhkan sistem khusus dan lebih spesifik untuk bisnis anda.' },
  'service.customwebapp.price': { en: 'From $59', id: 'Mulai Rp 1jt' },

  'service.compro.title': { en: 'Company Profile Website', id: 'Website Profil Perusahaan' },
  'service.compro.desc': { en: 'A professional website that adapts to your company identity, build your business credibility.', id: 'Website profesional yang menyesuaikan dengan identitas perusahaan anda, bangun kredibilitas bisnis anda.' },
  'service.compro.price': { en: 'From $59', id: 'Mulai Rp 1jt' },

  'service.newsportal.title': { en: 'News Portal Website', id: 'Website Portal Berita' },
  'service.newsportal.desc': { en: 'News Portal Website with article publishing, categories, tags, comments features.', id: 'Website Portal Berita dengan fitur publikasi artikel, kategori, tag, dan komentar.' },
  'service.newsportal.price': { en: 'From $195', id: 'Mulai Rp 3jt' },

  'web.testing.title': { en: 'Web & System Testing', id: 'Testing Web & Sistem' },
  'web.testing.desc': { en: 'Comprehensive website testing to ensure optimal performance and user experience.', id: 'Pengujian website komprehensif untuk memastikan kinerja dan pengalaman pengguna yang optimal.' },
  'web.testing.price': { en: 'Discuss now', id: 'Diskusikan sekarang' },

  'web.uiux.title': { en: 'UI/UX Design', id: 'Desain UI/UX' },
  'web.uiux.desc': { en: 'Professional UI/UX design to enhance user experience and engagement.', id: 'Desain UI/UX profesional untuk meningkatkan pengalaman dan keterlibatan pengguna.' },
  'web.uiux.price': { en: 'From $59', id: 'Mulai Rp 1jt' },

  // service details
  'service.detail.title': { en: 'Service', id: 'Layanan' },
  'service.detail.priceTitle': { en: 'Price', id: 'Harga' },
  'service.detail.features': { en: 'What you\'ll get?', id: 'Apa yang akan Anda dapatkan?' },
  'service.detail.summary': { en: 'Service Summary', id: 'Ringkasan Layanan' },
  'service.detail.summaryDesc': { en: 'Summary of information about this service', id: 'Ringkasan informasi dari layanan ini' },
  'service.detail.backNavigation': { en: 'Back to ', id: 'Kembali ke ' },
  'service.detail.notFound': { en: 'Service not found', id: 'Layanan tidak ditemukan' },
  'service.detail.notFoundDesc': { en: 'The service you are looking for does not exist or is no longer available.', id: 'Layanan yang Anda cari tidak ditemukan atau tidak lagi tersedia.' },

  // portfolio details
  'porto.detail.summaryTitle': { en: 'Project Summary', id: 'Ringkasan Proyek' },
  'porto.detail.summaryDesc': { en: 'This project summary is based on recorded data from our system.', id: 'Ringkasa dari proyek ini berdasarkan dengan data pencatatan di sistem kami.' },
  'porto.detail.client': { en: 'Client', id: 'Klien' },
  'porto.detail.date': { en: 'Finished', id: 'Selesai' },
  'porto.detail.category': { en: 'Category', id: 'Kategori' },
  'porto.detail.statusTitle': { en: 'Status', id: 'Status' },
  'porto.detail.statusActive': { en: 'Active', id: 'Aktif' },
  'porto.detail.statusInactive': { en: 'Inactive', id: 'Tidak Aktif' },



  // Why Choose Us
  'why.title': { en: 'Why Choose MeliWebsite?', id: 'Mengapa Memilih MeliWebsite?' },
  'why.subtitle': { en: "We are not just a service, we're your dedicated partner in digital success.", id: "Kami bukan hanya layanan, kami partner setia dalam kesuksesan digital Anda." },

  'why.friendly.title': { en: '3+ years experience', id: 'Berpengalaman lebih dari 3 tahun' },
  'why.friendly.desc': { en: 'Experienced in handling various projects with diverse needs since 2022.', id: 'Berpengalaman dalam menangani berbagai proyek dengan beragam kebutuhan sejak 2022.' },

  'why.quality.title': { en: 'Quality Guaranteed', id: 'Kualitas Terjamin' },
  'why.quality.desc': { en: 'We provide the best quality touch for every project you have.', id: 'Kami memberikan sentuhan kualitas terbaik untuk setiap proyek anda.' },

  'why.support.title': { en: '24/7 Support', id: 'Dukungan 24/7' },
  'why.support.desc': { en: "We are always here when you need help, except admin is sick.", id: 'Kami selalu ada saat Anda butuh bantuan, kecuali admin sedang sakit.' },

  'why.price.title': { en: 'Fair Pricing', id: 'Harga Terjangkau' },
  'why.price.desc': { en: 'Great value without breaking the bank.', id: 'Harga ramah tanpa menguras kantong.' },

  'why.seo.title': { en: 'SEO Optimized', id: 'Dioptimalkan SEO' },
  'why.seo.desc': { en: 'We ensure your website ranks high in search engines.', id: 'Kami memastikan website Anda mendapat peringkat tinggi di mesin pencari.' },

  // Website Pricing
  'pricing.title': { en: 'Website Pricing Packages', id: 'Paket Harga Website' },
  'pricing.subtitle': { en: 'Build your own business with MeliWebsite\'s premium packages!', id: 'Ayo bangun bisnis anda dengan pilihan paket-paket unggulan dari MeliWebsite!' },
  'pricing.per_month': { en: '/mo', id: '/bln' },

  // Pricing Basic
  'pricing.basic': { en: 'Meli Core', id: 'Meli Core' },
  'pricing.basic_desc': { en: 'Suitable for MSMEs who need a fast and economical website.', id: 'Cocok untuk UMKM yang butuh website cepat dan ekonomis.' },
  'pricing.basic_price': { en: '$60', id: 'Rp 1.000.000' },
  // Basic Features
  'pricing.basic.feature1': { en: 'Full pages including Home, About, Services, Contact', id: 'Halaman Lengkap termasuk Beranda, Tentang, Layanan, Kontak' },
  'pricing.basic.feature2': { en: 'Premium Design', id: 'Desain Premium' },
  'pricing.basic.feature3': { en: 'Mobile Responsive', id: 'Mobile Responsif' },
  'pricing.basic.feature4': { en: 'Basic SEO', id: 'SEO Dasar' },
  'pricing.basic.feature5': { en: '2 Minor Revisions', id: '2x Revisi Minor' },
  'pricing.basic.feature6': { en: 'Whatsapp/Form Integrations', id: 'Integrasi WhatsApp/Form' },
  'pricing.basic.feature7': { en: 'Hosting and Domain .com', id: 'Hosting dan Domain .com' },
  'pricing.basic.feature8': { en: 'Lifetime Guarantee', id: 'Garansi Selamanya' },

  // Ai Embed 
  'ai_embed.title': { en: 'Support Center', id: 'Pusat Dukungan' },
  'ai_embed.subtitle': { en: 'If you are confused, don\'t worry, there is Mewi ready to help!', id: 'Jika anda bingung jangan khawatir, ada Mewi yang siap membantu!' },

  // Pricing Pro
  'pricing.pro': { en: 'Meli Advanced', id: 'Meli Advanced' },
  'pricing.pro_desc': { en: 'Relevant for those who want a professional and flexible website.', id: 'Relevan untuk yang ingin website profesional dan fleksibel.' },
  'pricing.pro_price': { en: '$120', id: 'Rp 2.500.000' },
  // Pro Features
  'pricing.pro.feature1': { en: '3-8 Pages', id: '3-8 Halaman' },
  'pricing.pro.feature2': { en: 'Custom layout & visual elements', id: 'Penyesuaian layout & elemen visual' },
  'pricing.pro.feature3': { en: 'Mobile Responsive', id: 'Mobile Responsif' },
  'pricing.pro.feature4': { en: 'Basic UI/UX enhancement', id: 'Peningkatan UI/UX dasar' },
  'pricing.pro.feature5': { en: 'Simple CMS (optional)', id: 'CMS Sederhana (opsional)' },
  'pricing.pro.feature6': { en: 'Basic SEO On-Page', id: 'SEO On-Page Dasar' },
  'pricing.pro.feature7': { en: 'WhatsApp/Form/Maps Integrations', id: 'Integrasi WhatsApp/Form/Peta' },
  'pricing.pro.feature8': { en: '4 Minor Revisions', id: '4x Revisi Minor' },
  'pricing.pro.feature9': { en: 'Hosting and Domain .com', id: 'Hosting dan Domain .com ' },
  'pricing.pro.feature10': { en: 'Lifetime Guarantee', id: 'Garansi Selamanya' },

  // Pricing Business
  'pricing.business': { en: 'Meli Business', id: 'Meli Bisnis' },
  'pricing.business_desc': { en: 'The solution for companies who want a high-end website with a strong visual identity and high performance.', id: 'Solusi untuk perusahaan yang ingin website high-end dengan identitas visual kuat dan performa tinggi.' },
  'pricing.business_price': { en: '$180', id: 'Rp 3.500.000' },
  // Business Features 
  'pricing.business.feature1': { en: 'Full UI/UX design custom (Figma)', id: 'Desain UI/UX kustom (Figma)' },
  'pricing.business.feature2': { en: '5-17 Pages', id: '5-17 Halaman' },
  'pricing.business.feature3': { en: 'Animations & Micro-interaction', id: 'Animasi & Mikro-interaksi' },
  'pricing.business.feature4': { en: 'Complete CMS (Optional)', id: 'CMS Lengkap (Opsional)' },
  'pricing.business.feature5': { en: 'SEO On-Page lengkap + technical', id: 'SEO On-Page lengkap + technical' },
  'pricing.business.feature6': { en: 'Speed Optimization', id: 'Speed Optimization' },
  'pricing.business.feature7': { en: '5-7 Minor Revisions', id: '5-7 Revisi Minor' },
  'pricing.business.feature8': { en: 'Hosting and Domain .com', id: 'Hosting dan Domain .com' },
  'pricing.business.feature9': { en: 'Lifetime Guarantee', id: 'Garansi Selamanya' },

  // UIUX Pricing
  'pricing.uiux.title': { en: 'UI/UX Design Pricing Packages', id: 'Paket Harga Desain UI/UX' },
  'pricing.uiux.subtitle': { en: 'Create a beautiful and functional user interface with our premium UI/UX packages!', id: 'Buat antarmuka pengguna yang indah dan fungsional dengan paket UI/UX premium kami!' },
  'pricing.uiux.noDiscount': { en: ',', id: ',' },

  // Pricing Sketch
  'pricing.sketch': { en: 'Meli Sketch', id: 'Meli Sketch' },
  'pricing.sketch_desc': { en: 'Suitable for landing page, MVP, or small businesses that are just starting out.', id: 'Cocok untuk landing page, MVP, atau bisnis kecil yang baru mulai' },
  'pricing.sketch_price': { en: '$29,72', id: 'Rp 500.000' },
  'pricing.sketch_priceDiscount': { en: '$41,3', id: 'Rp 700.000' },
  'pricing.sketch.cta_link': { en: 'https://wa.link/51t7aw', id: 'https://wa.link/51t7aw' },
  // Sketch Features
  'pricing.sketch.feature1': { en: 'Project discussion & requirement gathering', id: 'Diskusi proyek & analisis kebutuhan' },
  'pricing.sketch.feature2': { en: 'Simple user flow', id: 'User flow sederhana' },
  'pricing.sketch.feature3': { en: 'Wireframe layout', id: 'Wireframe layout' },
  'pricing.sketch.feature4': { en: 'High-fidelity UI design (up to 5 pages)', id: 'Desain UI high-fidelity (hingga 5 halaman)' },
  'pricing.sketch.feature5': { en: 'Responsive design (mobile & desktop)', id: 'Desain responsif (mobile & desktop)' },
  'pricing.sketch.feature6': { en: 'Basic interactive prototype', id: 'Prototype interaktif dasar' },
  'pricing.sketch.feature7': { en: '2 Minor revisions', id: '2x revisi minor' },
  'pricing.sketch.feature8': { en: 'Figma source file included', id: 'File sumber Figma disertakan' },

  // Pricing Craft
  'pricing.craft': { en: 'Meli Craft', id: 'Meli Craft' },
  'pricing.craft_desc': { en: 'Ideal for businesses that want a more advanced and feature-rich website.', id: 'Ideal untuk bisnis yang butuh UI/UX matang & siap production.' },
  'pricing.craft_price': { en: '$59,44', id: 'Rp 1.000.000' },
  'pricing.craft.cta_link': { en: 'https://wa.link/6ncvw8', id: 'https://wa.link/6ncvw8' },
  // Craft Features
  'pricing.craft.feature1': { en: 'Project discussion & requirement gathering', id: 'Diskusi proyek & analisis kebutuhan' },
  'pricing.craft.feature2': { en: 'Complete user flow & wireframes', id: 'User flow & wireframe lengkap' },
  'pricing.craft.feature3': { en: 'High-fidelity UI design (10–15 pages)', id: 'Desain UI high-fidelity (10–15 halaman)' },
  'pricing.craft.feature4': { en: 'Interactive clickable prototype', id: 'Prototype interaktif (klik seperti aplikasi asli)' },
  'pricing.craft.feature5': { en: 'Basic design system (colors, typography, components)', id: 'Design system dasar (warna, tipografi, komponen)' },
  'pricing.craft.feature6': { en: 'Responsive for all devices', id: 'Responsif untuk semua perangkat' },
  'pricing.craft.feature7': { en: 'Developer handoff ready', id: 'Siap serah terima ke developer' },
  'pricing.craft.feature8': { en: '4 Minor revisions', id: '4x revisi minor' },
  'pricing.craft.feature9': { en: 'Figma source file included', id: 'File sumber Figma disertakan' },


  // Pricing System
  'pricing.system': { en: 'Meli System', id: 'Meli System' },
  'pricing.system_desc': { en: 'Perfect for startups, SaaS, dashboards, or complex digital products.', id: 'Untuk startup, SaaS, dashboard, atau produk digital kompleks.' },
  'pricing.system_price': { en: '$148,59', id: 'Rp 2.500.000' },
  'pricing.system.cta_link': { en: 'https://wa.link/d49b4h', id: 'https://wa.link/d49b4h' },
  // System Features
  'pricing.system.feature1': { en: 'Project discussion & requirement gathering', id: 'Diskusi proyek & analisis kebutuhan' },
  'pricing.system.feature2': { en: 'Full UX research & strategy', id: 'Riset UX & strategi penuh' },
  'pricing.system.feature3': { en: 'Complete wireframing for all screens', id: 'Wireframe lengkap untuk semua halaman' },
  'pricing.system.feature4': { en: 'High-fidelity UI design (unlimited pages)', id: 'Desain UI high-fidelity (tanpa batas halaman)' },
  'pricing.system.feature5': { en: 'Advanced interactive prototype', id: 'Prototype interaktif tingkat lanjut' },
  'pricing.system.feature6': { en: 'Full design system & components library', id: 'Design system lengkap & library komponen' },
  'pricing.system.feature7': { en: 'Usability testing & improvements', id: 'Usability testing & peningkatan UX' },
  'pricing.system.feature8': { en: 'Developer handoff + documentation', id: 'Serah terima developer + dokumentasi lengkap' },
  'pricing.system.feature9': { en: 'Priority support', id: 'Prioritas support' },
  'pricing.system.feature10': { en: 'Flexible minor revisions', id: 'Revisi minor fleksibel' },
  'pricing.system.feature11': { en: 'Figma source file included', id: 'File sumber Figma disertakan' },



  // Testimonials
  'testimonials.title': { en: 'What Clients Say', id: 'Kata Klien' },
  'testimonials.subtitle': { en: 'Real stories from real people who trusted MeliWebsite.', id: 'Cerita nyata dari orang-orang yang mempercayai MeliWebsite.' },

  // About
  'about.title': { en: 'About MeliWebsite', id: 'Tentang MeliWebsite' },
  'about.story.title': { en: 'Our Story', id: 'Cerita Kami' },
  'about.story.p1': { en: 'MeliWebsite was born from a simple idea: "Everyone deserves a beautiful, functional website without the complexity and high costs".', id: 'Meli Website lahir dari ide sederhana: "Semua orang berhak memiliki website indah dan fungsional tanpa kompleksitas dan biaya yang mahal".' },
  'about.story.p2': { en: "We believe that creating a website should feel like having a friendly conversation, and not a stressful negotiation. That's why we approach every project with warmth, transparency, and genuine care for your success.", id: 'Kami percaya bahwa membuat website harus terasa seperti percakapan ramah, dan bukan negosiasi yang menegangkan. Itulah mengapa kami mendekati setiap proyek dengan kehangatan, transparansi, dan kepedulian tulus untuk kesuksesan Anda.' },
  'about.mission.title': { en: 'Our Mission', id: 'Misi Kami' },
  'about.mission.desc': { en: 'To democratize web development by making beautiful, high-quality websites accessible to businesses of all sizes.', id: 'Mendemokrasikan pengembangan web dengan membuat website berkualitas tinggi dapat diakses oleh bisnis dari semua ukuran.' },
  'about.values.title': { en: 'Our Values', id: 'Nilai Kami' },

  // Contact
  'contact.title': { en: 'Get In Touch', id: 'Hubungi Kami' },
  'contact.subtitle': { en: "We would love to hear about your project! Drop me a message and We'll get back to you as soon as possible.", id: 'Kami ingin mendengar tentang proyek Anda! Kirim pesan dan kami akan segera membalas.' },
  'contact.name': { en: 'Your Name', id: 'Nama Anda' },
  'contact.subject': { en: 'Subject', id: 'Subjek' },
  'contact.email': { en: 'Email Address', id: 'Alamat Email' },
  'contact.message': { en: 'Your Message', id: 'Pesan Anda' },
  'contact.send': { en: 'Send Message', id: 'Kirim Pesan' },
  'contact.info.title': { en: 'Other Ways to Reach Me', id: 'Cara Lain Menghubungi' },
  'contact.cta': { en: "Don't be shy! We are here to help you succeed online. 💕", id: 'Jangan malu! Kami di sini untuk membantu kesuksesan online Anda. 💕' },

  // Portfolio
  'portfolio.greeting': { en: '8+ Projects done', id: '8+ Proyek selesai' },
  'portfolio.title': { en: 'Selected Works & Projects', id: 'Karya & Proyek Terbaik' },
  'portfolio.subtitle': { en: 'Below is a catalog of projects We have worked on, both inside and outside MeliWebsite!', id: 'Berikut adalah katalog proyek yang pernah kami kerjakan, baik di dalam maupun di luar MeliWebsite!' },
  'portfolio.view': { en: 'View Detail', id: 'Lihat Detail' },
  'portfolio.placeholder': { en: 'Search projects...', id: 'Cari proyek...' },
  'portfolio.noResults': { en: 'Oops, what you\'re looking for isn\'t there yet, try another one.', id: 'Ups, yang kamu cari masih belum ada, coba yang lain.' },


  // Footer
  'footer.tagline': { en: 'Your friendly website partner, always here to help.', id: 'Partner website ramah Anda, selalu siap membantu.' },
  'footer.quick.title': { en: 'Quick Links', id: 'Tautan Cepat' },
  'footer.services.title': { en: 'Services', id: 'Layanan' },
  'footer.contact.title': { en: 'Contact', id: 'Kontak' },
  'footer.rights': { en: 'All rights reserved.', id: 'Hak cipta dilindungi.' },
  'footer.made': { en: 'Made with', id: 'Dibuat dengan' },

  // Services Category
  'category.allProjects': { en: 'All', id: 'Semua' },
  'category.landing': { en: 'Landing Pages', id: 'Halaman Landing' },
  'category.admindashboard': { en: 'Admin Dashboard', id: 'Dashboard Admin' },
  'category.ecommerce': { en: 'E-Commerce', id: 'Toko Online' },
  'category.customwebapp': { en: 'Custom Web & System', id: 'Web & Sistem Kustom' },
  'category.compro': { en: 'Company Profile', id: 'Profil Perusahaan' },
  'category.newsportal': { en: 'News Portal', id: 'Portal Berita' },
  'category.testing': { en: 'Web & System Testing', id: 'Testing Web & Sistem ' },
  'category.uiux': { en: 'UI/UX Design', id: 'Desain UI/UX' },

};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language] || translation.en || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
