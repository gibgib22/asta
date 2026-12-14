import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { COMPANY as STATIC_COMPANY, SERVICES as STATIC_SERVICES } from '@/data/company';

export type Company = {
  name: string; brand: string; tagline: string; kbli: string; city: string;
  address: string; phone: string; whatsapp: string; email: string; hours: string;
};
export type Service = {
  id: string; slug: string; title: string; en: string; img: string;
  desc: string; modes: string[]; benefit: string; cargo: string;
};
export type Photo = { id: string; image_url: string; caption: string };

type Ctx = { company: Company; services: Service[]; gallery: Photo[]; loading: boolean; reload: () => void };

const fallbackServices: Service[] = STATIC_SERVICES.map(s => ({ ...s, slug: s.id }));
const fallbackGallery: Photo[] = STATIC_SERVICES.map((s, i) => ({ id: String(i), image_url: s.img, caption: s.title }));

const SiteContentContext = createContext<Ctx>({
  company: STATIC_COMPANY, services: fallbackServices, gallery: fallbackGallery, loading: true, reload: () => {},
});

export const useSiteContent = () => useContext(SiteContentContext);

export const SiteContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [company, setCompany] = useState<Company>(STATIC_COMPANY);
  const [services, setServices] = useState<Service[]>(fallbackServices);
  const [gallery, setGallery] = useState<Photo[]>(fallbackGallery);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const [ci, sv, gl] = await Promise.all([
        supabase.from('company_info').select('*').eq('id', 1).maybeSingle(),
        supabase.from('services').select('*').order('sort_order'),
        supabase.from('gallery_photos').select('*').order('sort_order'),
      ]);
      if (ci.data) setCompany(c => ({ ...c, ...ci.data }));
      if (sv.data && sv.data.length) {
        setServices(sv.data.map((r: any) => ({
          id: r.slug, slug: r.slug, title: r.title, en: r.en, img: r.img,
          desc: r.description, modes: r.modes || [], benefit: r.benefit, cargo: r.cargo,
        })));
      }
      if (gl.data && gl.data.length) {
        setGallery(gl.data.map((r: any) => ({ id: r.id, image_url: r.image_url, caption: r.caption })));
      }
    } catch (_) { /* fallback */ }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <SiteContentContext.Provider value={{ company, services, gallery, loading, reload: load }}>
      {children}
    </SiteContentContext.Provider>
  );
};
