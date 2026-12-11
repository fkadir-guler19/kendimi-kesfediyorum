import React, { useState } from 'react';
import { Check, Copy, KeyRound, ShieldAlert } from 'lucide-react';
import { AssessmentRecord } from '../types/inventory';

interface PinCredentialsModalProps {
  records: AssessmentRecord[];
  isMigrationNotice?: boolean;
  onAcknowledge: (recordIds: string[]) => void;
}

export const PinCredentialsModal: React.FC<PinCredentialsModalProps> = ({
  records,
  isMigrationNotice = false,
  onAcknowledge,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (records.length === 0) return null;

  const handleCopy = async (rec: AssessmentRecord) => {
    try {
      await navigator.clipboard.writeText(`Kayıt Kimliği: ${rec.id} | Şifre: ${rec.pin}`);
      setCopiedId(rec.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pin-modal-title"
    >
      <div className="bg-white border border-stone-200 rounded-2xl max-w-md w-full p-6 sm:p-7 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h2 id="pin-modal-title" className="font-display text-xl font-bold text-stone-900">
              {isMigrationNotice
                ? 'Mevcut Kaydınıza Şifre Atandı'
                : 'Kayıt Kimliği ve 4 Haneli Şifreniz'}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              {isMigrationNotice
                ? 'Güvenlik güncellemesi kapsamında şifresi olmayan kaydınız için otomatik 4 haneli şifre oluşturuldu.'
                : 'Yeni keşif kaydınız ve güvenlik şifreniz oluşturuldu.'}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {records.map((rec) => (
            <div
              key={rec.id}
              className="bg-stone-50 border border-stone-200 rounded-xl p-4 space-y-3"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-[11px] font-medium text-stone-500">Kayıt Kimliği</div>
                  <div className="font-mono text-lg font-bold text-stone-900 tracking-wide mt-0.5">
                    {rec.id}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-stone-500">4 Haneli Şifre</div>
                  <div className="font-mono text-lg font-bold text-violet-800 tracking-widest mt-0.5 tabular-nums">
                    {rec.pin}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(rec)}
                className="w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-100 text-xs font-semibold text-stone-700 inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                {copiedId === rec.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Kimlik ve Şifreyi Kopyala</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-xl p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-orange-950">
          <ShieldAlert className="w-4 h-4 text-orange-700 shrink-0 mt-0.5" />
          <p className="font-medium leading-relaxed">
            Bu bilgileri güvenli bir yere not edin, raporunuza ancak bunlarla ulaşabilirsiniz.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onAcknowledge(records.map((r) => r.id))}
          className="w-full min-h-[48px] px-5 py-2.5 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-sm font-semibold transition-colors"
        >
          Bilgileri Not Ettim, Devam Et
        </button>
      </div>
    </div>
  );
};
