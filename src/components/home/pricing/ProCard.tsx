import React from "react";
import PricingCard from './PricingCard';
import { useLanguage } from "@/contexts/LanguageContext";

const ProCard: React.FC = () => {
  const { t } = useLanguage();

  return (
    <PricingCard
      title={t('pricing.pro') || 'Pro'}
      description={t('pricing.pro_desc') || 'For growing teams and apps'}
      price={t('pricing.pro_price') || '$'}
      features={[
        t('pricing.pro.feature10') || '-',
        t('pricing.pro.feature1') || '-',
        t('pricing.pro.feature2') || '-',
        t('pricing.pro.feature3') || '-',
        t('pricing.pro.feature4') || '-',
        t('pricing.pro.feature5') || '-',
        t('pricing.pro.feature6') || '-',
        t('pricing.pro.feature7') || '-',
        t('pricing.pro.feature8') || '-',
        t('pricing.pro.feature9') || '-',
      ]}
      highlighted
      buttonLabel={t('hero.cta.consult') || 'Discuss via WhatsApp'}
      buttonHref={t('pricing.pro.cta_link') || 'https://wa.link/59gt5j'}
      variant="pro"
      tagLabel={t('pricing.tag.pro') || '-'}
      tagVariant="pro"
    />
  );
};

export default ProCard;
