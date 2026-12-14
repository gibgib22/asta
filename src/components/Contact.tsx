import React, { useState } from 'react';
import { useSiteContent } from '@/contexts/SiteContent';
import { Phone, Mail, MapPin, Clock, WhatsApp } from './Icons';

const Contact: React.FC = () => {
  const { company: COMPANY, services: SERVICES } = useSiteContent();
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');


  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setStatus('sending');
    try {
      await fetch('https://famous.ai/api/crm/6a213348ecbf486d1381d4bc/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          name: form.name,
          source: 'contact-form',
          tags: ['quotation', 'logistics-inquiry', form.service || 'general'],
        }),
      });
    } catch (_) { /* ignore */ }
    setStatus('done');
  };

  const ch = (k: string, v: string) => setForm({ ...form, [k]: v });

  return (
    <section id="kontak" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Hubungi Kami</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 mt-2">Minta Penawaran Harga</h2>
          <p className="mt-3 text-gray-600">Sampaikan kebutuhan pengiriman Anda, tim kami akan segera menghubungi.</p>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-10">
          <div className="space-y-5">
            {[
              { i: <MapPin className="w-5 h-5" />, t: 'Alamat Kantor', d: COMPANY.address },
              { i: <Phone className="w-5 h-5" />, t: 'Telepon', d: COMPANY.phone },
              { i: <Mail className="w-5 h-5" />, t: 'Email', d: COMPANY.email },
              { i: <Clock className="w-5 h-5" />, t: 'Jam Operasional', d: COMPANY.hours },
            ].map(c => (
              <div key={c.t} className="flex gap-4 items-start">
                <div className="bg-blue-900 text-white p-3 rounded-xl shrink-0">{c.i}</div>
                <div>
                  <div className="font-semibold text-blue-900">{c.t}</div>
                  <div className="text-gray-600 text-sm">{c.d}</div>
                </div>
              </div>
            ))}
            <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold">
              <WhatsApp className="w-5 h-5" /> Chat via WhatsApp
            </a>
            <div className="rounded-xl overflow-hidden border border-gray-200 h-56">
              <iframe title="Lokasi" className="w-full h-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Bekasi%20Selatan%20Jawa%20Barat&output=embed" />
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-100">
            {status === 'done' ? (
              <div className="text-center py-10">
                <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-3xl font-bold">✓</div>
                <h3 className="text-xl font-bold text-blue-900 mt-4">Terima Kasih!</h3>
                <p className="text-gray-600 mt-2">Permintaan penawaran Anda telah terkirim. Tim kami akan segera menghubungi Anda.</p>
                <button onClick={() => { setStatus('idle'); setForm({ name: '', email: '', phone: '', service: '', message: '' }); }} className="mt-5 text-orange-500 font-semibold">Kirim lagi</button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required value={form.name} onChange={e => ch('name', e.target.value)} placeholder="Nama Lengkap *" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none" />
                  <input required type="email" value={form.email} onChange={e => ch('email', e.target.value)} placeholder="Email *" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none" />
                </div>
                <input value={form.phone} onChange={e => ch('phone', e.target.value)} placeholder="Nomor Telepon / WhatsApp" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none" />
                <select value={form.service} onChange={e => ch('service', e.target.value)} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-400 outline-none text-gray-700">
                  <option value="">Pilih Layanan</option>
                  {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                </select>
                <textarea value={form.message} onChange={e => ch('message', e.target.value)} rows={4} placeholder="Detail pengiriman (asal, tujuan, jenis barang, berat/volume)" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none" />
                <button type="submit" disabled={status === 'sending'} className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white py-3.5 rounded-lg font-semibold transition-colors">
                  {status === 'sending' ? 'Mengirim...' : 'Kirim Permintaan Penawaran'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
