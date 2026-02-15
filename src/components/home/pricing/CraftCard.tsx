import React from "react";
import UIUXPricingCard from './UIUXPricingCard';
import { useLanguage } from "@/contexts/LanguageContext";

const CraftCard: React.FC = () => {
  const { t } = useLanguage();

  return (
    <UIUXPricingCard
      title={t('pricing.craft') || 'Craft'}
      description={t('pricing.craft_desc') || 'For growing teams and apps'}
      price={t('pricing.craft_price') || '$'}
      priceDiscount={t('pricing.uiux.noDiscount')}
      features={[
        t('pricing.craft.feature1') || '-',
        t('pricing.craft.feature2') || '-',
        t('pricing.craft.feature3') || '-',
        t('pricing.craft.feature4') || '-',
        t('pricing.craft.feature5') || '-',
        t('pricing.craft.feature6') || '-',
        t('pricing.craft.feature7') || '-',
        t('pricing.craft.feature8') || '-',
        t('pricing.craft.feature9') || '-',
      ]}
      highlighted
      buttonLabel={t('hero.cta.consult') || 'Discuss via WhatsApp'}
      buttonHref={t('pricing.craft.cta_link') || 'https://wa.link/59gt5j'}
      variant="pro"
      tagLabel={t('pricing.tag.pro') || '-'}
      tagVariant="pro"
    />
  );
};

export default CraftCard;
