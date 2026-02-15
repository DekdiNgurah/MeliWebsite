import React from "react";
import { Check } from "lucide-react";
import { Button } from '@/components/ui/button';

export interface UIUXPricingCardProps {
  title: string;
  description?: string;
  price: string;
priceDiscount: string;
  features: string[];
  highlighted?: boolean;
  buttonLabel?: string;
  buttonHref?: string;
  variant?: 'basic' | 'pro' | 'business';
  tagLabel?: string;
  tagVariant?: 'basic' | 'pro' | 'business';
}

const UIUXPricingCard: React.FC<UIUXPricingCardProps> = ({ title, description, price, priceDiscount, features, highlighted = false, buttonLabel = 'Discuss via WhatsApp', buttonHref, variant = 'basic', tagLabel, tagVariant }) => {
  const base = 'rounded-2xl p-6 border relative';

  let variantClasses = 'border-border bg-card';
  let buttonVariant: 'default' | 'hero' | 'outline' = 'default';
  let checkColor = 'text-primary';

  if (variant === 'pro') {
    variantClasses = 'border-primary bg-primary/5 shadow-lg scale-102';
    buttonVariant = 'default';
    checkColor = 'text-primary';
  } else if (variant === 'business') {
    variantClasses = 'border-blue-500 bg-blue-50';
    buttonVariant = 'default';
    checkColor = 'text-blue-600';
  } else {
    // basic
    variantClasses = 'border-gray-200 bg-gray-50';
    buttonVariant = 'default';
    checkColor = 'text-gray-500';
  }

  // badge styles
  let badgeClasses = 'text-xs font-semibold px-3 py-1 rounded-full';
  if (tagVariant === 'pro') {
    badgeClasses += ' bg-primary text-white';
  } else if (tagVariant === 'business') {
    badgeClasses += ' bg-blue-600 text-white';
  } else {
    badgeClasses += ' bg-gray-200 text-gray-800';
  }

  return (
    <div className={`${base} ${variantClasses} ${highlighted ? 'shadow-lg scale-102 border-primary' : ''}`}>
      {tagLabel && (
        <div className="absolute top-4 right-4">
          <span className={badgeClasses}>{tagLabel}</span>
        </div>
      )}
      <h3 className="text-xl font-display font-semibold mb-2">{title}</h3>
      {description && <p className="text-sm text-muted-foreground mb-4">{description}</p>}

      <div className="flex items-baseline gap-3 mb-6">
        <span className="text-3xl font-bold">{price}</span>
        {priceDiscount && (
          <span className="text-sm text-muted-foreground line-through">{priceDiscount}</span>
        )}
      </div>

      <ul className="mb-6 space-y-3">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-3 text-sm">
            <Check className={`w-4 h-4 ${checkColor} mt-1`} />
            <span className="text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>

      <Button variant={buttonVariant} size="lg" asChild className="bg-emerald-500 text-white hover:bg-emerald-600">
        <a href={buttonHref || "#"} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg">
          <img src="/whatsapp.png" alt="WhatsApp" className="w-4 h-4" />
          <span>{buttonLabel}</span>
        </a>
      </Button>
    </div>
  );
};

export default UIUXPricingCard;
