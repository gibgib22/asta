import React from 'react';
import { COMPANY, VALUES, LEGAL, WAREHOUSE_IMG } from '@/data/company';
import { Check } from './Icons';

const About: React.FC = () => (
  <section id="tentang" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Tentang Kami</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 mt-2">Mitra Logistik Profesional & Terpercaya</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            {COMPANY.name} hadir sebagai perusahaan jasa pengiriman barang dan logistik yang berkedudukan di {COMPANY.city}. Melalui brand <strong>ASTA EXPRESS</strong>, kami berkomitmen memberikan layanan pengiriman yang cepat, aman, dan terpercaya untuk berbagai kebutuhan bisnis maupun individu.
          </p>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-5">
              <h3 className="font-bold text-blue-900">Visi</h3>
              <p className="text-sm text-gray-600 mt-1">Menjadi penyedia solusi logistik terdepan dan terpercaya di Indonesia.</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-5">
              <h3 className="font-bold text-blue-900">Misi</h3>
              <p className="text-sm text-gray-600 mt-1">Menghadirkan layanan pengiriman multimoda yang efisien, aman, dan tepat waktu.</p>
            </div>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-3">
            {VALUES.map(v => (
              <div key={v.t} className="flex gap-3">
                <span className="mt-0.5 bg-orange-500 text-white rounded-full p-1 shrink-0"><Check className="w-3.5 h-3.5" /></span>
                <div>
                  <div className="font-semibold text-blue-900 text-sm">{v.t}</div>
                  <div className="text-xs text-gray-500">{v.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <img src={WAREHOUSE_IMG} alt="Operasional ASTA Express" className="rounded-2xl shadow-xl w-full object-cover" />
          <div className="absolute -bottom-6 -left-2 sm:left-6 bg-blue-900 text-white rounded-xl p-5 shadow-2xl">
            <div className="text-3xl font-extrabold text-orange-400">10.000+</div>
            <div className="text-sm text-blue-100">Pengiriman Terkirim</div>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <h3 className="text-center text-2xl font-bold text-blue-900">Legalitas Perusahaan</h3>
        <p className="text-center text-gray-500 mt-2 mb-8">Beroperasi resmi dengan kelengkapan legalitas usaha.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {LEGAL.map(l => (
            <div key={l.label} className="border border-gray-200 rounded-xl p-5 text-center hover:border-orange-400 hover:shadow-md transition">
              <div className="text-sm font-bold text-blue-900">{l.label}</div>
              <div className="text-xs text-gray-500 mt-1">{l.val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
