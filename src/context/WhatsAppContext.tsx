import React, { createContext, useContext, useState } from 'react';
import { useAppData } from './AppDataContext';

interface WhatsAppModalState {
  isOpen: boolean;
  productName: string;
  customMessage?: string;
}

interface WhatsAppContextValue {
  openProductEnquiry: (productName: string, customMessage?: string) => void;
  closeEnquiry: () => void;
  modalState: WhatsAppModalState;
  buildWhatsAppUrl: (message: string) => string | null;
}

const WhatsAppContext = createContext<WhatsAppContextValue | null>(null);

export const WhatsAppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useAppData();
  const [modalState, setModalState] = useState<WhatsAppModalState>({
    isOpen: false,
    productName: '',
  });

  const cleanNumber = (state.settings.whatsappNumber || '').replace(/[^\d]/g, '');

  const buildWhatsAppUrl = (message: string): string | null => {
    if (!cleanNumber || cleanNumber.length < 10) return null;
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  };

  const openProductEnquiry = (productName: string, customMessage?: string) => {
    const message =
      customMessage ||
      `Hello Hindustan Bij Bhandar, I want information about ${productName}. Please share details and availability.`;
    const url = buildWhatsAppUrl(message);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setModalState({
      isOpen: true,
      productName,
      customMessage: message,
    });
  };

  const closeEnquiry = () => setModalState((prev) => ({ ...prev, isOpen: false }));

  return (
    <WhatsAppContext.Provider value={{ openProductEnquiry, closeEnquiry, modalState, buildWhatsAppUrl }}>
      {children}
    </WhatsAppContext.Provider>
  );
};

export function useWhatsApp() {
  const ctx = useContext(WhatsAppContext);
  if (!ctx) throw new Error('useWhatsApp must be used inside WhatsAppProvider');
  return ctx;
}
