import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { NAV } from '@/data/company';
import { useSiteContent } from '@/contexts/SiteContent';
import { Truck, Phone, Mail, MapPin } from './Icons';

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const Footer: React.FC = () => {
  const { company: COMPANY, services: SERVICES } = useSiteContent();
  const [email, setEmail] = useState('');
  const [ok, setOk] = useState(false);


  const sub = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch('https://famous.ai/api/crm/6a213348ecbf486d1381d4bc/subscribe', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'footer-signup', tags: ['newsletter'] }),
      });
    } catch (_) {}
    setOk(true); setEmail('');
  };

  return (
    <footer className="bg-blue-950 text-blue-200">
      <div className="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 text-white">
            <div className="bg-orange-500 p-2 rounded-lg"><Truck className="w-5 h-5" /></div>
            <div className="font-extrabold text-lg">ASTA<span className="text-orange-400">EXPRESS</span></div>
          </div>
          <p className="text-sm mt-3 leading-relaxed">{COMPANY.name}. Solusi pengiriman barang & logistik multimoda terpercaya.</p>
          <p className="text-xs mt-3 text-orange-400 font-semibold">{COMPANY.tagline}</p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Navigasi</h4>
          <ul className="space-y-2 text-sm">
            {NAV.map(n => <li key={n.id}><button onClick={() => scrollTo(n.id)} className="hover:text-orange-400">{n.label}</button></li>)}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Layanan</h4>
          <ul className="space-y-2 text-sm">
            {SERVICES.map(s => <li key={s.id}><button onClick={() => scrollTo('layanan')} className="hover:text-orange-400">{s.title}</button></li>)}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Kontak</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" />{COMPANY.city}</li>
            <li className="flex gap-2"><Phone className="w-4 h-4 shrink-0" />{COMPANY.phone}</li>
            <li className="flex gap-2"><Mail className="w-4 h-4 shrink-0" />{COMPANY.email}</li>
          </ul>
          <h4 className="text-white font-semibold mt-5 mb-2">Newsletter</h4>
          {ok ? <p className="text-sm text-orange-400">Terima kasih telah berlangganan!</p> : (
            <form onSubmit={sub} className="flex gap-2">
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" required placeholder="Email Anda" className="flex-1 px-3 py-2 rounded-lg text-gray-800 text-sm outline-none" />
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 rounded-lg text-sm font-semibold">OK</button>
            </form>
          )}
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">
        © {new Date().getFullYear()} {COMPANY.name} — {COMPANY.kbli}. <Link to="/admin" className="hover:text-orange-400 underline">Admin</Link>
      </div>

    </footer>
  );
};

export default Footer;
