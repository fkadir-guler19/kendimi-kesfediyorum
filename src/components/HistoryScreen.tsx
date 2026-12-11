import React, { useEffect, useState } from 'react';
import {
  Eye,
  EyeOff,
  FileBarChart2,
  FolderOpen,
  KeyRound,
  Lock,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { getOverallCompletionStats } from '../engine/scoring';
import {
  getLockoutState,
  MAX_PIN_ATTEMPTS,
  recordFailedPinAttempt,
  resetPinLockout,
  sanitizePinInput,
  verifyRecordCredentials,
} from '../storage/records';
import { AssessmentRecord } from '../types/inventory';

interface HistoryScreenProps {
  records: AssessmentRecord[];
  activeRecordId: string | null;
  unlockedSessionIds: Set<string>;
  verifiedReportIds: Set<string>;
  onSelectRecord: (recordId: string) => void;
  onOpenReport: (recordId: string) => void;
  onUnlockSuccess: (record: AssessmentRecord) => void;
  onDeleteRecord: (recordId: string) => void;
  onCreateNew: () => void;
  onCreateSample: () => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({
  records,
  activeRecordId,
  unlockedSessionIds,
  verifiedReportIds,
  onSelectRecord,
  onOpenReport,
  onUnlockSuccess,
  onDeleteRecord,
  onCreateNew,
  onCreateSample,
}) => {
  const [searchId, setSearchId] = useState('');
  const [searchPin, setSearchPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [lockoutSeconds, setLockoutSeconds] = useState<number>(() => {
    const st = getLockoutState();
    if (st.lockedUntil && st.lockedUntil > Date.now()) {
      return Math.ceil((st.lockedUntil - Date.now()) / 1000);
    }
    return 0;
  });

  useEffect(() => {
    if (lockoutSeconds <= 0) return;
    const timer = window.setInterval(() => {
      const st = getLockoutState();
      if (st.lockedUntil && st.lockedUntil > Date.now()) {
        setLockoutSeconds(Math.ceil((st.lockedUntil - Date.now()) / 1000));
      } else {
        setLockoutSeconds(0);
        setSearchError('');
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [lockoutSeconds]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const st = getLockoutState();
    if (st.lockedUntil && st.lockedUntil > Date.now()) {
      setLockoutSeconds(Math.ceil((st.lockedUntil - Date.now()) / 1000));
      return;
    }

    const cleanId = searchId.trim().toUpperCase();
    const cleanPin = sanitizePinInput(searchPin);

    if (!cleanId || cleanPin.length !== 4) {
      setSearchError('Lütfen kayıt kimliği ve 4 haneli şifreyi eksiksiz girin.');
      return;
    }

    const matched = verifyRecordCredentials(cleanId, cleanPin);
    if (!matched) {
      const next = recordFailedPinAttempt();
      if (next.lockedUntil && next.lockedUntil > Date.now()) {
        setLockoutSeconds(Math.ceil((next.lockedUntil - Date.now()) / 1000));
        setSearchError('');
      } else {
        const remaining = Math.max(MAX_PIN_ATTEMPTS - next.failedAttempts, 0);
        setSearchError(
          `Kayıt bulunamadı. Kayıt kimliği ve şifre bilgilerinizi kontrol edip tekrar deneyin (Kalan deneme: ${remaining}).`
        );
      }
      return;
    }

    resetPinLockout();
    setSearchError('');
    setSearchPin('');
    onUnlockSuccess(matched);
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('tr-TR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  const isLocked = lockoutSeconds > 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
            Geçmiş Değerlendirmeler
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Kayıtlı değerlendirmelere ve raporlara yalnızca Kayıt Kimliği ve 4 haneli şifre ile
            erişilebilir.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onCreateSample}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-xs sm:text-sm font-semibold text-stone-700 inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-4 h-4 text-orange-600" />
            <span>Örnek Kayıt Oluştur</span>
          </button>
          <button
            type="button"
            onClick={onCreateNew}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Yeni Kayıt</span>
          </button>
        </div>
      </div>

      {/* Record ID + PIN Lookup */}
      <form
        onSubmit={handleSearch}
        className="bg-white border border-stone-200/90 rounded-2xl p-4 sm:p-5 space-y-3"
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-stone-800">
          <KeyRound className="w-4 h-4 text-violet-700" />
          <span>Kayıt Kimliği ve 4 Haneli Şifre ile Aç</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <input
            type="text"
            disabled={isLocked}
            value={searchId}
            onChange={(e) => {
              setSearchId(e.target.value.toUpperCase());
              if (searchError) setSearchError('');
            }}
            placeholder="Kayıt Kimliği (Örn: KSF-8A2B)"
            aria-label="Kayıt Kimliği"
            className="sm:col-span-5 min-h-[44px] px-4 py-2 rounded-xl border border-stone-300 bg-stone-50 font-mono text-sm uppercase placeholder:normal-case placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-violet-600 focus:bg-white"
          />

          <div className="sm:col-span-4 relative">
            <input
              type={showPin ? 'text' : 'password'}
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={4}
              disabled={isLocked}
              value={searchPin}
              onChange={(e) => {
                setSearchPin(sanitizePinInput(e.target.value));
                if (searchError) setSearchError('');
              }}
              placeholder="4 Haneli Şifre"
              aria-label="4 Haneli Şifre"
              className="w-full min-h-[44px] pl-4 pr-11 py-2 rounded-xl border border-stone-300 bg-stone-50 font-mono text-sm tracking-[0.25em] placeholder:tracking-normal placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-violet-600 focus:bg-white tabular-nums"
            />
            <button
              type="button"
              onClick={() => setShowPin((p) => !p)}
              aria-label={showPin ? 'Şifreyi gizle' : 'Şifreyi göster'}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] rounded-lg text-stone-500 hover:text-stone-800 flex items-center justify-center"
            >
              {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <button
            type="submit"
            disabled={isLocked}
            className="sm:col-span-3 min-h-[44px] px-5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 disabled:bg-stone-200 disabled:text-stone-400 text-white text-sm font-semibold whitespace-nowrap shrink-0"
          >
            Doğrula ve Git
          </button>
        </div>

        {isLocked && (
          <p role="alert" className="text-xs text-red-700 font-medium tabular-nums">
            Çok fazla hatalı deneme yapıldı. Güvenlik nedeniyle {lockoutSeconds} saniye bekleyin.
          </p>
        )}
        {!isLocked && searchError && (
          <p role="alert" className="text-xs text-red-700 font-medium">
            {searchError}
          </p>
        )}
      </form>

      {/* Records List */}
      {records.length === 0 ? (
        <div className="bg-white border border-stone-200/90 rounded-2xl p-8 sm:p-12 text-center space-y-4">
          <FolderOpen className="w-10 h-10 text-stone-400 mx-auto" />
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-stone-900">
              Henüz kayıtlı bir değerlendirme yok
            </h2>
            <p className="text-sm text-stone-600 max-w-md mx-auto">
              Yeni bir keşif başlatabilir veya rapor ekranlarını incelemek için örnek bir kayıt
              oluşturabilirsiniz.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {records.map((rec) => {
            const childStats = getOverallCompletionStats(rec.childAnswers);
            const parentStats = getOverallCompletionStats(rec.parentAnswers);
            const isActive = rec.id === activeRecordId;
            const sessionUnlocked = unlockedSessionIds.has(rec.id);
            const reportVerified = verifiedReportIds.has(rec.id);

            return (
              <div
                key={rec.id}
                className="bg-white border border-stone-200/90 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                    <span className="font-mono text-base font-bold text-stone-900">{rec.id}</span>
                    {isActive && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-violet-700">Aktif Kayıt</span>
                      </>
                    )}
                    {rec.isDemo && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-orange-700">Örnek Kayıt</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>Güncelleme: {formatDate(rec.updatedAt)}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-stone-700 tabular-nums">
                    <span>
                      Çocuk: <strong>%{childStats.percentage}</strong> ({childStats.answered}/
                      {childStats.total})
                    </span>
                    <span>
                      Veli: <strong>%{parentStats.percentage}</strong> ({parentStats.answered}/
                      {parentStats.total})
                    </span>
                    <span className="text-stone-500">
                      Veli Onayı: {rec.parentApproved ? 'Onaylandı' : 'Bekleniyor'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectRecord(rec.id)}
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-stone-300 hover:bg-stone-50 text-sm font-semibold text-stone-800 inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    {!sessionUnlocked && <Lock className="w-3.5 h-3.5 text-stone-500" />}
                    <span>Oturumları Aç</span>
                  </button>
                  <button
                    type="button"
                    disabled={childStats.answered === 0 && parentStats.answered === 0}
                    onClick={() => onOpenReport(rec.id)}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-violet-700 hover:bg-violet-800 disabled:bg-stone-200 disabled:text-stone-400 text-white text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    {!reportVerified ? (
                      <Lock className="w-3.5 h-3.5" />
                    ) : (
                      <FileBarChart2 className="w-4 h-4" />
                    )}
                    <span>Rapor</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteRecord(rec.id)}
                    aria-label={`${rec.id} kaydını sil`}
                    className="min-h-[44px] min-w-[44px] px-2.5 rounded-xl border border-stone-200 hover:bg-red-50 hover:border-red-200 text-stone-500 hover:text-red-700 inline-flex items-center justify-center transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
