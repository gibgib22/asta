import React, { useState, useEffect } from 'react';
import { NAV } from '@/data/company';
import { useSiteContent } from '@/contexts/SiteContent';
import { Menu, X, Truck } from './Icons';

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const Navbar: React.FC = () => {
  const { company: COMPANY } = useSiteContent();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => { scrollTo(id); setOpen(false); };

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 py-3'}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <button onClick={() => go('beranda')} className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-2 rounded-lg text-white">
            <Truck className="w-6 h-6" />
          </div>
          <div className="text-left leading-tight">
            <div className="font-extrabold text-blue-900 text-lg tracking-tight">ASTA<span className="text-orange-500">EXPRESS</span></div>
            <div className="text-[10px] text-gray-500 font-medium">PT. ASTA SINERGY INDONESIA</div>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map(n => (
            <button key={n.id} onClick={() => go(n.id)} className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-orange-500 transition-colors">
              {n.label}
            </button>
          ))}
          <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="ml-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors">
            Minta Penawaran
          </a>
        </nav>

        <button className="lg:hidden text-blue-900" onClick={() => setOpen(!open)}>
          {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t mt-2 px-4 py-3 space-y-1">
          {NAV.map(n => (
            <button key={n.id} onClick={() => go(n.id)} className="block w-full text-left px-3 py-2.5 rounded-lg text-gray-700 hover:bg-blue-50 font-medium">
              {n.label}
            </button>
          ))}
          <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="block text-center bg-orange-500 text-white px-5 py-3 rounded-lg font-semibold mt-2">
            Minta Penawaran
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
