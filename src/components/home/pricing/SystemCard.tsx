import React from "react";
import UIUXPricingCard from './UIUXPricingCard';
import { useLanguage } from "@/contexts/LanguageContext";

const SystemCard: React.FC = () => {
    const { t } = useLanguage();

    return (
        <UIUXPricingCard
            title={t('pricing.system') || 'System'}
            description={t('pricing.system_desc') || 'Custom solutions for businesses'}
            price={t('pricing.system_price') || '$'}
            priceDiscount={t('pricing.uiux.noDiscount')}
            features={[
                t('pricing.system.feature1') || '-',
                t('pricing.system.feature2') || '-',
                t('pricing.system.feature3') || '-',
                t('pricing.system.feature4') || '-',
                t('pricing.system.feature5') || '-',
                t('pricing.system.feature6') || '-',
                t('pricing.system.feature7') || '-',
                t('pricing.system.feature8') || '-',
                t('pricing.system.feature9') || '-',
                t('pricing.system.feature10') || '-',
                t('pricing.system.feature11') || '-',
            ]}
            buttonLabel={t('hero.cta.consult') || 'Discuss via WhatsApp'}
            buttonHref={t('pricing.system.cta_link') || 'https://wa.link/59gt5j'}
            variant="business"
            tagLabel={t('pricing.tag.business') || '-'}
            tagVariant="business"
        />
    );
};

export default SystemCard;
