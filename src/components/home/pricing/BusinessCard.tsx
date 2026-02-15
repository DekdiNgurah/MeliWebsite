import React from "react";
import PricingCard from './PricingCard';
import { useLanguage } from "@/contexts/LanguageContext";

const BusinessCard: React.FC = () => {
    const { t } = useLanguage();

    return (
        <PricingCard
            title={t('pricing.business') || 'Business'}
            description={t('pricing.business_desc') || 'Custom solutions for businesses'}
            price={t('pricing.business_price') || '$'}
            features={[
                t('pricing.business.feature9') || '-',
                t('pricing.business.feature1') || '-',
                t('pricing.business.feature2') || '-',
                t('pricing.business.feature3') || '-',
                t('pricing.business.feature4') || '-',
                t('pricing.business.feature5') || '-',
                t('pricing.business.feature6') || '-',
                t('pricing.business.feature7') || '-',
                t('pricing.business.feature8') || '-',
            ]}
            buttonLabel={t('hero.cta.consult') || 'Discuss via WhatsApp'}
            buttonHref={t('pricing.business.cta_link') || 'https://wa.link/59gt5j'}
            variant="business"
            tagLabel={t('pricing.tag.business') || '-'}
            tagVariant="business"
        />
    );
};

export default BusinessCard;
