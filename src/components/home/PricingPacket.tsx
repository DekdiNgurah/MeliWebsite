import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import BasicCard from './pricing/BasicCard';
import ProCard from './pricing/ProCard';
import BusinessCard from './pricing/BusinessCard';

const PricingPacket: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {t('pricing.title') || 'Pricing'}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t('pricing.subtitle') || 'Choose a plan that fits your needs'}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <BasicCard />
          <ProCard />
          <BusinessCard />
        </div>
      </div>
    </section>
  );
};

export default PricingPacket;