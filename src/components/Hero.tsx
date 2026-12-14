import React from 'react';
import { HERO_IMG } from '@/data/company';
import { useSiteContent } from '@/contexts/SiteContent';
import { Arrow, Shield, Clock, Check } from './Icons';

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const Hero: React.FC = () => {
  const { company: COMPANY } = useSiteContent();
  return (
  <section id="beranda" className="relative min-h-screen flex items-center pt-20">
    <div className="absolute inset-0">

      <img src={HERO_IMG} alt="Armada ASTA Express" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/75 to-blue-900/30" />
    </div>

    <div className="relative max-w-7xl mx-auto px-4 py-20 w-full">
      <div className="max-w-2xl text-white">
        <span className="inline-flex items-center gap-2 bg-orange-500/90 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
          {COMPANY.kbli}
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
          Solusi Logistik <span className="text-orange-400">Terpercaya</span> untuk Bisnis Anda
        </h1>
        <p className="mt-4 text-2xl font-bold text-orange-300 tracking-wide">{COMPANY.tagline}</p>
        <p className="mt-4 text-blue-100 text-lg leading-relaxed">
          ASTA EXPRESS melayani pengiriman barang darat, udara, laut, kereta, express, dan project logistics ke seluruh Indonesia dengan keamanan dan ketepatan waktu.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => scrollTo('kontak')} className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 px-7 py-3.5 rounded-lg font-semibold transition-colors">
            Minta Penawaran <Arrow className="w-4 h-4" />
          </button>
          <button onClick={() => scrollTo('layanan')} className="bg-white/10 hover:bg-white/20 backdrop-blur border border-white/30 px-7 py-3.5 rounded-lg font-semibold transition-colors">
            Lihat Layanan
          </button>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">
          {[{ i: <Clock className="w-5 h-5" />, t: 'Fast', d: 'Tepat Waktu' }, { i: <Shield className="w-5 h-5" />, t: 'Safe', d: 'Aman Terjamin' }, { i: <Check className="w-5 h-5" />, t: 'Reliable', d: 'Terpercaya' }].map(x => (
            <div key={x.t} className="bg-white/10 backdrop-blur rounded-xl p-3 border border-white/15">
              <div className="text-orange-400">{x.i}</div>
              <div className="font-bold mt-1">{x.t}</div>
              <div className="text-xs text-blue-100">{x.d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
  );
};

export default Hero;
