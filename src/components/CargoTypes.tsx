import React from 'react';
import { CARGO } from '@/data/company';
import { Box } from './Icons';

const CargoTypes: React.FC = () => (
  <section id="jenis-barang" className="py-20 bg-blue-950 text-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider">Jenis Barang</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">Barang yang Dapat Kami Kirim</h2>
        <p className="mt-3 text-blue-200">Kami menangani beragam jenis barang dengan standar penanganan dan keamanan yang sesuai.</p>
      </div>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CARGO.map(c => (
          <div key={c.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition">
            <div className="bg-orange-500 inline-flex p-3 rounded-xl"><Box className="w-6 h-6" /></div>
            <h3 className="font-bold text-lg mt-4">{c.title}</h3>
            <p className="text-sm text-blue-200 mt-1">{c.desc}</p>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-blue-300 mt-8 max-w-2xl mx-auto">
        Catatan: Seluruh pengiriman mengikuti ketentuan keamanan dan regulasi yang berlaku. Barang berbahaya dan terlarang tidak dapat diterima.
      </p>
    </div>
  </section>
);

export default CargoTypes;
