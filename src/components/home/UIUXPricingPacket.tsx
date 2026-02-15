import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import SketchCard from './pricing/SketchCard';
import CraftCard from './pricing/CraftCard';
import SystemCard from './pricing/SystemCard';

const UIUXPricingPacket: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {t('pricing.uiux.title') || 'Pricing'}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t('pricing.uiux.subtitle') || 'Choose a plan that fits your needs'}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <SketchCard />
          <CraftCard />
          <SystemCard />
        </div>
      </div>
    </section>
  );
};

export default UIUXPricingPacket;