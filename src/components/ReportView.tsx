import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Compass,
  GitCompare,
  HeartHandshake,
  Info,
  Lightbulb,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  buildComparisonReport,
  buildProfileSummary,
  calculateAllScores,
} from '../engine/scoring';
import { AssessmentRecord, DimensionScore, SectionId } from '../types/inventory';
import storyExplorationImg from '../assets/images/story_exploration_path_1796891403538.jpg';

interface ReportViewProps {
  record: AssessmentRecord;
  onBackToSessions: () => void;
}

type ReportTab = 'profile' | 'comparison' | 'charts' | 'suggestions';

const CustomChartTooltip: React.FC<{
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number;
    color?: string;
    payload?: {
      fullName?: string;
      rawChild?: number | null;
      rawParent?: number | null;
      rawScore?: number | null;
      bandLabel?: string;
    };
  }>;
}> = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0].payload;
  return (
    <div className="bg-white border border-stone-200 rounded-xl p-3 shadow-md text-xs space-y-1 max-w-[240px]">
      <div className="font-semibold text-stone-900">{row?.fullName}</div>
      {payload.map((entry, i) => {
        let displayVal = `${entry.value ?? 0} / 100`;
        if (entry.name === 'Çocuk' && row?.rawChild === null) {
          displayVal = 'Yeterli veri yok';
        } else if (entry.name === 'Veli' && row?.rawParent === null) {
          displayVal = 'Yeterli veri yok';
        } else if (entry.name === 'Puan' && row?.rawScore === null) {
          displayVal = 'Yeterli veri yok';
        }
        return (
          <div key={i} className="flex items-center justify-between gap-3">
            <span className="text-stone-600">{entry.name}:</span>
            <span className="font-mono font-semibold text-stone-900 tabular-nums">
              {displayVal}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export const ReportView: React.FC<ReportViewProps> = ({ record, onBackToSessions }) => {
  const [activeTab, setActiveTab] = useState<ReportTab>('profile');
  // Çocuğun ön adı yalnızca hikâye modülünde anlık gösterim için tutulur; localStorage'a kaydedilmez
  const [ephemeralChildName, setEphemeralChildName] = useState('');
  const [sectionFilter, setSectionFilter] = useState<'all' | SectionId>('all');
  const [storyImgError, setStoryImgError] = useState(false);

  const profile = useMemo(
    () => buildProfileSummary(record.childAnswers, ephemeralChildName),
    [record.childAnswers, ephemeralChildName]
  );

  const childAllScores = useMemo(
    () => calculateAllScores(record.childAnswers),
    [record.childAnswers]
  );
  const parentAllScores = useMemo(
    () => calculateAllScores(record.parentAnswers),
    [record.parentAnswers]
  );

  const comparisons = useMemo(
    () => buildComparisonReport(record.childAnswers, record.parentAnswers),
    [record.childAnswers, record.parentAnswers]
  );

  const filteredComparisons = useMemo(
    () =>
      sectionFilter === 'all'
        ? comparisons
        : comparisons.filter((c) => c.dimension.section === sectionFilter),
    [comparisons, sectionFilter]
  );

  const interestChartData = useMemo(
    () =>
      childAllScores
        .filter((s) => s.dimension.section === 'ilgi')
        .map((s) => ({
          name: s.dimension.shortName,
          fullName: s.dimension.name,
          Puan: s.score ?? 0,
          rawScore: s.score,
          color: s.dimension.colorHex,
        })),
    [childAllScores]
  );

  const skillChartData = useMemo(
    () =>
      childAllScores
        .filter((s) => s.dimension.section === 'beceri')
        .map((s) => ({
          name: s.dimension.shortName,
          fullName: `${s.dimension.name} (Algılanan beceri)`,
          Puan: s.score ?? 0,
          rawScore: s.score,
          color: s.dimension.colorHex,
        })),
    [childAllScores]
  );

  const valueChartData = useMemo(
    () =>
      childAllScores
        .filter((s) => s.dimension.section === 'deger')
        .map((s) => ({
          name: s.dimension.shortName,
          fullName: s.dimension.name,
          Puan: s.score ?? 0,
          rawScore: s.score,
          color: s.dimension.colorHex,
        })),
    [childAllScores]
  );

  const comparisonChartData = useMemo(
    () =>
      comparisons
        .filter((c) => c.dimension.section === 'ilgi' || c.dimension.section === 'beceri')
        .map((c) => ({
          name: c.dimension.shortName,
          fullName:
            c.dimension.section === 'beceri'
              ? `${c.dimension.name} (Algılanan beceri)`
              : c.dimension.name,
          Çocuk: c.child.score ?? 0,
          Veli: c.parent.score ?? 0,
          rawChild: c.child.score,
          rawParent: c.parent.score,
        })),
    [comparisons]
  );

  const radarComparisonData = useMemo(
    () =>
      comparisons
        .filter((c) => c.dimension.section === 'ilgi')
        .map((c) => ({
          subject: c.dimension.shortName,
          fullName: c.dimension.name,
          Çocuk: c.child.score ?? 0,
          Veli: c.parent.score ?? 0,
          rawChild: c.child.score,
          rawParent: c.parent.score,
        })),
    [comparisons]
  );

  const tabs: { id: ReportTab; label: string; icon: React.ReactNode }[] = [
    { id: 'profile', label: 'Çocuk Profili ve Hikâye', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'comparison', label: 'Çocuk–Veli Karşılaştırması', icon: <GitCompare className="w-4 h-4" /> },
    { id: 'charts', label: 'Grafikler', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'suggestions', label: 'Evde Keşif Önerileri', icon: <Lightbulb className="w-4 h-4" /> },
  ];

  const renderDimensionCard = (item: DimensionScore, labelPrefix?: string) => (
    <div
      key={item.dimension.id}
      className="bg-white border border-stone-200/90 rounded-2xl p-5 space-y-3"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          {labelPrefix && (
            <div className="text-xs font-medium text-stone-500 mb-0.5">{labelPrefix}</div>
          )}
          <h4 className="font-display text-base sm:text-lg font-bold text-stone-900">
            {item.dimension.name}
          </h4>
        </div>
        <div className="text-right shrink-0">
          <div className="font-mono text-lg font-bold text-stone-900 tabular-nums">
            {item.score !== null ? `${item.score}` : '—'}
          </div>
          <div className="text-xs text-stone-500">{item.bandLabel}</div>
        </div>
      </div>
      <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${item.score ?? 0}%`,
            backgroundColor: item.dimension.colorHex,
          }}
        />
      </div>
      <p className="text-sm text-stone-600 leading-relaxed">
        {item.dimension.positiveExplorationNote}
      </p>
    </div>
  );

  const childCompletedCount = childAllScores.filter((s) => s.score !== null).length;
  const parentCompletedCount = parentAllScores.filter((s) => s.score !== null).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Top Bar + Mandatory Non-Diagnostic Disclaimer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs text-stone-500 flex items-center gap-2 font-mono">
            <span>Kayıt: {record.id}</span>
            <span aria-hidden="true">·</span>
            <span>Veli Onaylı Rapor</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
            Keşif ve Farkındalık Raporu
          </h1>
        </div>

        <button
          type="button"
          onClick={onBackToSessions}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-sm font-semibold text-stone-700 inline-flex items-center gap-2 self-start sm:self-auto whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Oturumlara Dön</span>
        </button>
      </div>

      <div className="bg-violet-50/80 border border-violet-200/80 rounded-2xl p-4 flex items-start gap-3 text-sm text-violet-950">
        <Info className="w-5 h-5 text-violet-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed font-medium">
          Bu sonuçlar bir teşhis değildir; çocuğunuzun özelliklerini keşfetmeye yardımcı olmak için
          hazırlanmıştır.
        </p>
      </div>

      {/* Report Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-stone-900 text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: ÇOCUK PROFİL KARTI VE HİKÂYE */}
      {activeTab === 'profile' && (
        <div className="space-y-8">
          {/* Profile Hero Card */}
          <section className="bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="text-xs sm:text-sm font-semibold text-violet-700">
              Çocuk Profil Başlığı · Bunlar senin keşfetmeye değer özelliklerin
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-stone-900 [text-wrap:balance]">
              {profile.profileTitle}
            </h2>
            <p className="text-stone-600 text-base sm:text-lg leading-relaxed max-w-3xl">
              {profile.profileSubtitle}
            </p>
            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-stone-500 tabular-nums">
              <span>Çocuk değerlendirmesi: {childCompletedCount} / 19 boyut hesaplandı</span>
              <span>Veli gözlemi: {parentCompletedCount} / 19 boyut hesaplandı</span>
            </div>
          </section>

          {/* Top 3 Interests */}
          <section className="space-y-4">
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold text-stone-900">
                Öne Çıkan 3 İlgi Alanın
              </h3>
              <p className="text-sm text-stone-600">
                Bunlar senin vakit ayırmaktan keyif alabileceğin keşif alanların.
              </p>
            </div>
            {profile.topInterests.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {profile.topInterests.map((item) => renderDimensionCard(item, 'İlgi Alanı'))}
              </div>
            ) : (
              <div className="bg-white border border-stone-200 rounded-2xl p-6 text-sm text-stone-600">
                İlgi bölümünde henüz yeterli veri yok. En az 3 madde yanıtlandığında öne çıkan ilgi
                alanları burada görünür.
              </div>
            )}
          </section>

          {/* Top 3 Perceived Skills */}
          <section className="space-y-4">
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold text-stone-900">
                Öne Çıkan 3 Algılanan Beceri Alanın
              </h3>
              <p className="text-sm text-stone-600">
                Bu sonuçlar kesin bir yetenek ölçümü değil, şu an kendini rahat hissettiğin{' '}
                <strong className="font-semibold text-stone-800">algılanan beceri</strong>{' '}
                alanlarını gösterir.
              </p>
            </div>
            {profile.topSkills.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {profile.topSkills.map((item) => renderDimensionCard(item, 'Algılanan beceri'))}
              </div>
            ) : (
              <div className="bg-white border border-stone-200 rounded-2xl p-6 text-sm text-stone-600">
                Beceri bölümünde henüz yeterli veri yok.
              </div>
            )}
          </section>

          {/* Top 3 Values */}
          <section className="space-y-4">
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold text-stone-900">
                Öne Çıkan 3 Değerin
              </h3>
              <p className="text-sm text-stone-600">
                Karar verirken ve arkadaşlarınla bir aradayken önemsediğin değerler.
              </p>
            </div>
            {profile.topValues.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {profile.topValues.map((item) => renderDimensionCard(item, 'Değer'))}
              </div>
            ) : (
              <div className="bg-white border border-stone-200 rounded-2xl p-6 text-sm text-stone-600">
                Değerler bölümünde henüz yeterli veri yok.
              </div>
            )}
          </section>

          {/* Story Module */}
          <section className="bg-white border border-stone-200/90 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[220px] bg-gradient-to-br from-violet-100 via-orange-50 to-emerald-50">
                {!storyImgError ? (
                  <img
                    src={storyExplorationImg}
                    alt="Ağaç ev atölyesi, fenerler, pusula ve kâğıt uçaklarla dolu keşif bahçesi illüstrasyonu"
                    referrerPolicy="no-referrer"
                    onError={() => setStoryImgError(true)}
                    className="w-full h-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <BookOpen className="w-12 h-12 text-orange-600 mb-3" />
                    <span className="font-display font-bold text-stone-800">Keşif Hikâyesi</span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100">
                  <div>
                    <div className="text-xs font-semibold text-orange-700">
                      Kişiye Özel Keşif Hikâyesi
                    </div>
                    <h3 className="font-display text-2xl font-bold text-stone-900 mt-0.5">
                      {profile.storyTitle}
                    </h3>
                  </div>

                  <div className="w-full sm:w-56">
                    <label
                      htmlFor="story-name"
                      className="block text-[11px] font-medium text-stone-500 mb-1"
                    >
                      Hikâye için ön ad (kayıtta tutulmaz)
                    </label>
                    <input
                      id="story-name"
                      type="text"
                      maxLength={24}
                      value={ephemeralChildName}
                      onChange={(e) => setEphemeralChildName(e.target.value)}
                      placeholder="İsteğe bağlı isim..."
                      className="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-stone-300 bg-stone-50 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-3.5 text-stone-700 text-base leading-relaxed">
                  {profile.storyParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: ÇOCUK–VELİ KARŞILAŞTIRMASI */}
      {activeTab === 'comparison' && (
        <div className="space-y-6">
          {/* Separate Child & Parent Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-stone-200/90 rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-violet-800 font-semibold text-sm">
                <Compass className="w-4 h-4" />
                <span>Çocuk Değerlendirmesi Özeti</span>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                Öğrencinin kendi gözünden güçlü bulduğu öne çıkan alanlar:{' '}
                <strong className="text-stone-900">
                  {[...childAllScores]
                    .filter((s) => s.score !== null)
                    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
                    .slice(0, 3)
                    .map((s) => `${s.dimension.name} (${s.score})`)
                    .join(', ') || 'Henüz yeterli veri yok'}
                </strong>
                .
              </p>
            </div>

            <div className="bg-white border border-stone-200/90 rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-orange-800 font-semibold text-sm">
                <UserCheck className="w-4 h-4" />
                <span>Veli Gözlemi Özeti</span>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                Velinin günlük yaşamda en sık gözlemlediği alanlar:{' '}
                <strong className="text-stone-900">
                  {[...parentAllScores]
                    .filter((s) => s.score !== null)
                    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
                    .slice(0, 3)
                    .map((s) => `${s.dimension.name} (${s.score})`)
                    .join(', ') || 'Henüz yeterli veri yok'}
                </strong>
                .
              </p>
            </div>
          </div>

          {/* Section Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-stone-900">
              19 Alt Boyutta Çocuk ve Veli Görüşleri
            </h2>

            <div className="inline-flex p-1 rounded-xl bg-stone-200/70 border border-stone-200 overflow-x-auto max-w-full">
              {(
                [
                  { id: 'all', label: 'Tümü (19)' },
                  { id: 'ilgi', label: 'İlgi (6)' },
                  { id: 'beceri', label: 'Algılanan Beceri (6)' },
                  { id: 'deger', label: 'Değer (7)' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSectionFilter(f.id)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    sectionFilter === f.id
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Comparison Cards / Table */}
          <div className="space-y-3">
            {filteredComparisons.map((entry) => (
              <div
                key={entry.dimension.id}
                className="bg-white border border-stone-200/90 rounded-2xl p-5 space-y-4"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs text-stone-500">
                      {entry.dimension.section === 'ilgi'
                        ? 'İlgi Alanı'
                        : entry.dimension.section === 'beceri'
                          ? 'Algılanan Beceri'
                          : 'Değer'}
                      <span className="mx-1.5">·</span>
                      <span
                        className={
                          entry.status === 'uyumlu'
                            ? 'text-emerald-700 font-semibold'
                            : entry.status === 'eksik_veri'
                              ? 'text-stone-600 font-medium'
                              : 'text-orange-700 font-semibold'
                        }
                      >
                        {entry.statusLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-stone-900">
                      {entry.dimension.name}
                    </h3>
                  </div>

                  {/* Side-by-side tabular scores */}
                  <div className="grid grid-cols-2 sm:flex sm:items-center gap-4 sm:gap-6 shrink-0">
                    <div className="bg-violet-50/70 border border-violet-100 rounded-xl px-4 py-2 min-w-[116px]">
                      <div className="text-[11px] font-medium text-violet-800">Çocuk</div>
                      <div className="font-mono text-lg font-bold text-stone-900 tabular-nums">
                        {entry.child.score !== null ? `${entry.child.score} / 100` : 'Yeterli veri yok'}
                      </div>
                      <div className="text-[11px] text-stone-600">{entry.child.bandLabel}</div>
                    </div>

                    <div className="bg-orange-50/70 border border-orange-100 rounded-xl px-4 py-2 min-w-[116px]">
                      <div className="text-[11px] font-medium text-orange-800">Veli Gözlemi</div>
                      <div className="font-mono text-lg font-bold text-stone-900 tabular-nums">
                        {entry.parent.score !== null
                          ? `${entry.parent.score} / 100`
                          : 'Yeterli veri yok'}
                      </div>
                      <div className="text-[11px] text-stone-600">{entry.parent.bandLabel}</div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 space-y-2 text-sm">
                  <p className="text-stone-700 leading-relaxed">{entry.insightText}</p>
                  <p className="text-stone-600 text-xs sm:text-sm">
                    <span className="font-semibold text-stone-800">Ortak adım önerisi: </span>
                    {entry.actionTip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: GRAFİKLER (RECHARTS) */}
      {activeTab === 'charts' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* (a) İlgi Dağılımı */}
            <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 space-y-4">
              <div>
                <h2 className="font-display text-lg font-bold text-stone-900">
                  1. İlgi Alanları Dağılımı (Çocuk)
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  0–100 puan ölçeği · &ldquo;Yeterli veri yok&rdquo; boyutları 0 sütun yüksekliğinde
                  işaretlenir
                </p>
              </div>
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={interestChartData}
                    layout="vertical"
                    margin={{ top: 4, right: 16, left: 10, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#57534E' }} />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={110}
                      tick={{ fontSize: 11, fill: '#292524' }}
                    />
                    <Tooltip content={<CustomChartTooltip />} />
                    <Bar dataKey="Puan" radius={[0, 6, 6, 0]} barSize={20}>
                      {interestChartData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* (b) Çocuk-Veli İlgi Radarı */}
            <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 space-y-4">
              <div>
                <h2 className="font-display text-lg font-bold text-stone-900">
                  2. İlgi Alanları: Çocuk ve Veli Çift Radar
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  İki bakış açısının ilgi alanlarındaki kesişimi
                </p>
              </div>
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="72%" data={radarComparisonData}>
                    <PolarGrid stroke="#E7E5E4" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#292524' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                    <Radar
                      name="Çocuk"
                      dataKey="Çocuk"
                      stroke="#7C3AED"
                      fill="#7C3AED"
                      fillOpacity={0.28}
                    />
                    <Radar
                      name="Veli"
                      dataKey="Veli"
                      stroke="#EA580C"
                      fill="#EA580C"
                      fillOpacity={0.22}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Tooltip content={<CustomChartTooltip />} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* (c) Çocuk-Veli Karşılaştırma Gruplu Çubuk (İlgi + Algılanan Beceri) */}
          <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="font-display text-lg font-bold text-stone-900">
                3. Çocuk–Veli Karşılaştırması (İlgi ve Algılanan Beceri)
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Mor çubuklar öğrenciyi, turuncu çubuklar veli gözlemini gösterir
              </p>
            </div>
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={comparisonChartData}
                  margin={{ top: 10, right: 12, left: -12, bottom: 52 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" vertical={false} />
                  <XAxis
                    dataKey="name"
                    angle={-30}
                    textAnchor="end"
                    interval={0}
                    height={65}
                    tick={{ fontSize: 11, fill: '#292524' }}
                  />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#57534E' }} />
                  <Tooltip content={<CustomChartTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="Çocuk" fill="#7C3AED" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Veli" fill="#EA580C" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* (d) Algılanan Beceri Profili */}
            <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 space-y-4">
              <div>
                <h2 className="font-display text-lg font-bold text-stone-900">
                  4. Algılanan Beceri Profili (Çocuk)
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Bu grafik algılanan beceri düzeylerini yansıtır; sabit bir yetenek ölçümü değildir
                </p>
              </div>
              <div className="h-[270px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={skillChartData}
                    layout="vertical"
                    margin={{ top: 4, right: 16, left: 10, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#57534E' }} />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={110}
                      tick={{ fontSize: 11, fill: '#292524' }}
                    />
                    <Tooltip content={<CustomChartTooltip />} />
                    <Bar dataKey="Puan" fill="#EA580C" radius={[0, 6, 6, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* (e) Değer Profili */}
            <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 space-y-4">
              <div>
                <h2 className="font-display text-lg font-bold text-stone-900">
                  5. Değer Profili (Çocuk)
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  7 temel gelişim değerindeki öncelik dağılımı
                </p>
              </div>
              <div className="h-[270px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={valueChartData}
                    layout="vertical"
                    margin={{ top: 4, right: 16, left: 10, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#57534E' }} />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={110}
                      tick={{ fontSize: 11, fill: '#292524' }}
                    />
                    <Tooltip content={<CustomChartTooltip />} />
                    <Bar dataKey="Puan" fill="#059669" radius={[0, 6, 6, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: GELİŞİM VE EV ETKİNLİĞİ ÖNERİLERİ */}
      {activeTab === 'suggestions' && (
        <div className="space-y-8">
          <section className="space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-bold text-stone-900">
                Yüksek İlgi ve Değerleri Besleyen Ev Etkinlikleri
              </h2>
              <p className="text-sm text-stone-600">
                Çocuğunuzun merak duyduğu alanları günlük yaşamda birlikte keşfedebileceğiniz pratik
                fikirler:
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {profile.topInterests.slice(0, 2).map((item) => (
                <div
                  key={item.dimension.id}
                  className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 space-y-3"
                >
                  <div className="text-xs font-semibold text-violet-700">
                    Güçlü İlgi Alanı · {item.score} Puan
                  </div>
                  <h3 className="font-display text-lg font-bold text-stone-900">
                    {item.dimension.name}
                  </h3>
                  <ul className="space-y-2 text-sm text-stone-700 list-disc list-inside leading-relaxed">
                    {item.dimension.homeActivities.map((act, idx) => (
                      <li key={idx}>{act}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-5 h-5 text-emerald-700" />
                <h2 className="font-display text-xl font-bold text-stone-900">
                  Henüz Deneyimlenmemiş veya Keşfe Açık Alanlar
                </h2>
              </div>
              <p className="text-sm text-stone-600">
                Daha düşük puanlı ya da &ldquo;Henüz denemedim&rdquo; seçilen alanlar bir eksiklik
                değil, yeni tanışılabilecek deneyim fırsatlarıdır.
              </p>
            </div>

            {profile.growthCandidates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {profile.growthCandidates.map((item) => (
                  <div
                    key={item.dimension.id}
                    className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-emerald-700">
                        Henüz deneyimlenmemiş / Keşfe açık
                      </span>
                      <span className="font-mono text-stone-500 tabular-nums">
                        {item.score !== null ? `${item.score} Puan` : 'Yeterli veri yok'}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-stone-900">
                      {item.dimension.name}
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {item.dimension.unexploredFraming}
                    </p>
                    <div className="pt-2 border-t border-stone-100">
                      <div className="text-xs font-semibold text-stone-800 mb-1.5">
                        Evde Denenebilecek İlk Adım:
                      </div>
                      <p className="text-sm text-stone-700 leading-relaxed">
                        {item.dimension.homeActivities[0]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-stone-200/90 rounded-2xl p-6 text-sm text-stone-600">
                Tüm boyutlarda yüksek bir katılım görünüyor; yukarıdaki güçlü ilgi etkinliklerini
                deneyerek çeşitliliği sürdürebilirsiniz.
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
