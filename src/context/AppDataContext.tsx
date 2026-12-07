import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_FAQS, DEFAULT_SEED_CATEGORIES, DEFAULT_SITE_SETTINGS } from '../data/categoriesAndSettings';
import { DEFAULT_CROPS } from '../data/cropsData';
import { DEFAULT_CALENDAR, DEFAULT_DISEASES, DEFAULT_ORGANIC_TOPICS } from '../data/diseasesAndOrganic';
import { DEFAULT_FERTILIZERS, DEFAULT_MEDICINES } from '../data/fertilizersAndMedicines';
import { DEFAULT_ARTICLES, DEFAULT_PRODUCTS } from '../data/articlesAndProducts';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  AppDatabaseState,
  CalendarEntry,
  CropGuide,
  DiseaseItem,
  FAQItem,
  FarmingArticle,
  FertilizerItem,
  MedicineItem,
  OrganicTopic,
  ProductItem,
  SeedCategory,
  SiteSettings,
} from '../types/agriculture';

const STORAGE_KEY = 'hbb_platform_state_v2';

const DEFAULT_STATE: AppDatabaseState = {
  categories: DEFAULT_SEED_CATEGORIES,
  crops: DEFAULT_CROPS,
  customSeeds: [],
  customAgriProducts: [],
  products: DEFAULT_PRODUCTS,
  fertilizers: DEFAULT_FERTILIZERS,
  medicines: DEFAULT_MEDICINES,
  diseases: DEFAULT_DISEASES,
  organicTopics: DEFAULT_ORGANIC_TOPICS,
  articles: DEFAULT_ARTICLES,
  faqs: DEFAULT_FAQS,
  settings: DEFAULT_SITE_SETTINGS,
};

interface AppDataContextValue {
  state: AppDatabaseState;
  calendar: CalendarEntry[];
  loading: boolean;
  isSupabaseMode: boolean;
  isAdminAuthenticated: boolean;
  adminEmail: string | null;
  loginAdmin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  loginDemoAdmin: () => void;
  logoutAdmin: () => Promise<void>;
  updateSection: <K extends keyof AppDatabaseState>(key: K, value: AppDatabaseState[K]) => Promise<void>;
  uploadImage: (file: File) => Promise<string>;
  submitContactEnquiry: (payload: { name: string; phone: string; village: string; topic: string; message: string }) => Promise<void>;
  resetToDefaults: () => Promise<void>;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

function loadInitialLocalState(): AppDatabaseState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AppDatabaseState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      customSeeds: parsed.customSeeds || [],
      customAgriProducts: parsed.customAgriProducts || [],
      settings: {
        ...DEFAULT_SITE_SETTINGS,
        ...(parsed.settings || {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export const AppDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppDatabaseState>(loadInitialLocalState);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('hbb_demo_admin') === 'true';
  });
  const [adminEmail, setAdminEmail] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('hbb_demo_admin') === 'true' ? 'demo-admin@hindustanbijbhandar.local' : null;
  });

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      return;
    }

    let cancelled = false;

    async function hydrateFromSupabase() {
      if (!supabase) return;
      try {
        const { data: rows, error } = await supabase.from('cms_collections').select('key, data');
        if (!error && rows && rows.length > 0 && !cancelled) {
          const next = { ...DEFAULT_STATE };
          for (const row of rows) {
            const k = row.key as keyof AppDatabaseState;
            if (k in next && row.data) {
              (next as Record<string, unknown>)[k] = row.data;
            }
          }
          setState(next);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        }

        const { data: sessionData } = await supabase.auth.getSession();
        const user = sessionData.session?.user;
        if (user && !cancelled) {
          const { data: prof } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .maybeSingle();
          if (prof && (prof.role === 'admin' || prof.role === 'editor')) {
            setIsAdminAuthenticated(true);
            setAdminEmail(user.email ?? null);
          }
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    hydrateFromSupabase();
    return () => {
      cancelled = true;
    };
  }, []);

  const persistLocal = (next: AppDatabaseState) => {
    setState(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  };

  const updateSection = async <K extends keyof AppDatabaseState>(key: K, value: AppDatabaseState[K]) => {
    const next = { ...state, [key]: value };
    persistLocal(next);
    if (isSupabaseConfigured && supabase) {
      await supabase.from('cms_collections').upsert({ key, data: value, updated_at: new Date().toISOString() });
    }
  };

  const loginAdmin = async (email: string, password: string): Promise<{ ok: boolean; error?: string }> => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error || !data.user) {
        return { ok: false, error: error?.message || 'Authentication failed' };
      }
      const { data: prof } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .maybeSingle();
      if (!prof || (prof.role !== 'admin' && prof.role !== 'editor')) {
        await supabase.auth.signOut();
        return { ok: false, error: 'Insufficient role permissions (admin/editor required).' };
      }
      setIsAdminAuthenticated(true);
      setAdminEmail(data.user.email ?? email);
      return { ok: true };
    }
    return { ok: false, error: 'Supabase is not configured. Use Demo Admin Mode for local editing.' };
  };

  const loginDemoAdmin = () => {
    setIsAdminAuthenticated(true);
    setAdminEmail('demo-admin@hindustanbijbhandar.local');
    if (typeof window !== 'undefined') {
      localStorage.setItem('hbb_demo_admin', 'true');
    }
  };

  const logoutAdmin = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setIsAdminAuthenticated(false);
    setAdminEmail(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('hbb_demo_admin');
    }
  };

  const uploadImage = async (file: File): Promise<string> => {
    if (isSupabaseConfigured && supabase) {
      const ext = file.name.split('.').pop() || 'png';
      const filePath = `uploads/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage.from('agriculture-media').upload(filePath, file);
      if (!error) {
        const { data } = supabase.storage.from('agriculture-media').getPublicUrl(filePath);
        return data.publicUrl;
      }
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to read image file'));
      reader.readAsDataURL(file);
    });
  };

  const submitContactEnquiry = async (payload: {
    name: string;
    phone: string;
    village: string;
    topic: string;
    message: string;
  }) => {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('enquiries').insert(payload);
    } else if (typeof window !== 'undefined') {
      const existing = JSON.parse(localStorage.getItem('hbb_enquiries') || '[]');
      existing.unshift({ ...payload, createdAt: new Date().toISOString() });
      localStorage.setItem('hbb_enquiries', JSON.stringify(existing));
    }
  };

  const resetToDefaults = async () => {
    persistLocal(DEFAULT_STATE);
    if (isSupabaseConfigured && supabase) {
      const entries = Object.entries(DEFAULT_STATE).map(([key, data]) => ({
        key,
        data,
        updated_at: new Date().toISOString(),
      }));
      await supabase.from('cms_collections').upsert(entries);
    }
  };

  return (
    <AppDataContext.Provider
      value={{
        state,
        calendar: DEFAULT_CALENDAR,
        loading,
        isSupabaseMode: isSupabaseConfigured,
        isAdminAuthenticated,
        adminEmail,
        loginAdmin,
        loginDemoAdmin,
        logoutAdmin,
        updateSection,
        uploadImage,
        submitContactEnquiry,
        resetToDefaults,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used inside AppDataProvider');
  return ctx;
}

export type {
  SeedCategory,
  CropGuide,
  ProductItem,
  FertilizerItem,
  MedicineItem,
  DiseaseItem,
  OrganicTopic,
  FarmingArticle,
  FAQItem,
  SiteSettings,
};
