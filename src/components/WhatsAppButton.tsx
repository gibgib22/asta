import React from 'react';
import { useSiteContent } from '@/contexts/SiteContent';
import { WhatsApp } from './Icons';

const WhatsAppButton: React.FC = () => {
  const { company: COMPANY } = useSiteContent();
  return (
    <a href={`https://wa.me/${COMPANY.whatsapp}?text=Halo%20ASTA%20EXPRESS,%20saya%20ingin%20bertanya%20tentang%20layanan%20pengiriman`}
      target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform"
      aria-label="Chat WhatsApp">
      <WhatsApp className="w-7 h-7" />
      <span className="absolute -top-1 -right-1 flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500" />
      </span>
    </a>
  );
};

export default WhatsAppButton;
