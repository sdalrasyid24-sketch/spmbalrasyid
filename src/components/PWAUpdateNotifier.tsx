import React, { useEffect, useState } from 'react';
import { RefreshCw, X } from 'lucide-react';

export const PWA_UPDATE_READY_EVENT = 'spmb:pwa-update-ready';

export const PWAUpdateNotifier: React.FC = () => {
  const [updateReady, setUpdateReady] = useState(false);

  useEffect(() => {
    const onUpdateReady = () => {
      setUpdateReady(true);
    };
    window.addEventListener(PWA_UPDATE_READY_EVENT, onUpdateReady);
    return () => {
      window.removeEventListener(PWA_UPDATE_READY_EVENT, onUpdateReady);
    };
  }, []);

  if (!updateReady) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-2xl bg-slate-900 text-white shadow-2xl border border-slate-700 p-4 animate-in fade-in">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
          <RefreshCw size={18} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white">Pembaruan Aplikasi Tersedia</p>
          <p className="mt-0.5 text-xs text-slate-300 leading-relaxed">
            Fitur terbaru telah siap tanpa perlu instal ulang. Muat ulang sekarang setelah selesai mengisi data.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              <RefreshCw size={13} />
              Perbarui Sekarang
            </button>
            <button
              type="button"
              onClick={() => setUpdateReady(false)}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              Nanti
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setUpdateReady(false)}
          aria-label="Tutup pemberitahuan pembaruan"
          className="text-slate-400 hover:text-white"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};
