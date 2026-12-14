import React, { useState } from 'react';
import { useSiteContent } from '@/contexts/SiteContent';
import { X } from './Icons';

const Gallery: React.FC = () => {
  const { gallery } = useSiteContent();
  const [lb, setLb] = useState<number | null>(null);
  return (
    <section id="galeri" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Galeri</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 mt-2">Dokumentasi Operasional</h2>
          <p className="mt-3 text-gray-600">Aktivitas operasional, armada, dan pengiriman ASTA EXPRESS.</p>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
          {gallery.map((img, i) => (
            <button key={img.id} onClick={() => setLb(i)} className="group relative rounded-xl overflow-hidden aspect-square">
              <img src={img.image_url} alt={img.caption} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-blue-950/0 group-hover:bg-blue-950/40 transition flex items-end p-3">
                <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition">{img.caption}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
      {lb !== null && gallery[lb] && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4" onClick={() => setLb(null)}>
          <button className="absolute top-5 right-5 text-white"><X className="w-8 h-8" /></button>
          <img src={gallery[lb].image_url} alt={gallery[lb].caption} className="max-w-full max-h-[85vh] rounded-xl" onClick={e => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
};

export default Gallery;
