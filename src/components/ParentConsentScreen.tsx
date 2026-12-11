import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';

interface ParentConsentScreenProps {
  recordId: string;
  initiallyApproved: boolean;
  onApprove: () => void;
  onBack: () => void;
}

export const ParentConsentScreen: React.FC<ParentConsentScreenProps> = ({
  recordId,
  initiallyApproved,
  onApprove,
  onBack,
}) => {
  const [checked, setChecked] = useState(initiallyApproved);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-medium text-stone-500 font-mono">
              Kayıt: {recordId}
            </div>
            <h1 className="font-display text-2xl font-bold text-stone-900">
              Veli Onayı ve Bilgilendirme
            </h1>
          </div>
        </div>

        <div className="space-y-3 text-sm sm:text-base text-stone-700 leading-relaxed bg-stone-50 border border-stone-200/80 rounded-xl p-5">
          <p>
            Bu raporda yer alan bilgiler, 6. sınıf öğrencisinin kendi ifadeleri ile velisinin günlük
            yaşam gözlemlerini bir araya getiren bir farkındalık özetidir.
          </p>
          <ul className="space-y-2 list-disc list-inside text-stone-600 text-sm">
            <li>
              Sonuçlar kesin kişilik etiketi, psikolojik tanı veya meslek yönlendirmesi niteliği
              taşımaz.
            </li>
            <li>
              Puanlar yalnızca yanıtlanan maddeler üzerinden hesaplanır; &ldquo;Henüz
              denemedim&rdquo; veya &ldquo;Gözlemleme fırsatım olmadı&rdquo; yanıtları puanı
              düşürmez.
            </li>
            <li>
              Tüm yanıtlar yalnızca bu tarayıcıdaki yerel hafızada saklanır; ad, soyad veya okul
              numarası gibi kişisel veriler tutulmaz.
            </li>
          </ul>
        </div>

        <label className="flex items-start gap-3.5 p-4 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 cursor-pointer transition-colors min-h-[56px]">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="mt-0.5 w-5 h-5 rounded border-stone-300 text-violet-700 focus:ring-violet-600 shrink-0"
          />
          <span className="text-sm sm:text-base font-semibold text-stone-900">
            Veli olarak bu değerlendirmeyi onaylıyorum
          </span>
        </label>

        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[48px] px-5 py-2.5 rounded-xl border border-stone-300 hover:bg-stone-50 text-stone-700 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Oturumlara Dön</span>
          </button>

          <button
            type="button"
            disabled={!checked}
            onClick={onApprove}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-violet-700 hover:bg-violet-800 disabled:bg-stone-200 disabled:text-stone-400 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <span>Raporu Görüntüle</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
