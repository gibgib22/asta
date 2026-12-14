import React, { useState } from 'react';
import { useSiteContent } from '@/contexts/SiteContent';
import { Truck, Plane, Ship, Train, Zap, Box, Arrow, X, Check } from './Icons';

const ICONS: Record<string, React.FC<{ className?: string }>> = {
  darat: Truck, udara: Plane, laut: Ship, kereta: Train, express: Zap, project: Box,
};

const Services: React.FC = () => {
  const { services, company } = useSiteContent();
  const [active, setActive] = useState<string | null>(null);
  const sel = services.find(s => s.id === active);

  return (
    <section id="layanan" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Layanan Kami</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 mt-2">Solusi Pengiriman Multimoda</h2>
          <p className="mt-3 text-gray-600">Pilih moda transportasi yang paling sesuai dengan kebutuhan distribusi Anda.</p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(s => {
            const Icon = ICONS[s.slug] || Box;
            return (
              <div key={s.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
                <div className="relative h-44 overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 to-transparent" />
                  <div className="absolute top-3 left-3 bg-orange-500 text-white p-2.5 rounded-xl"><Icon className="w-6 h-6" /></div>
                  <div className="absolute bottom-3 left-4 text-white">
                    <div className="font-bold text-lg">{s.title}</div>
                    <div className="text-xs text-blue-100">{s.en}</div>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {s.modes.slice(0, 4).map(m => (
                      <span key={m} className="text-[11px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{m}</span>
                    ))}
                  </div>
                  <button onClick={() => setActive(s.id)} className="mt-4 inline-flex items-center gap-1.5 text-orange-500 font-semibold text-sm hover:gap-2.5 transition-all">
                    Selengkapnya <Arrow className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {sel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" onClick={() => setActive(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="relative h-48">
              <img src={sel.img} alt={sel.title} className="w-full h-full object-cover" />
              <button onClick={() => setActive(null)} className="absolute top-3 right-3 bg-white/90 rounded-full p-2 text-gray-700 hover:bg-white"><X className="w-5 h-5" /></button>
              <div className="absolute bottom-3 left-4 text-white">
                <div className="text-xl font-bold">{sel.title}</div>
                <div className="text-sm text-blue-100">{sel.en}</div>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-600">{sel.desc}</p>
              <h4 className="font-semibold text-blue-900 mt-4 mb-2">Moda / Layanan</h4>
              <div className="flex flex-wrap gap-2">
                {sel.modes.map(m => <span key={m} className="text-sm bg-blue-50 text-blue-700 px-3 py-1 rounded-full">{m}</span>)}
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex gap-2"><Check className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" /><span className="text-gray-600"><strong>Keunggulan:</strong> {sel.benefit}</span></div>
                <div className="flex gap-2"><Check className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" /><span className="text-gray-600"><strong>Cocok untuk:</strong> {sel.cargo}</span></div>
              </div>
              <a href={`https://wa.me/${company.whatsapp}?text=Halo%20ASTA%20EXPRESS,%20saya%20ingin%20penawaran%20untuk%20layanan%20${encodeURIComponent(sel.title)}`} target="_blank" rel="noopener noreferrer" className="mt-6 block text-center bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold">
                Minta Penawaran Layanan Ini
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;
