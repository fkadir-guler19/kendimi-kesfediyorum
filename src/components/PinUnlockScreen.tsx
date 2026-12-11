import React, { useEffect, useState } from 'react';
import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import {
  getLockoutState,
  getRecordById,
  hasDeviceActivityForRecord,
  MAX_PIN_ATTEMPTS,
  recordFailedPinAttempt,
  resetPinLockout,
  sanitizePinInput,
  verifyRecordCredentials,
} from '../storage/records';
import { AssessmentRecord } from '../types/inventory';

interface PinUnlockScreenProps {
  title?: string;
  description?: string;
  prefilledRecordId?: string | null;
  lockRecordIdField?: boolean;
  allowSameDeviceRecovery?: boolean;
  onSuccess: (record: AssessmentRecord) => void;
  onCancel: () => void;
}

export const PinUnlockScreen: React.FC<PinUnlockScreenProps> = ({
  title = 'Kayıt Doğrulama',
  description = 'Kayda veya rapora erişmek için Kayıt Kimliği ve 4 haneli şifrenizi girin.',
  prefilledRecordId = '',
  lockRecordIdField = false,
  allowSameDeviceRecovery = false,
  onSuccess,
  onCancel,
}) => {
  const [recordIdInput, setRecordIdInput] = useState(prefilledRecordId ?? '');
  const [pinInput, setPinInput] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [revealedPin, setRevealedPin] = useState<string | null>(null);
  const [lockoutSeconds, setLockoutSeconds] = useState<number>(() => {
    const st = getLockoutState();
    if (st.lockedUntil && st.lockedUntil > Date.now()) {
      return Math.ceil((st.lockedUntil - Date.now()) / 1000);
    }
    return 0;
  });

  useEffect(() => {
    setRecordIdInput(prefilledRecordId ?? '');
    setPinInput('');
    setErrorMsg('');
    setRevealedPin(null);
  }, [prefilledRecordId]);

  useEffect(() => {
    if (lockoutSeconds <= 0) return;
    const timer = window.setInterval(() => {
      const st = getLockoutState();
      if (st.lockedUntil && st.lockedUntil > Date.now()) {
        setLockoutSeconds(Math.ceil((st.lockedUntil - Date.now()) / 1000));
      } else {
        setLockoutSeconds(0);
        setErrorMsg('');
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [lockoutSeconds]);

  const canShowForgotOnThisDevice =
    allowSameDeviceRecovery &&
    Boolean(prefilledRecordId) &&
    hasDeviceActivityForRecord(prefilledRecordId ?? '');

  const handlePinChange = (raw: string) => {
    const clean = sanitizePinInput(raw);
    setPinInput(clean);
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const currentLockout = getLockoutState();
    if (currentLockout.lockedUntil && currentLockout.lockedUntil > Date.now()) {
      const secs = Math.ceil((currentLockout.lockedUntil - Date.now()) / 1000);
      setLockoutSeconds(secs);
      return;
    }

    const cleanId = recordIdInput.trim().toUpperCase();
    const cleanPin = sanitizePinInput(pinInput);

    if (!cleanId || cleanPin.length !== 4) {
      setErrorMsg('Lütfen kayıt kimliğini ve 4 haneli rakam şifresini eksiksiz girin.');
      return;
    }

    const matched = verifyRecordCredentials(cleanId, cleanPin);
    if (!matched) {
      const nextState = recordFailedPinAttempt();
      if (nextState.lockedUntil && nextState.lockedUntil > Date.now()) {
        const secs = Math.ceil((nextState.lockedUntil - Date.now()) / 1000);
        setLockoutSeconds(secs);
        setErrorMsg('');
      } else {
        const remaining = Math.max(MAX_PIN_ATTEMPTS - nextState.failedAttempts, 0);
        // Bilgi sızdırmayan genel hata mesajı: kimlik mi şifre mi hatalı açık edilmez
        setErrorMsg(
          `Kayıt bulunamadı. Kayıt kimliği ve şifre bilgilerinizi kontrol edip tekrar deneyin (Kalan deneme: ${remaining}).`
        );
      }
      return;
    }

    resetPinLockout();
    setErrorMsg('');
    onSuccess(matched);
  };

  const handleRevealLocalPin = () => {
    if (!canShowForgotOnThisDevice || !prefilledRecordId) return;
    const rec = getRecordById(prefilledRecordId);
    if (rec) {
      setRevealedPin(rec.pin);
    }
  };

  const isLocked = lockoutSeconds > 0;

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-stone-900">{title}</h1>
            <p className="text-sm text-stone-600 mt-1 leading-relaxed">{description}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="unlock-record-id" className="block text-xs font-semibold text-stone-700">
              Kayıt Kimliği
            </label>
            <input
              id="unlock-record-id"
              type="text"
              value={recordIdInput}
              readOnly={lockRecordIdField}
              disabled={isLocked}
              onChange={(e) => {
                setRecordIdInput(e.target.value.toUpperCase());
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="Örn: KSF-J4S2"
              autoComplete="off"
              className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl border font-mono text-base uppercase placeholder:normal-case placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-violet-600 ${
                lockRecordIdField
                  ? 'border-stone-200 bg-stone-100 text-stone-700'
                  : 'border-stone-300 bg-stone-50 text-stone-900 focus:bg-white'
              }`}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="unlock-pin" className="block text-xs font-semibold text-stone-700">
              4 Haneli Şifre (PIN)
            </label>
            <div className="relative">
              <input
                id="unlock-pin"
                type={showPin ? 'text' : 'password'}
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={4}
                disabled={isLocked}
                value={pinInput}
                onChange={(e) => handlePinChange(e.target.value)}
                placeholder="••••"
                autoComplete="off"
                className="w-full min-h-[48px] pl-4 pr-12 py-2.5 rounded-xl border border-stone-300 bg-stone-50 focus:bg-white font-mono text-lg tracking-[0.35em] text-stone-900 focus:outline-none focus:ring-2 focus:ring-violet-600 tabular-nums"
              />
              <button
                type="button"
                onClick={() => setShowPin((prev) => !prev)}
                aria-label={showPin ? 'Şifreyi gizle' : 'Şifreyi göster'}
                className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] rounded-lg text-stone-500 hover:text-stone-800 flex items-center justify-center"
              >
                {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[11px] text-stone-500">Yalnızca 4 rakamdan oluşur (0000–9999).</p>
          </div>

          {isLocked && (
            <div
              role="alert"
              className="bg-red-50 border border-red-200 rounded-xl p-3.5 text-sm text-red-900 font-medium tabular-nums"
            >
              Çok fazla hatalı deneme yapıldı. Güvenlik nedeniyle {lockoutSeconds} saniye bekleyin.
            </div>
          )}

          {!isLocked && errorMsg && (
            <div
              role="alert"
              className="bg-red-50 border border-red-200 rounded-xl p-3.5 text-xs sm:text-sm text-red-900 font-medium"
            >
              {errorMsg}
            </div>
          )}

          {canShowForgotOnThisDevice && (
            <div className="pt-1">
              {!revealedPin ? (
                <button
                  type="button"
                  onClick={handleRevealLocalPin}
                  className="text-xs font-semibold text-violet-700 hover:text-violet-900 underline underline-offset-2 min-h-[36px] inline-flex items-center gap-1.5"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Şifremi unuttum (Bu cihazda daha önce yanıt girildi)</span>
                </button>
              ) : (
                <div className="bg-violet-50 border border-violet-200 rounded-xl p-3 flex items-center justify-between text-xs sm:text-sm text-violet-950">
                  <span>Bu cihaza ait kayıt şifresi:</span>
                  <span className="font-mono text-base font-bold tracking-widest tabular-nums">
                    {revealedPin}
                  </span>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="min-h-[48px] px-4 py-2.5 rounded-xl border border-stone-300 hover:bg-stone-50 text-sm font-semibold text-stone-700 inline-flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Geri Dön</span>
            </button>

            <button
              type="submit"
              disabled={isLocked}
              className="min-h-[48px] px-6 py-2.5 rounded-xl bg-violet-700 hover:bg-violet-800 disabled:bg-stone-200 disabled:text-stone-400 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Doğrula ve Aç</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
