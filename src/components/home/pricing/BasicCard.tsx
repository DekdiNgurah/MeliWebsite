import React from "react";
import PricingCard from './PricingCard';
import { useLanguage } from "@/contexts/LanguageContext";

const BasicCard: React.FC = () => {
    const { t } = useLanguage();

    return (
        <PricingCard
            title={t('pricing.basic') || 'Basic'}
            description={t('pricing.basic_desc') || 'A starter plan for small projects'}
            price={t('pricing.basic_price') || '$'}
            features={[
                t('pricing.basic.feature8') || '-',
                t('pricing.basic.feature1') || '-',
                t('pricing.basic.feature2') || '-',
                t('pricing.basic.feature3') || '-',
                t('pricing.basic.feature4') || '-',
                t('pricing.basic.feature5') || '-',
                t('pricing.basic.feature6') || '-',
                t('pricing.basic.feature7') || '-',
            ]}
            buttonLabel={t('hero.cta.consult') || 'Discuss via WhatsApp'}
            buttonHref={t('pricing.basic.cta_link') || 'https://wa.link/59gt5j'}
            variant="basic"
            tagLabel={t('pricing.tag.basic') || '-'}
            tagVariant="basic"
        />
    );
};

export default BasicCard;
