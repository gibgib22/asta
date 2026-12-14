import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

const inp = 'w-full px-3 py-2 rounded-lg border border-gray-300 outline-none focus:border-blue-500 text-sm';

const Admin: React.FC = () => {
  const [session, setSession] = useState<any>(null);
  const [email, setEmail] = useState(''); const [pw, setPw] = useState(''); const [err, setErr] = useState('');
  const [tab, setTab] = useState<'gallery' | 'services' | 'company'>('gallery');
  const [gallery, setGallery] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [company, setCompany] = useState<any>({});
  const [ng, setNg] = useState({ image_url: '', caption: '' });

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  const load = async () => {
    const [g, s, c] = await Promise.all([
      supabase.from('gallery_photos').select('*').order('sort_order'),
      supabase.from('services').select('*').order('sort_order'),
      supabase.from('company_info').select('*').eq('id', 1).maybeSingle(),
    ]);
    setGallery(g.data || []); setServices(s.data || []); setCompany(c.data || {});
  };
  useEffect(() => { if (session) load(); }, [session]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    const { error } = await supabase.auth.signInWithPassword({ email, password: pw });
    if (error) {
      const { error: e2 } = await supabase.auth.signUp({ email, password: pw });
      if (e2) setErr(e2.message);
    }
  };

  const upload = async (f: File) => {
    const path = `${Date.now()}-${f.name}`;
    const { error } = await supabase.storage.from('gallery').upload(path, f);
    if (!error) {
      const { data } = supabase.storage.from('gallery').getPublicUrl(path);
      setNg({ ...ng, image_url: data.publicUrl });
    }
  };
  const addPhoto = async () => {
    if (!ng.image_url) return;
    await supabase.from('gallery_photos').insert({ ...ng, sort_order: gallery.length + 1 });
    setNg({ image_url: '', caption: '' }); load();
  };
  const delPhoto = async (id: string) => { await supabase.from('gallery_photos').delete().eq('id', id); load(); };
  const saveSvc = async (s: any) => { await supabase.from('services').update({ title: s.title, description: s.description, benefit: s.benefit, cargo: s.cargo }).eq('id', s.id); load(); };
  const saveCompany = async () => { await supabase.from('company_info').update(company).eq('id', 1); alert('Tersimpan'); };

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-950 p-4">
        <form onSubmit={login} className="bg-white rounded-2xl p-8 w-full max-w-sm space-y-4">
          <h1 className="text-xl font-bold text-blue-900">Admin ASTA EXPRESS</h1>
          <input className={inp} type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input className={inp} type="password" placeholder="Password" value={pw} onChange={e => setPw(e.target.value)} required />
          {err && <p className="text-sm text-red-500">{err}</p>}
          <button className="w-full bg-orange-500 text-white py-2.5 rounded-lg font-semibold">Masuk / Daftar</button>
          <a href="/" className="block text-center text-sm text-gray-500">Kembali ke situs</a>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-950 text-white px-4 py-4 flex justify-between items-center">
        <span className="font-bold">Admin Panel — ASTA EXPRESS</span>
        <div className="flex gap-3 text-sm">
          <a href="/" className="hover:text-orange-400">Lihat Situs</a>
          <button onClick={() => supabase.auth.signOut()} className="text-orange-400">Keluar</button>
        </div>
      </div>
      <div className="max-w-5xl mx-auto p-4">
        <div className="flex gap-2 mb-5">
          {(['gallery', 'services', 'company'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === t ? 'bg-orange-500 text-white' : 'bg-white border'}`}>
              {t === 'gallery' ? 'Galeri' : t === 'services' ? 'Layanan' : 'Info Perusahaan'}
            </button>
          ))}
        </div>

        {tab === 'gallery' && (
          <div>
            <div className="bg-white rounded-xl p-4 mb-4 space-y-2">
              <input type="file" accept="image/*" onChange={e => e.target.files && upload(e.target.files[0])} className="text-sm" />
              <input className={inp} placeholder="URL gambar" value={ng.image_url} onChange={e => setNg({ ...ng, image_url: e.target.value })} />
              <input className={inp} placeholder="Caption" value={ng.caption} onChange={e => setNg({ ...ng, caption: e.target.value })} />
              <button onClick={addPhoto} className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm">Tambah Foto</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {gallery.map(g => (
                <div key={g.id} className="bg-white rounded-lg overflow-hidden">
                  <img src={g.image_url} className="w-full h-28 object-cover" />
                  <div className="p-2 flex justify-between items-center text-xs">
                    <span className="truncate">{g.caption}</span>
                    <button onClick={() => delPhoto(g.id)} className="text-red-500">Hapus</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'services' && (
          <div className="space-y-3">
            {services.map((s, i) => (
              <div key={s.id} className="bg-white rounded-xl p-4 space-y-2">
                <input className={inp} value={s.title} onChange={e => { const c = [...services]; c[i] = { ...s, title: e.target.value }; setServices(c); }} />
                <textarea className={inp} value={s.description || ''} onChange={e => { const c = [...services]; c[i] = { ...s, description: e.target.value }; setServices(c); }} />
                <input className={inp} placeholder="Keunggulan" value={s.benefit || ''} onChange={e => { const c = [...services]; c[i] = { ...s, benefit: e.target.value }; setServices(c); }} />
                <input className={inp} placeholder="Cocok untuk" value={s.cargo || ''} onChange={e => { const c = [...services]; c[i] = { ...s, cargo: e.target.value }; setServices(c); }} />
                <button onClick={() => saveSvc(s)} className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm">Simpan</button>
              </div>
            ))}
          </div>
        )}

        {tab === 'company' && (
          <div className="bg-white rounded-xl p-4 space-y-2 max-w-lg">
            {['name', 'tagline', 'kbli', 'city', 'address', 'phone', 'whatsapp', 'email', 'hours'].map(k => (
              <div key={k}>
                <label className="text-xs text-gray-500 capitalize">{k}</label>
                <input className={inp} value={company[k] || ''} onChange={e => setCompany({ ...company, [k]: e.target.value })} />
              </div>
            ))}
            <button onClick={saveCompany} className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm">Simpan Info</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
