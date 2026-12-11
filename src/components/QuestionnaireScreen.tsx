import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coffee,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import {
  CHILD_SCALE_OPTIONS,
  getDimensionsBySection,
  getItemsByDimension,
  getItemsBySection,
  PARENT_SCALE_OPTIONS,
  SECTIONS,
} from '../data/inventory';
import { getSectionCompletionStats } from '../engine/scoring';
import { ActorRole, AnswerValue, AssessmentRecord, SectionId } from '../types/inventory';

interface QuestionnaireScreenProps {
  record: AssessmentRecord;
  role: ActorRole;
  sectionId: SectionId;
  onSelectAnswer: (role: ActorRole, itemId: string, value: AnswerValue) => void;
  onUpdateCursor: (role: ActorRole, sectionId: SectionId, index: number) => void;
  onPauseAndExit: () => void;
  onSwitchSession: (nextSectionId: SectionId) => void;
  onOpenReport: () => void;
}

export const QuestionnaireScreen: React.FC<QuestionnaireScreenProps> = ({
  record,
  role,
  sectionId,
  onSelectAnswer,
  onUpdateCursor,
  onPauseAndExit,
  onSwitchSession,
  onOpenReport,
}) => {
  const section = SECTIONS.find((s) => s.id === sectionId)!;
  const items = useMemo(() => getItemsBySection(sectionId), [sectionId]);
  const dimensions = useMemo(() => getDimensionsBySection(sectionId), [sectionId]);

  const answers = role === 'child' ? record.childAnswers : record.parentAnswers;
  const stats = getSectionCompletionStats(answers, sectionId);

  const initialChildIdx = Math.min(
    Math.max(record.childCurrentIndex?.[sectionId] ?? 0, 0),
    items.length - 1
  );
  const initialParentDimIdx = Math.min(
    Math.max(record.parentCurrentDimIndex?.[sectionId] ?? 0, 0),
    dimensions.length - 1
  );

  const [childIndex, setChildIndex] = useState(initialChildIdx);
  const [parentDimIndex, setParentDimIndex] = useState(initialParentDimIdx);
  const [showIntro, setShowIntro] = useState(stats.answered === 0);
  const [showCompletedScreen, setShowCompletedScreen] = useState(false);

  const autoAdvanceTimer = useRef<number | null>(null);

  useEffect(() => {
    setChildIndex(
      Math.min(Math.max(record.childCurrentIndex?.[sectionId] ?? 0, 0), items.length - 1)
    );
    setParentDimIndex(
      Math.min(
        Math.max(record.parentCurrentDimIndex?.[sectionId] ?? 0, 0),
        dimensions.length - 1
      )
    );
    const s = getSectionCompletionStats(
      role === 'child' ? record.childAnswers : record.parentAnswers,
      sectionId
    );
    setShowIntro(s.answered === 0);
    setShowCompletedScreen(false);
    return () => {
      if (autoAdvanceTimer.current) {
        window.clearTimeout(autoAdvanceTimer.current);
      }
    };
  }, [sectionId, role, record.id]);

  const accentStyles = {
    violet: {
      bar: 'bg-violet-600',
      badge: 'text-violet-800',
      selected: 'bg-violet-700 text-white border-violet-700',
      primaryBtn: 'bg-violet-700 hover:bg-violet-800 text-white',
    },
    orange: {
      bar: 'bg-orange-500',
      badge: 'text-orange-800',
      selected: 'bg-orange-600 text-white border-orange-600',
      primaryBtn: 'bg-orange-600 hover:bg-orange-700 text-white',
    },
    emerald: {
      bar: 'bg-emerald-600',
      badge: 'text-emerald-800',
      selected: 'bg-emerald-700 text-white border-emerald-700',
      primaryBtn: 'bg-emerald-700 hover:bg-emerald-800 text-white',
    },
  }[section.accentColor];

  const nextSectionMap: Record<SectionId, SectionId | null> = {
    ilgi: 'beceri',
    beceri: 'deger',
    deger: null,
  };
  const nextSectionId = nextSectionMap[sectionId];
  const nextSection = nextSectionId ? SECTIONS.find((s) => s.id === nextSectionId) : null;

  // CHILD HANDLERS
  const currentChildItem = items[childIndex];
  const currentChildAnswer = currentChildItem ? answers[currentChildItem.id] : undefined;

  const goToChildIndex = (idx: number) => {
    const clamped = Math.min(Math.max(idx, 0), items.length - 1);
    setChildIndex(clamped);
    onUpdateCursor('child', sectionId, clamped);
  };

  const handleChildAnswer = (val: AnswerValue) => {
    if (!currentChildItem) return;
    if (autoAdvanceTimer.current) {
      window.clearTimeout(autoAdvanceTimer.current);
    }
    onSelectAnswer('child', currentChildItem.id, val);

    if (childIndex < items.length - 1) {
      autoAdvanceTimer.current = window.setTimeout(() => {
        goToChildIndex(childIndex + 1);
      }, 240);
    }
  };

  // PARENT HANDLERS
  const currentParentDim = dimensions[parentDimIndex];
  const currentParentItems = currentParentDim ? getItemsByDimension(currentParentDim.id) : [];

  const goToParentDim = (idx: number) => {
    const clamped = Math.min(Math.max(idx, 0), dimensions.length - 1);
    setParentDimIndex(clamped);
    onUpdateCursor('parent', sectionId, clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const parentAllAnsweredInPage = currentParentItems.every(
    (item) => answers[item.id] !== undefined
  );

  // INTRO VIEW
  if (showIntro) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className={`text-xs sm:text-sm font-semibold ${accentStyles.badge}`}>
              {section.sessionNumber}. Oturum · {section.title}
            </div>
            <button
              type="button"
              onClick={onPauseAndExit}
              className="min-h-[40px] px-3 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-xs font-semibold text-stone-700 inline-flex items-center gap-1.5"
            >
              <Coffee className="w-3.5 h-3.5" />
              <span>Ara ver</span>
            </button>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
              {role === 'child' ? section.childIntroTitle : section.parentIntroTitle}
            </h1>
            <p className="text-stone-600 text-base leading-relaxed">
              {role === 'child' ? section.childIntroText : section.parentIntroText}
            </p>
          </div>

          <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-4 text-sm text-stone-700 space-y-1.5">
            <div className="font-semibold text-stone-900">
              Bu oturumda {items.length} kısa madde yer alıyor.
            </div>
            <p className="text-stone-600">
              {role === 'child'
                ? 'Her maddede kendine en yakın gelen seçeneğe dokunman yeterli. İstediğin an "Ara ver" diyerek çıkabilir, sonra kaldığın yerden devam edebilirsin.'
                : 'Maddeler alt boyutlara göre gruplanmıştır. Gözlemleme fırsatınız olmayan durumlar için özel seçeneği işaretleyebilirsiniz.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowIntro(false)}
            className={`w-full min-h-[52px] px-6 py-3 rounded-xl text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors ${accentStyles.primaryBtn}`}
          >
            <span>Oturuma Başla</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // COMPLETION VIEW
  if (showCompletedScreen) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <div className="text-xs sm:text-sm font-semibold text-emerald-700">
              {section.sessionNumber}. Oturum Tamamlandı
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
              {role === 'child'
                ? 'Harika ilerledin!'
                : `${section.title} Gözlemleri Kaydedildi`}
            </h1>
            <p className="text-stone-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
              {role === 'child'
                ? `${section.title} bölümündeki yanıtların kaydedildi. İstersen kısa bir mola verebilir ya da bir sonraki oturuma geçebilirsin.`
                : 'Değerlendirmeleriniz kaydedildi. Diğer oturumlara geçebilir veya rapor ekranını inceleyebilirsiniz.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onPauseAndExit}
              className="min-h-[48px] px-5 py-2.5 rounded-xl border border-stone-300 hover:bg-stone-50 text-stone-700 text-sm font-semibold inline-flex items-center justify-center gap-2"
            >
              <span>Oturum Listesine Dön</span>
            </button>

            {nextSection ? (
              <button
                type="button"
                onClick={() => onSwitchSession(nextSection.id)}
                className={`min-h-[48px] px-6 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 ${accentStyles.primaryBtn}`}
              >
                <span>
                  {nextSection.sessionNumber}. Oturum: {nextSection.title}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenReport}
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Keşif Raporunu Gör</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-5">
      {/* Compact Sticky Progress Header */}
      <div className="bg-white border border-stone-200/90 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className={`text-xs font-semibold ${accentStyles.badge} truncate`}>
              {role === 'child' ? 'Öğrenci' : 'Veli'} · {section.sessionNumber}. Oturum: {section.title}
            </div>
            <div className="text-xs text-stone-500 mt-0.5 tabular-nums">
              {stats.answered} / {stats.total} yanıtlandı (%{stats.percentage})
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowIntro(true)}
              aria-label="Oturum bilgilendirmesi"
              className="min-h-[40px] min-w-[40px] px-2.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-600 inline-flex items-center justify-center"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onPauseAndExit}
              className="min-h-[40px] px-3.5 py-1.5 rounded-lg border border-stone-300 hover:bg-stone-50 text-xs sm:text-sm font-semibold text-stone-700 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Coffee className="w-4 h-4" />
              <span>Ara ver</span>
            </button>
          </div>
        </div>

        <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-200 ${accentStyles.bar}`}
            style={{ width: `${stats.percentage}%` }}
          />
        </div>
      </div>

      {/* CHILD FLOW: Single Question Per Screen */}
      {role === 'child' && currentChildItem && (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentChildItem.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-8 space-y-6"
          >
            <div className="flex items-center justify-between text-xs text-stone-500 tabular-nums">
              <span>
                Soru {childIndex + 1} / {items.length}
              </span>
              {currentChildAnswer !== undefined && (
                <span className="text-emerald-700 font-medium">Kaydedildi</span>
              )}
            </div>

            <div className="space-y-3">
              <div className="text-3xl sm:text-4xl" aria-hidden="true">
                {currentChildItem.emoji}
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-stone-900 leading-snug">
                {currentChildItem.childText}
              </h2>
            </div>

            <div className="space-y-2.5">
              {CHILD_SCALE_OPTIONS.map((opt) => {
                const isSelected = currentChildAnswer === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleChildAnswer(opt.value)}
                    className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left transition-all flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${
                      isSelected
                        ? accentStyles.selected
                        : 'bg-stone-50/70 hover:bg-stone-100 border-stone-200 text-stone-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl leading-none" aria-hidden="true">
                        {opt.emoji}
                      </span>
                      <span className="text-sm sm:text-base font-semibold">{opt.label}</span>
                    </div>
                    <span
                      className={`text-xs font-mono font-semibold tabular-nums ${
                        isSelected ? 'text-white/90' : 'text-stone-400'
                      }`}
                    >
                      {opt.value}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handleChildAnswer('skipped')}
                className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-dashed text-sm font-medium transition-all flex items-center justify-center gap-2 mt-2 ${
                  currentChildAnswer === 'skipped'
                    ? 'bg-stone-800 text-white border-stone-800'
                    : 'bg-white hover:bg-stone-50 border-stone-300 text-stone-600'
                }`}
              >
                <span>Henüz denemedim (Puanlamaya katılmaz)</span>
              </button>
            </div>

            {/* Bottom Navigation */}
            <div className="flex items-center justify-between gap-3 pt-4 border-t border-stone-100">
              <button
                type="button"
                disabled={childIndex === 0}
                onClick={() => goToChildIndex(childIndex - 1)}
                className="min-h-[48px] px-4 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-semibold text-stone-700 inline-flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Önceki</span>
              </button>

              {childIndex < items.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToChildIndex(childIndex + 1)}
                  className="min-h-[48px] px-5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold inline-flex items-center gap-2"
                >
                  <span>Sonraki</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowCompletedScreen(true)}
                  className="min-h-[48px] px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold inline-flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Oturumu Tamamla</span>
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      )}

      {/* PARENT FLOW: Clean Grouped by Dimension */}
      {role === 'parent' && currentParentDim && (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentParentDim.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 space-y-2">
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>
                  Bölüm {parentDimIndex + 1} / {dimensions.length}
                </span>
                <span className="tabular-nums">{currentParentItems.length} madde</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-stone-900">
                {currentParentDim.name}
              </h2>
              <p className="text-sm text-stone-600">{currentParentDim.description}</p>
            </div>

            <div className="space-y-3">
              {currentParentItems.map((item, idx) => {
                const selected = answers[item.id];
                return (
                  <div
                    key={item.id}
                    className="bg-white border border-stone-200/90 rounded-2xl p-4 sm:p-5 space-y-3.5"
                  >
                    <p className="text-sm sm:text-base font-medium text-stone-900 leading-relaxed">
                      <span className="text-stone-400 font-mono mr-2 tabular-nums">
                        {idx + 1}.
                      </span>
                      {item.parentText}
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {PARENT_SCALE_OPTIONS.map((opt) => {
                        const active = selected === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => onSelectAnswer('parent', item.id, opt.value)}
                            className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-xs font-semibold transition-all text-center ${
                              active
                                ? accentStyles.selected
                                : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-700'
                            }`}
                          >
                            {opt.shortLabel}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectAnswer('parent', item.id, 'skipped')}
                      className={`w-full sm:w-auto min-h-[40px] px-3.5 py-1.5 rounded-lg border border-dashed text-xs font-medium transition-colors ${
                        selected === 'skipped'
                          ? 'bg-stone-800 text-white border-stone-800'
                          : 'bg-white hover:bg-stone-50 border-stone-300 text-stone-600'
                      }`}
                    >
                      Gözlemleme fırsatım olmadı
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Parent Dimension Navigation */}
            <div className="bg-white border border-stone-200/90 rounded-2xl p-4 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={parentDimIndex === 0}
                onClick={() => goToParentDim(parentDimIndex - 1)}
                className="min-h-[48px] px-4 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-semibold text-stone-700 inline-flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Önceki Grup</span>
              </button>

              {parentDimIndex < dimensions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToParentDim(parentDimIndex + 1)}
                  className={`min-h-[48px] px-5 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 ${
                    parentAllAnsweredInPage
                      ? accentStyles.primaryBtn
                      : 'bg-stone-900 hover:bg-stone-800 text-white'
                  }`}
                >
                  <span>Sonraki Grup</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowCompletedScreen(true)}
                  className="min-h-[48px] px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold inline-flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Oturumu Tamamla</span>
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};
