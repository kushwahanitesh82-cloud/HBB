import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, MessageCircle, Settings, X } from 'lucide-react';
import { useWhatsApp } from '../context/WhatsAppContext';
import { useLang } from '../hooks/useLang';

export const WhatsAppModal: React.FC = () => {
  const { modalState, closeEnquiry } = useWhatsApp();
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  if (!modalState.isOpen) return null;

  const message =
    modalState.customMessage ||
    `Hello Hindustan Bij Bhandar, I want information about ${modalState.productName}. Please share details and availability.`;

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#17251B]/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-[#DCEAD9] animate-fade-up">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF5E9] text-[#237A43]">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#17251B]">{t('whatsappModal.title')}</h3>
              <p className="text-xs text-[#68766B]">{t('whatsappModal.subtitle')}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeEnquiry}
            className="rounded-xl p-1.5 text-[#68766B] hover:bg-[#EAF5E9] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 rounded-2xl border border-[#F2D57E] bg-[#FFFBEB] p-3.5 text-xs text-[#73510A] leading-relaxed">
          {t('whatsappModal.noNumberWarning')}
        </div>

        <div className="mt-4">
          <label className="block text-xs font-semibold text-[#68766B] mb-1.5">
            {t('whatsappModal.messageLabel')}
          </label>
          <textarea
            readOnly
            rows={4}
            value={message}
            className="w-full rounded-2xl border border-[#DCEAD9] bg-[#FAFCF8] p-3 text-sm text-[#17251B] focus:outline-none"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/about"
            onClick={closeEnquiry}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#237A43] hover:underline"
          >
            <Settings className="h-3.5 w-3.5" />
            <span>{t('nav.about')}</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyMessage}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCEAD9] bg-white px-4 py-2.5 text-xs font-semibold text-[#17251B] hover:bg-[#EAF5E9] cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4 text-[#237A43]" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? t('whatsappModal.copied') : t('whatsappModal.copyMessage')}</span>
            </button>
            <Link
              to={`/contact?topic=${encodeURIComponent(modalState.productName)}`}
              onClick={closeEnquiry}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#237A43] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#164B30]"
            >
              <span>{t('nav.contact')}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
