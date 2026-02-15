import React from 'react';
import { Heart, Target, Lightbulb, Users, Zap, Shield } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';

const About: React.FC = () => {
  const { t, language } = useLanguage();

  const values = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: language === 'id' ? 'Kepedulian' : 'Care',
      description: language === 'id'
        ? 'Setiap proyek ditangani dengan perhatian dan dedikasi penuh.'
        : 'Every project is handled with full attention and dedication.',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: language === 'id' ? 'Kualitas' : 'Quality',
      description: language === 'id'
        ? 'Standar tinggi dalam setiap baris kode dan piksel desain.'
        : 'High standards in every line of code and design pixel.',
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: language === 'id' ? 'Inovasi' : 'Innovation',
      description: language === 'id'
        ? 'Selalu mengikuti tren dan teknologi terbaru.'
        : 'Always following the latest trends and technologies.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: language === 'id' ? 'Kolaborasi' : 'Collaboration',
      description: language === 'id'
        ? 'Bekerja bersama klien sebagai partner sejati.'
        : 'Working together with clients as true partners.',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: language === 'id' ? 'Efisiensi' : 'Efficiency',
      description: language === 'id'
        ? 'Pengerjaan cepat tanpa mengorbankan kualitas.'
        : 'Fast delivery without sacrificing quality.',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: language === 'id' ? 'Kepercayaan' : 'Trust',
      description: language === 'id'
        ? 'Transparansi dan kejujuran dalam setiap interaksi.'
        : 'Transparency and honesty in every interaction.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          
          <div className="container-custom relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
                {t('about.title')}
              </h1>
              <p className="text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                {language === 'id'
                  ? 'Kenali lebih dekat tentang siapa kami dan mengapa kami sangat bersemangat membantu Anda sukses online.'
                  : 'Get to know more about who we are and why we are so passionate about helping you succeed online.'}
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="space-y-6 animate-fade-in-up">
                <h2 className="font-display text-3xl sm:text-4xl font-bold">
                  {t('about.story.title')}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t('about.story.p1')}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {t('about.story.p2')}
                </p>
              </div>
              
              <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="bg-card rounded-2xl p-8 border border-border shadow-card">
                  <div className="w-20 h-20 flex items-center justify-center mb-6">
                    <img src="../../public/logotransparent.png" alt="" className='w-full h-full object-contain'/>
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-3">MeliWebsite</h3>
                  <p className="text-muted-foreground">
                    {language === 'id'
                      ? 'Dibangun dengan cinta, didedikasikan untuk kesuksesan Anda.'
                      : 'Built with love, dedicated to your success.'}
                  </p>
                </div>
                <div className="absolute -bottom-4 -right-4 w-full h-full bg-primary/10 rounded-2xl -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        {/* <section className="section-padding bg-secondary/30">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
                {t('about.mission.title')}
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {t('about.mission.desc')}
              </p>
            </div>
          </div>
        </section> */}

        {/* Values Section */}
        <section className="section-padding">
          <div className="container-custom">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-12">
              {t('about.values.title')}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-300 hover-lift animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                    {value.icon}
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;
