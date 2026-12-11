import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Compass, Eye, EyeOff, KeyRound, Lock, Sparkles, Users } from 'lucide-react';
import {
  getLockoutState,
  MAX_PIN_ATTEMPTS,
  recordFailedPinAttempt,
  resetPinLockout,
  sanitizePinInput,
  verifyRecordCredentials,
} from '../storage/records';
import { ActorRole, AssessmentRecord } from '../types/inventory';
import heroDiscoveryImg from '../assets/images/hero_discovery_compass_1796891403439.jpg';

interface WelcomeScreenProps {
  activeRecord: AssessmentRecord | null;
  isActiveUnlocked: boolean;
  recentRecordsCount: number;
  onStartAsRole: (role: ActorRole) => void;
  onResumeActive: (role?: ActorRole) => void;
  onUnlockSuccess: (record: AssessmentRecord) => void;
  onOpenHistory: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  activeRecord,
  isActiveUnlocked,
  recentRecordsCount,
  onStartAsRole,
  onResumeActive,
  onUnlockSuccess,
  onOpenHistory,
}) => {
  const [lookupCode, setLookupCode] = useState('');
  const [lookupPin, setLookupPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [imgError, setImgError] = useState(false);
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
        setLookupError('');
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [lockoutSeconds]);

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const st = getLockoutState();
    if (st.lockedUntil && st.lockedUntil > Date.now()) {
      setLockoutSeconds(Math.ceil((st.lockedUntil - Date.now()) / 1000));
      return;
    }

    const cleanId = lookupCode.trim().toUpperCase();
    const cleanPin = sanitizePinInput(lookupPin);

    if (!cleanId || cleanPin.length !== 4) {
      setLookupError('Lütfen kayıt kimliğini ve 4 haneli şifreyi birlikte girin.');
      return;
    }

    const matched = verifyRecordCredentials(cleanId, cleanPin);
    if (!matched) {
      const next = recordFailedPinAttempt();
      if (next.lockedUntil && next.lockedUntil > Date.now()) {
        setLockoutSeconds(Math.ceil((next.lockedUntil - Date.now()) / 1000));
        setLookupError('');
      } else {
        const remaining = Math.max(MAX_PIN_ATTEMPTS - next.failedAttempts, 0);
        setLookupError(
          `Kayıt bulunamadı. Kayıt kimliği ve şifre bilgilerinizi kontrol edip tekrar deneyin (Kalan deneme: ${remaining}).`
        );
      }
      return;
    }

    resetPinLockout();
    setLookupError('');
    setLookupPin('');
    onUnlockSuccess(matched);
  };

  const isLocked = lockoutSeconds > 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-10">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="space-y-4">
            <div className="text-xs sm:text-sm font-medium text-violet-700 flex items-center gap-2">
              <span>6. Sınıf Keşif Platformu</span>
              <span aria-hidden="true">·</span>
              <span className="text-stone-500">11–12 Yaş</span>
              <span aria-hidden="true">·</span>
              <span className="text-stone-500">3 Kısa Oturum</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-stone-900 leading-[1.15] [text-wrap:balance]">
              Neleri sevdiğini, nasıl öğrendiğini ve senin için nelerin değerli olduğunu keşfet.
            </h1>

            <p className="text-stone-600 text-base sm:text-[17px] leading-relaxed max-w-2xl">
              Kendimi Keşfediyorum, kesin etiketler veya meslek isimleri koymadan günlük meraklarını ve
              güçlü yanlarını fark etmeni sağlayan bir gelişim yolculuğudur. Öğrenci ve veli gözlemleri
              bir araya gelerek ortak bir keşif haritası oluşturur.
            </p>
          </div>

          <div className="pt-6 mt-6 border-t border-stone-100 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onStartAsRole('child')}
                className="min-h-[56px] px-5 py-3.5 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-left transition-all flex items-center justify-between gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
              >
                <div>
                  <div className="text-sm sm:text-base font-bold">Öğrenci Olarak Başla</div>
                  <div className="text-xs text-violet-100 mt-0.5">Kendi ilgi, beceri ve değerlerini keşfet</div>
                </div>
                <ArrowRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onStartAsRole('parent')}
                className="min-h-[56px] px-5 py-3.5 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-stone-900 text-left transition-all flex items-center justify-between gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              >
                <div>
                  <div className="text-sm sm:text-base font-bold text-orange-950">Veli Olarak Başla</div>
                  <div className="text-xs text-orange-800/80 mt-0.5">Günlük gözlemlerini paylaş</div>
                </div>
                <ArrowRight className="w-5 h-5 text-orange-700 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            {activeRecord && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-sm">
                <div className="text-stone-600 flex items-center gap-2">
                  <span>Son kayıt:</span>
                  <span className="font-mono font-semibold text-stone-900">{activeRecord.id}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onResumeActive()}
                  className="min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
                >
                  {!isActiveUnlocked && <Lock className="w-3.5 h-3.5" />}
                  <span>
                    {isActiveUnlocked ? 'Kaldığın Yerden Devam Et' : 'Şifreyle Kayda Dön'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Visual Slot */}
        <div className="lg:col-span-5 bg-white border border-stone-200/90 rounded-2xl overflow-hidden flex flex-col">
          <div className="relative flex-1 min-h-[220px] bg-gradient-to-br from-violet-50 via-orange-50/70 to-emerald-50">
            {!imgError ? (
              <img
                src={heroDiscoveryImg}
                alt="Defter, büyüteç, bitki, geometrik bloklar ve boya fırçalarından oluşan keşif masası illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover lg:h-full"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <Compass className="w-12 h-12 text-violet-600 mb-3" />
                <p className="font-display text-lg font-semibold text-stone-800">
                  Kendi Keşif Pusulanı Oluştur
                </p>
              </div>
            )}
          </div>
          <div className="p-5 border-t border-stone-100 bg-white">
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Her kayıt size özel 4 haneli bir şifre ile korunur. Kayıt kimliği ve şifre olmadan
              başka hiç kimse sonuçlarınıza erişemez.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Pillars Explanation */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-stone-200/90 rounded-2xl p-6 space-y-2.5">
          <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="font-display text-lg font-bold text-stone-900">1. İlgi, Beceri ve Değer</h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            107 madde 3 kısa oturuma bölünür: neleri sevdiğin (İlgi), neleri rahat yaptığın
            (Algılanan Beceri) ve neleri önemsediğin (Değerler).
          </p>
        </div>

        <div className="bg-white border border-stone-200/90 rounded-2xl p-6 space-y-2.5">
          <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <h2 className="font-display text-lg font-bold text-stone-900">2. Çocuk ve Veli Buluşması</h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Çocuk ve veli aynı konuları kendi pencerelerinden yanıtlar. Farklılıklar hata değil,
            birlikte konuşulacak keşif fırsatlarıdır.
          </p>
        </div>

        <div className="bg-white border border-stone-200/90 rounded-2xl p-6 space-y-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <h2 className="font-display text-lg font-bold text-stone-900">3. Kişisel Hikâye ve Öneriler</h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Güçlü görünen alanları bir araya getiren kişiye özel olumlu bir hikâye ve evde kolayca
            uygulanabilecek etkinlik fikirleri sunulur.
          </p>
        </div>
      </section>

      {/* Resume by Record ID + 4-Digit PIN */}
      <section className="bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-7 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <div className="flex items-center gap-2 text-stone-900 font-display font-bold text-lg">
              <KeyRound className="w-5 h-5 text-violet-700" />
              <h2>Kayıt Kimliği ve Şifre ile Kaydına Dön</h2>
            </div>
            <p className="text-sm text-stone-600">
              Daha önce başlattığın oturuma devam etmek veya raporunu görüntülemek için kayıt
              kimliğini ve 4 haneli şifreni birlikte gir.
            </p>
          </div>

          {recentRecordsCount > 0 && (
            <button
              type="button"
              onClick={onOpenHistory}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-stone-300 hover:bg-stone-50 text-stone-700 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              Geçmiş Kayıtlar ({recentRecordsCount})
            </button>
          )}
        </div>

        <form onSubmit={handleLookupSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-5">
            <label htmlFor="welcome-record-id" className="block text-xs font-semibold text-stone-600 mb-1">
              Kayıt Kimliği
            </label>
            <input
              id="welcome-record-id"
              type="text"
              disabled={isLocked}
              value={lookupCode}
              onChange={(e) => {
                setLookupCode(e.target.value.toUpperCase());
                if (lookupError) setLookupError('');
              }}
              placeholder="Örn: KSF-4A2B"
              autoComplete="off"
              className="w-full min-h-[46px] px-4 py-2 rounded-xl border border-stone-300 bg-stone-50 text-stone-900 font-mono text-sm uppercase placeholder:normal-case placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-violet-600 focus:bg-white"
            />
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="welcome-pin" className="block text-xs font-semibold text-stone-600 mb-1">
              4 Haneli Şifre
            </label>
            <div className="relative">
              <input
                id="welcome-pin"
                type={showPin ? 'text' : 'password'}
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={4}
                disabled={isLocked}
                value={lookupPin}
                onChange={(e) => {
                  setLookupPin(sanitizePinInput(e.target.value));
                  if (lookupError) setLookupError('');
                }}
                placeholder="••••"
                autoComplete="off"
                className="w-full min-h-[46px] pl-4 pr-11 py-2 rounded-xl border border-stone-300 bg-stone-50 text-stone-900 font-mono text-base tracking-[0.3em] focus:outline-none focus:ring-2 focus:ring-violet-600 focus:bg-white tabular-nums"
              />
              <button
                type="button"
                onClick={() => setShowPin((p) => !p)}
                aria-label={showPin ? 'Şifreyi gizle' : 'Şifreyi göster'}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] rounded-lg text-stone-500 hover:text-stone-800 flex items-center justify-center"
              >
                {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="sm:col-span-3 flex items-end">
            <button
              type="submit"
              disabled={isLocked}
              className="w-full min-h-[46px] px-5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 disabled:bg-stone-200 disabled:text-stone-400 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Kaydı Aç
            </button>
          </div>
        </form>

        {isLocked && (
          <p role="alert" className="text-xs sm:text-sm text-red-700 font-medium tabular-nums">
            Çok fazla hatalı deneme yapıldı. Güvenlik nedeniyle {lockoutSeconds} saniye bekleyin.
          </p>
        )}
        {!isLocked && lookupError && (
          <p role="alert" className="text-xs sm:text-sm text-red-700 font-medium">
            {lookupError}
          </p>
        )}
      </section>
    </div>
  );
};
