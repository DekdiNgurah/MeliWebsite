import React from 'react';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  rating: number;
  delay: string;
  avatar?: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, role, content, rating, delay, avatar }) => {
  return (
    <div
      className="bg-card rounded-2xl p-6 border border-border relative animate-fade-in-up hover-lift"
      style={{ animationDelay: delay }}
    >
      <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/20" />
      
      {/* Rating */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted'}`}
          />
        ))}
      </div>

      {/* Content */}
      <p className="text-foreground mb-6 leading-relaxed">{content}</p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center">
          {avatar ? (
            <img
              src={avatar}
              alt={`${name} avatar`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground font-bold">
              {name.charAt(0)}
            </div>
          )}
        </div>
        <div>
          <p className="font-semibold text-foreground">{name}</p>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </div>
    </div>
  );
};

const Testimonials: React.FC = () => {
  const { t, language } = useLanguage();

  const testimonials = [
    {
      name: 'Abdul Salleh',
      avatar: '/person1.jpg',
      role: language === 'id' ? 'Pemilik Bisnis' : 'Business Owner',
      content: language === 'id'
        ? 'Meli Website sangat membantu! Website kami sekarang terlihat profesional dan pelanggan sangat menyukainya. Prosesnya sangat mudah dan menyenangkan.'
        : "Meli Website was incredibly helpful! Our website looks professional now and our customers love it. The process was so easy and enjoyable.",
      rating: 5,
    },
    {
      name: 'Ahmad Rizky',
      avatar: '/person2.jpg',
      role: 'Startup Founder',
      content: language === 'id'
        ? 'Saya awalnya skeptis tapi Meli Website benar-benar mengerti visi saya. Website yang dihasilkan melebihi ekspektasi. Sangat merekomendasikan!'
        : "I was skeptical at first but Meli Website truly understood my vision. The website exceeded my expectations. Highly recommended!",
      rating: 5,
    },
    {
      name: 'Mario Chen',
      avatar: '/person3.jpg',
      role: language === 'id' ? 'Desainer' : 'Designer',
      content: language === 'id'
        ? 'Kolaborasi yang luar biasa! Meli Website sangat responsif dan hasilnya sangat cantik. Pasti akan bekerja sama lagi di proyek berikutnya.'
        : "Amazing collaboration! Meli Website was super responsive and the result is beautiful. Will definitely work together again on my next project.",
      rating: 5,
    },
  ];

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              name={testimonial.name}
              role={testimonial.role}
              content={testimonial.content}
              rating={testimonial.rating}
              delay={`${index * 0.1}s`}
              avatar={testimonial.avatar}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
