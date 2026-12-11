import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  FileBarChart2,
  Lock,
  Play,
  RotateCcw,
  User,
  Users,
} from 'lucide-react';
import { SECTIONS } from '../data/inventory';
import { getOverallCompletionStats, getSectionCompletionStats } from '../engine/scoring';
import { hasDeviceActivityForRecord } from '../storage/records';
import { ActorRole, AssessmentRecord, SectionId } from '../types/inventory';

interface SessionHubProps {
  record: AssessmentRecord;
  activeRole: ActorRole;
  isReportVerified: boolean;
  onChangeRole: (role: ActorRole) => void;
  onStartSession: (role: ActorRole, sectionId: SectionId) => void;
  onOpenReport: () => void;
}

export const SessionHub: React.FC<SessionHubProps> = ({
  record,
  activeRole,
  isReportVerified,
  onChangeRole,
  onStartSession,
  onOpenReport,
}) => {
  const [copied, setCopied] = useState(false);
  const [showPin, setShowPin] = useState(false);

  const childOverall = getOverallCompletionStats(record.childAnswers);
  const parentOverall = getOverallCompletionStats(record.parentAnswers);

  const currentAnswers = activeRole === 'child' ? record.childAnswers : record.parentAnswers;
  const canShowPinHere =
    isReportVerified ||
    hasDeviceActivityForRecord(record.id) ||
    (childOverall.answered === 0 && parentOverall.answered === 0);

  const handleCopyCredentials = async () => {
    try {
      await navigator.clipboard.writeText(`Kayıt Kimliği: ${record.id} | Şifre: ${record.pin}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API might be unavailable
    }
  };

  const accentMap = {
    violet: {
      bg: 'bg-violet-50',
      border: 'border-violet-200',
      text: 'text-violet-800',
      bar: 'bg-violet-600',
      btn: 'bg-violet-700 hover:bg-violet-800 text-white',
    },
    orange: {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      text: 'text-orange-800',
      bar: 'bg-orange-500',
      btn: 'bg-orange-600 hover:bg-orange-700 text-white',
    },
    emerald: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      text: 'text-emerald-800',
      bar: 'bg-emerald-600',
      btn: 'bg-emerald-700 hover:bg-emerald-800 text-white',
    },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Top Record Summary Bar */}
      <section className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-medium text-stone-500">Kayıt Kimliği:</span>
            <span className="font-mono text-base font-semibold text-stone-900 tracking-wide">
              {record.id}
            </span>

            {canShowPinHere && (
              <>
                <span aria-hidden="true" className="text-stone-300">
                  ·
                </span>
                <span className="text-xs font-medium text-stone-500">Şifre:</span>
                <span className="font-mono text-sm font-bold text-violet-800 tracking-widest tabular-nums">
                  {showPin ? record.pin : '••••'}
                </span>
                <button
                  type="button"
                  onClick={() => setShowPin((p) => !p)}
                  aria-label={showPin ? 'Şifreyi gizle' : 'Şifreyi göster'}
                  className="min-h-[36px] px-2.5 py-1 rounded-lg border border-stone-200 hover:bg-stone-50 text-xs font-medium text-stone-600 inline-flex items-center gap-1"
                >
                  {showPin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showPin ? 'Gizle' : 'Göster'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyCredentials}
                  className="min-h-[36px] px-2.5 py-1 rounded-lg border border-stone-200 hover:bg-stone-50 text-xs font-medium text-stone-600 inline-flex items-center gap-1.5 transition-colors"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? 'Kopyalandı' : 'Bilgileri Kopyala'}</span>
                </button>
              </>
            )}
          </div>
          <p className="text-sm text-stone-600">
            İstediğin oturumda ara verebilir, kayıt kimliğin ve 4 haneli şifrenle kaldığın yerden
            devam edebilirsin.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex items-center gap-4 px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200/80 text-xs sm:text-sm">
            <div>
              <div className="text-stone-500">Çocuk Akışı</div>
              <div className="font-bold text-stone-900 tabular-nums">
                {childOverall.answered} / {childOverall.total} (%{childOverall.percentage})
              </div>
            </div>
            <div className="w-px h-7 bg-stone-200" />
            <div>
              <div className="text-stone-500">Veli Akışı</div>
              <div className="font-bold text-stone-900 tabular-nums">
                {parentOverall.answered} / {parentOverall.total} (%{parentOverall.percentage})
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenReport}
            disabled={childOverall.answered === 0 && parentOverall.answered === 0}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 disabled:bg-stone-200 disabled:text-stone-400 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            {!isReportVerified ? <Lock className="w-4 h-4" /> : <FileBarChart2 className="w-4 h-4" />}
            <span>Raporu Görüntüle</span>
          </button>
        </div>
      </section>

      {/* Actor Role Segmented Switch */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
            {activeRole === 'child' ? 'Öğrenci Keşif Oturumları' : 'Veli Gözlem Oturumları'}
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            {activeRole === 'child'
              ? 'Toplam 3 kısa oturum var. Sırayla veya dilediğin oturumdan başlayabilirsin.'
              : 'Çocuğunuzu günlük yaşamda gözlemlediğiniz kadarıyla 3 oturumu tamamlayabilirsiniz.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Yanıtlayan kişi seçimi"
          className="inline-flex p-1 rounded-xl bg-stone-200/70 border border-stone-200 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeRole === 'child'}
            onClick={() => onChangeRole('child')}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-all whitespace-nowrap shrink-0 ${
              activeRole === 'child'
                ? 'bg-white text-violet-800 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Çocuk Akışı</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeRole === 'parent'}
            onClick={() => onChangeRole('parent')}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-all whitespace-nowrap shrink-0 ${
              activeRole === 'parent'
                ? 'bg-white text-orange-800 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Veli Akışı</span>
          </button>
        </div>
      </section>

      {/* 3 Session Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SECTIONS.map((sec) => {
          const stats = getSectionCompletionStats(currentAnswers, sec.id);
          const theme = accentMap[sec.accentColor];
          const introText = activeRole === 'child' ? sec.childIntroText : sec.parentIntroText;

          return (
            <div
              key={sec.id}
              className="bg-white border border-stone-200/90 rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className={theme.text}>{sec.sessionNumber}. Oturum</span>
                  <span className="text-stone-500 tabular-nums">
                    {stats.answered} / {stats.total} madde
                  </span>
                </div>

                <h2 className="font-display text-xl font-bold text-stone-900">{sec.title}</h2>

                <p className="text-sm text-stone-600 leading-relaxed">{introText}</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-stone-500">İlerleme</span>
                    <span className="font-semibold text-stone-800 tabular-nums">
                      %{stats.percentage}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-stone-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${theme.bar}`}
                      style={{ width: `${stats.percentage}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onStartSession(activeRole, sec.id)}
                  className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all ${
                    stats.isComplete
                      ? 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                      : theme.btn
                  }`}
                >
                  {stats.isComplete ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Yanıtları Gözden Geçir</span>
                    </>
                  ) : stats.answered > 0 ? (
                    <>
                      <RotateCcw className="w-4 h-4" />
                      <span>Devam Et</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>Oturuma Başla</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Hint to switch to other actor when one finishes */}
      <section className="bg-stone-100/80 border border-stone-200/80 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-sm text-stone-700">
          {activeRole === 'child'
            ? 'Oturumlarını tamamladığında sonuçları velinle karşılaştırmak için sağ üstteki sekmeden Veli Akışına geçebilirsiniz.'
            : 'Veli gözlemlerini tamamladıktan sonra raporu görüntüleyerek çocuğunuzun yanıtlarıyla yan yana inceleyebilirsiniz.'}
        </div>
        <button
          type="button"
          onClick={() => onChangeRole(activeRole === 'child' ? 'parent' : 'child')}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-stone-300 hover:bg-stone-50 text-sm font-semibold text-stone-800 inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span>{activeRole === 'child' ? 'Veli Akışına Geç' : 'Çocuk Akışına Geç'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
};
