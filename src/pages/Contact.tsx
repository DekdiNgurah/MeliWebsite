import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';


const Contact: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    subject: '',
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      toast({
        title: language === 'id' ? 'Pesan Terkirim!' : 'Message Sent!',
        description:
          language === 'id'
            ? 'Terima kasih! Saya akan segera menghubungi Anda.'
            : "Thank you! I'll get back to you soon.",
      });

      setFormData({ subject: '', name: '', email: '', message: '' });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send email. Try again later.',
      });
    }

    setIsSubmitting(false);
  };


  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: 'Email',
      value: 'meliwebsiteofc@gmail.com',
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: 'Phone',
      value: '+62 858 5752 3446',
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: language === 'id' ? 'Lokasi' : 'Location',
      value: 'Singaraja, Bali, Indonesia',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
          <div className="absolute top-10 left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

          <div className="container-custom relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
                {t('contact.title')}
              </h1>
              <p className="text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                {t('contact.subtitle')}
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Form */}
              <div className="animate-fade-in-up">
                <form onSubmit={handleSubmit} className="space-y-6 mb-5">
                  <input type="text" name="website" style={{ display: 'none' }} />

                  <div className="space-y-2">

                    <Label htmlFor="subject">{t('contact.subject')}</Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="h-12"
                      placeholder={language === 'id' ? 'Masukkan subjek Anda' : 'Enter your subject'}
                    />
                  </div>

                  <div className="space-y-2">

                    <Label htmlFor="name">{t('contact.name')}</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="h-12"
                      placeholder={language === 'id' ? 'Masukkan nama Anda' : 'Enter your name'}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">{t('contact.email')}</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="h-12"
                      placeholder={language === 'id' ? 'Masukkan email Anda' : 'Enter your email'}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">{t('contact.message')}</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="resize-none"
                      placeholder={language === 'id' ? 'Ceritakan tentang proyek Anda...' : 'Tell me about your project...'}
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="animate-spin">⏳</span>
                        {language === 'id' ? 'Mengirim...' : 'Sending...'}
                      </span>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        {t('contact.send')}
                      </>
                    )}
                  </Button>
                </form>

                {/* Business Hours */}
                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h3 className="font-display font-semibold text-lg mb-4">
                    {language === 'id' ? 'Jam Operasional' : 'Business Hours'}
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {language === 'id' ? 'Open everyday' : 'Buka setiap hari'}
                      </span>
                      <span className="font-medium">08:00 - 22:00 WITA (GMT+8)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                {/* CTA Message */}
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-6 border border-primary/20">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground flex-shrink-0">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg mb-2">
                        {language === 'id' ? 'Konsultasi Gratis!' : 'Free Consultation!'}
                      </h3>
                      <p className="text-muted-foreground">
                        {t('contact.cta')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div>
                  <h3 className="font-display font-semibold text-lg mb-4">
                    {t('contact.info.title')}
                  </h3>
                  <div className="space-y-4">
                    {contactInfo.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border"
                      >
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{item.label}</p>
                          <p className="font-medium">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Map */}
                <div className="rounded-2xl overflow-hidden border border-border h-64">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57188.626665229545!2d115.034879591866!3d-8.130155705593072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd19a7f2b0656a1%3A0xfe1f91450bc82961!2sSingaraja%2C%20Banyuasri%2C%20Kec.%20Buleleng%2C%20Kabupaten%20Buleleng%2C%20Bali!5e1!3m2!1sid!2sid!4v1770887163664!5m2!1sid!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
