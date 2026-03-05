/**
 * @fileoverview ContactDeepLink — WhatsApp/email/phone/website button
 *
 * Props: type, value, partnerName, partnerId, userId.
 * Generates appropriate deep links with pre-filled French messages.
 * Shows appropriate icon for each type.
 */

import { MessageCircle, Mail, Phone, Globe } from 'lucide-react';

import { Button } from '@donotdev/components';

interface ContactDeepLinkProps {
  type: 'whatsapp' | 'email' | 'phone' | 'website';
  value: string;
  partnerName: string;
  partnerId: string;
  userId?: string;
}

const ICON_MAP = {
  whatsapp: MessageCircle,
  email: Mail,
  phone: Phone,
  website: Globe,
} as const;

const LABEL_MAP = {
  whatsapp: 'WhatsApp',
  email: 'Email',
  phone: 'Téléphone',
  website: 'Site web',
} as const;

function buildHref(type: ContactDeepLinkProps['type'], value: string, partnerName: string): string {
  const message = `Bonjour, je vous ai trouvé sur Welcome to Madrid. Je suis intéressé par vos services.`;

  switch (type) {
    case 'whatsapp': {
      const phone = value.replace(/[^0-9+]/g, '');
      return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    }
    case 'email': {
      const subject = `Contact via Welcome to Madrid - ${partnerName}`;
      return `mailto:${value}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    }
    case 'phone': {
      const phone = value.replace(/[^0-9+]/g, '');
      return `tel:${phone}`;
    }
    case 'website': {
      return value.startsWith('http') ? value : `https://${value}`;
    }
  }
}

export function ContactDeepLink({ type, value, partnerName, partnerId, userId }: ContactDeepLinkProps) {
  const IconComponent = ICON_MAP[type];
  const label = LABEL_MAP[type];
  const href = buildHref(type, value, partnerName);

  const handleClick = () => {
    // Track contact click via Edge Function
    // In production: call track_contact_click({ partnerId, userId, contactType: type })
    window.open(href, type === 'website' ? '_blank' : '_self');
  };

  return (
    <Button
      variant={type === 'whatsapp' ? 'default' : 'outline'}
      onClick={handleClick}
      style={
        type === 'whatsapp'
          ? { backgroundColor: '#25D366', color: '#ffffff' }
          : undefined
      }
    >
      <IconComponent size={18} />
      {label}
    </Button>
  );
}
