import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { siteSettings } from '../data/siteSettings';

interface WhatsAppButtonProps {
  modelName?: string;
  colorName?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  modelName,
  colorName,
}) => {
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent) => {
    // If phone number exists, generate WhatsApp link; otherwise navigate to contact page as instructed
    if (siteSettings.phone && siteSettings.phone !== '') {
      e.preventDefault();
      let text = "Merhaba, VERALAQ kapak modelleriniz ve renk koleksiyonunuz hakkında bilgi almak istiyorum.";
      if (modelName) {
        text = `Merhaba, VERALAQ ${modelName} modeli ${
          colorName ? `ve ${colorName} rengi` : ''
        } hakkında bilgi almak istiyorum.`;
      }
      const encodedText = encodeURIComponent(text);
      const url = `https://wa.me/${siteSettings.phone.replace(/[^0-9]/g, '')}?text=${encodedText}`;
      window.open(url, '_blank');
    } else {
      e.preventDefault();
      navigate('/iletisim');
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleClick}
        className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#20BD5A] hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 font-medium text-xs sm:text-sm cursor-pointer"
        aria-label="WhatsApp'tan Bilgi Al"
      >
        <MessageCircle className="w-5 h-5 fill-white text-[#25D366] shrink-0" />
        <span className="font-semibold tracking-wide">WhatsApp’tan Bilgi Al</span>
      </button>
    </div>
  );
};
