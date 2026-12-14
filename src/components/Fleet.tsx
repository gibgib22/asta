import React from 'react';
import { FLEET } from '@/data/company';

const Fleet: React.FC = () => (
  <section id="armada" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Armada & Transportasi</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 mt-2">Didukung Armada Lengkap</h2>
        <p className="mt-3 text-gray-600">Kombinasi moda transportasi darat, udara, laut, dan kereta untuk jangkauan maksimal.</p>
      </div>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FLEET.map(f => (
          <div key={f.name} className="group relative rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <img src={f.img} alt={f.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/85 via-blue-950/20 to-transparent" />
            <div className="absolute bottom-0 p-5 text-white">
              <div className="font-bold text-xl">{f.name}</div>
              <div className="text-sm text-orange-300">{f.cap}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Fleet;
