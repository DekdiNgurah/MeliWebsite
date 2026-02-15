import React from "react";
import UIUXPricingCard from './UIUXPricingCard';
import { useLanguage } from "@/contexts/LanguageContext";

const SketchCard: React.FC = () => {
    const { t } = useLanguage();

    return (
        <UIUXPricingCard
            title={t('pricing.sketch') || 'Basic'}
            description={t('pricing.sketch_desc') || 'A starter plan for small projects'}
            price={t('pricing.sketch_price') || '$'}
            priceDiscount={t('pricing.sketch_priceDiscount') || '-'}
            features={[
                t('pricing.sketch.feature1') || '-',
                t('pricing.sketch.feature2') || '-',
                t('pricing.sketch.feature3') || '-',
                t('pricing.sketch.feature4') || '-',
                t('pricing.sketch.feature5') || '-',
                t('pricing.sketch.feature6') || '-',
                t('pricing.sketch.feature7') || '-',
                t('pricing.sketch.feature8') || '-',
            ]}
            buttonLabel={t('hero.cta.consult') || 'Discuss via WhatsApp'}
            buttonHref={t('pricing.sketch.cta_link') || 'https://wa.link/59gt5j'}
            variant="basic"
            tagLabel={t('pricing.tag.basic') || '-'}
            tagVariant="basic"
        />
    );
};

export default SketchCard;
