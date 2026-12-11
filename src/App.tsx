import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { AppRoute, Header } from './components/Header';
import { HistoryScreen } from './components/HistoryScreen';
import { ParentConsentScreen } from './components/ParentConsentScreen';
import { PinCredentialsModal } from './components/PinCredentialsModal';
import { PinUnlockScreen } from './components/PinUnlockScreen';
import { QuestionnaireScreen } from './components/QuestionnaireScreen';
import { SessionHub } from './components/SessionHub';
import { WelcomeScreen } from './components/WelcomeScreen';

const ReportView = lazy(() =>
  import('./components/ReportView').then((mod) => ({ default: mod.ReportView }))
);
import {
  acknowledgeRecordPin,
  createNewRecord,
  createSampleDemoRecord,
  deleteRecord,
  getRecordById,
  loadAllRecords,
  setParentApproval,
  updateRecordAnswer,
  updateSessionCursor,
} from './storage/records';
import { ActorRole, AnswerValue, AssessmentRecord, SectionId } from './types/inventory';

const ACTIVE_RECORD_KEY = 'kendimi_kesfediyorum_active_id';

interface PendingUnlockTarget {
  targetRoute: 'sessions' | 'report';
  prefilledRecordId: string | null;
  lockRecordIdField: boolean;
  allowSameDeviceRecovery: boolean;
}

export default function App() {
  const [records, setRecords] = useState<AssessmentRecord[]>(() => loadAllRecords());
  const [activeRecordId, setActiveRecordId] = useState<string | null>(() => {
    try {
      const savedId = localStorage.getItem(ACTIVE_RECORD_KEY);
      if (savedId && getRecordById(savedId)) return savedId;
    } catch {
      // ignore
    }
    const all = loadAllRecords();
    return all.length > 0 ? all[0].id : null;
  });

  // Oturum içi bellek durumları (localStorage'da tutulmaz; sayfa yenilenince yeniden şifre gerekir)
  const [unlockedSessionIds, setUnlockedSessionIds] = useState<Set<string>>(() => new Set());
  const [verifiedReportIds, setVerifiedReportIds] = useState<Set<string>>(() => new Set());

  const [route, setRoute] = useState<AppRoute>('welcome');
  const [activeRole, setActiveRole] = useState<ActorRole>('child');
  const [activeSection, setActiveSection] = useState<SectionId>('ilgi');
  const [pendingUnlock, setPendingUnlock] = useState<PendingUnlockTarget | null>(null);
  const [pinModalQueue, setPinModalQueue] = useState<{
    records: AssessmentRecord[];
    isMigrationNotice: boolean;
    afterAcknowledge?: () => void;
  } | null>(null);

  const refreshRecords = useCallback(() => {
    setRecords(loadAllRecords());
  }, []);

  // Geriye dönük uyumluluk: PIN'i olmayan eski kayıtlara otomatik PIN atanınca bir sonraki açılışta göster
  useEffect(() => {
    const migrated = records.filter((r) => r.pinMigratedNotice);
    if (migrated.length > 0 && !pinModalQueue) {
      setPinModalQueue({ records: migrated, isMigrationNotice: true });
    }
  }, [records, pinModalQueue]);

  // URL parametre veya hash üzerinden doğrudan rapor/kayıt açma girişimlerini şifre ekranına yönlendir
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlRecordId = params.get('id') || params.get('record') || params.get('kayit');
      const urlView = params.get('view') || params.get('sayfa');
      const hash = window.location.hash.toLowerCase();

      if (urlRecordId || urlView === 'report' || hash.includes('report') || hash.includes('rapor')) {
        const hashIdMatch = window.location.hash.match(/KSF-[A-Z0-9]{4}/i);
        const targetId = (urlRecordId || hashIdMatch?.[0] || '').toUpperCase() || null;
        setPendingUnlock({
          targetRoute: urlView === 'report' || hash.includes('report') || hash.includes('rapor') ? 'report' : 'sessions',
          prefilledRecordId: targetId,
          lockRecordIdField: false,
          allowSameDeviceRecovery: false,
        });
        setRoute('unlock');
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      if (activeRecordId) {
        localStorage.setItem(ACTIVE_RECORD_KEY, activeRecordId);
      } else {
        localStorage.removeItem(ACTIVE_RECORD_KEY);
      }
    } catch {
      // ignore
    }
  }, [activeRecordId]);

  const activeRecord = useMemo(
    () => (activeRecordId ? records.find((r) => r.id === activeRecordId) ?? null : null),
    [records, activeRecordId]
  );

  const isSessionUnlocked = useCallback(
    (id: string | null) => Boolean(id && unlockedSessionIds.has(id)),
    [unlockedSessionIds]
  );

  const isReportVerified = useCallback(
    (id: string | null) => Boolean(id && verifiedReportIds.has(id)),
    [verifiedReportIds]
  );

  const markUnlocked = (recordId: string, includeReport: boolean) => {
    setUnlockedSessionIds((prev) => {
      const next = new Set(prev);
      next.add(recordId);
      return next;
    });
    if (includeReport) {
      setVerifiedReportIds((prev) => {
        const next = new Set(prev);
        next.add(recordId);
        return next;
      });
    }
  };

  const openUnlockGate = (opts: PendingUnlockTarget) => {
    setPendingUnlock(opts);
    setRoute('unlock');
  };

  const handleStartNew = () => {
    const rec = createNewRecord();
    refreshRecords();
    setActiveRecordId(rec.id);
    markUnlocked(rec.id, false);
    setActiveRole('child');
    setRoute('sessions');
  };

  const handleStartAsRole = (role: ActorRole) => {
    setActiveRole(role);
    if (!activeRecord || !isSessionUnlocked(activeRecord.id)) {
      const rec = createNewRecord();
      refreshRecords();
      setActiveRecordId(rec.id);
      markUnlocked(rec.id, false);
      setRoute('sessions');
      return;
    }
    setRoute('sessions');
  };

  const handleResumeActive = (role?: ActorRole) => {
    if (role) setActiveRole(role);
    if (!activeRecord) {
      handleStartNew();
      return;
    }
    if (isSessionUnlocked(activeRecord.id)) {
      setRoute('sessions');
    } else {
      openUnlockGate({
        targetRoute: 'sessions',
        prefilledRecordId: activeRecord.id,
        lockRecordIdField: false,
        allowSameDeviceRecovery: true,
      });
    }
  };

  const handleUnlockSuccessFromAnywhere = (
    matched: AssessmentRecord,
    targetRoute: 'sessions' | 'report' = 'sessions'
  ) => {
    refreshRecords();
    setActiveRecordId(matched.id);
    markUnlocked(matched.id, true);
    if (targetRoute === 'report') {
      setRoute(matched.parentApproved ? 'report' : 'consent');
    } else {
      setRoute('sessions');
    }
  };

  const handleStartSession = (role: ActorRole, sectionId: SectionId) => {
    if (!activeRecord || !isSessionUnlocked(activeRecord.id)) {
      openUnlockGate({
        targetRoute: 'sessions',
        prefilledRecordId: activeRecord?.id ?? null,
        lockRecordIdField: false,
        allowSameDeviceRecovery: Boolean(activeRecord),
      });
      return;
    }
    setActiveRole(role);
    setActiveSection(sectionId);
    setRoute('questionnaire');
  };

  const handleSelectAnswer = (role: ActorRole, itemId: string, value: AnswerValue) => {
    if (!activeRecordId || !isSessionUnlocked(activeRecordId)) return;
    const before = getRecordById(activeRecordId);
    const prevCount = before
      ? Object.keys(before.childAnswers).length + Object.keys(before.parentAnswers).length
      : 0;

    const updated = updateRecordAnswer(activeRecordId, role, itemId, value);
    refreshRecords();

    // Çocuk veya veli ilk soruya cevap verdiğinde Kayıt Kimliği + 4 haneli PIN gösterilir
    if (updated && prevCount === 0 && !updated.pinAcknowledged) {
      setPinModalQueue({
        records: [updated],
        isMigrationNotice: false,
      });
    }
  };

  const handleUpdateCursor = (role: ActorRole, sectionId: SectionId, index: number) => {
    if (!activeRecordId || !isSessionUnlocked(activeRecordId)) return;
    updateSessionCursor(activeRecordId, role, sectionId, index);
    refreshRecords();
  };

  const handleOpenReportForRecord = (recordId?: string, fromSameDeviceContext = true) => {
    const targetId = recordId ?? activeRecordId;
    if (!targetId) {
      openUnlockGate({
        targetRoute: 'report',
        prefilledRecordId: null,
        lockRecordIdField: false,
        allowSameDeviceRecovery: false,
      });
      return;
    }
    const rec = getRecordById(targetId);
    if (!rec) return;

    setActiveRecordId(rec.id);

    if (!isReportVerified(rec.id)) {
      openUnlockGate({
        targetRoute: 'report',
        prefilledRecordId: rec.id,
        lockRecordIdField: true,
        allowSameDeviceRecovery: fromSameDeviceContext,
      });
      return;
    }

    setRoute(rec.parentApproved ? 'report' : 'consent');
  };

  const handleSelectRecordFromHistory = (recordId: string) => {
    if (isSessionUnlocked(recordId)) {
      setActiveRecordId(recordId);
      setRoute('sessions');
      return;
    }
    openUnlockGate({
      targetRoute: 'sessions',
      prefilledRecordId: recordId,
      lockRecordIdField: true,
      allowSameDeviceRecovery: true,
    });
  };

  const handleApproveConsent = () => {
    if (!activeRecordId || !isReportVerified(activeRecordId)) return;
    setParentApproval(activeRecordId, true);
    refreshRecords();
    setRoute('report');
  };

  const handleDeleteRecord = (recordId: string) => {
    deleteRecord(recordId);
    const updated = loadAllRecords();
    setRecords(updated);
    setUnlockedSessionIds((prev) => {
      const next = new Set(prev);
      next.delete(recordId);
      return next;
    });
    setVerifiedReportIds((prev) => {
      const next = new Set(prev);
      next.delete(recordId);
      return next;
    });
    if (activeRecordId === recordId) {
      setActiveRecordId(updated.length > 0 ? updated[0].id : null);
      if (route !== 'history' && route !== 'welcome') {
        setRoute('history');
      }
    }
  };

  const handleCreateSample = () => {
    const sample = createSampleDemoRecord();
    refreshRecords();
    setActiveRecordId(sample.id);
    // Örnek kaydın kimliği ve şifresi önce kullanıcıya gösterilir; rapor erişimi için doğrulama kapısı korunur
    setPinModalQueue({
      records: [sample],
      isMigrationNotice: false,
      afterAcknowledge: () => {
        openUnlockGate({
          targetRoute: 'report',
          prefilledRecordId: sample.id,
          lockRecordIdField: true,
          allowSameDeviceRecovery: true,
        });
      },
    });
  };

  const handleAcknowledgePinModal = (ids: string[]) => {
    ids.forEach((id) => acknowledgeRecordPin(id));
    refreshRecords();
    const after = pinModalQueue?.afterAcknowledge;
    setPinModalQueue(null);
    if (after) after();
  };

  const handleNavigate = (target: AppRoute) => {
    if (target === 'report') {
      handleOpenReportForRecord(undefined, Boolean(activeRecord && isSessionUnlocked(activeRecord.id)));
      return;
    }
    if (target === 'sessions') {
      if (!activeRecord) {
        setRoute('welcome');
        return;
      }
      if (!isSessionUnlocked(activeRecord.id)) {
        openUnlockGate({
          targetRoute: 'sessions',
          prefilledRecordId: activeRecord.id,
          lockRecordIdField: false,
          allowSameDeviceRecovery: true,
        });
        return;
      }
    }
    setRoute(target);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#1E1B2E]">
      <Header
        currentRoute={route}
        hasActiveRecord={Boolean(activeRecord)}
        onNavigate={handleNavigate}
        onStartNew={handleStartNew}
      />

      <main className="flex-1">
        {route === 'welcome' && (
          <WelcomeScreen
            activeRecord={activeRecord}
            isActiveUnlocked={isSessionUnlocked(activeRecord?.id ?? null)}
            recentRecordsCount={records.length}
            onStartAsRole={handleStartAsRole}
            onResumeActive={handleResumeActive}
            onUnlockSuccess={(rec) => handleUnlockSuccessFromAnywhere(rec, 'sessions')}
            onOpenHistory={() => setRoute('history')}
          />
        )}

        {route === 'unlock' && (
          <PinUnlockScreen
            title={
              pendingUnlock?.targetRoute === 'report'
                ? 'Rapor Erişimi İçin Şifre Doğrulama'
                : 'Kayıt Erişimi İçin Doğrulama'
            }
            description={
              pendingUnlock?.targetRoute === 'report'
                ? 'Güvenliğiniz için sonuç ve rapor ekranlarına geçmeden önce Kayıt Kimliği ile 4 haneli şifreyi birlikte doğrulamanız gerekir.'
                : 'Kayıtlı oturuma ulaşmak için Kayıt Kimliği ve 4 haneli şifrenizi girin.'
            }
            prefilledRecordId={pendingUnlock?.prefilledRecordId ?? ''}
            lockRecordIdField={pendingUnlock?.lockRecordIdField ?? false}
            allowSameDeviceRecovery={pendingUnlock?.allowSameDeviceRecovery ?? false}
            onSuccess={(matched) =>
              handleUnlockSuccessFromAnywhere(matched, pendingUnlock?.targetRoute ?? 'sessions')
            }
            onCancel={() => {
              if (pendingUnlock?.targetRoute === 'report' && activeRecord && isSessionUnlocked(activeRecord.id)) {
                setRoute('sessions');
              } else {
                setRoute('welcome');
              }
            }}
          />
        )}

        {route === 'sessions' && activeRecord && isSessionUnlocked(activeRecord.id) && (
          <SessionHub
            record={activeRecord}
            activeRole={activeRole}
            isReportVerified={isReportVerified(activeRecord.id)}
            onChangeRole={setActiveRole}
            onStartSession={handleStartSession}
            onOpenReport={() => handleOpenReportForRecord(activeRecord.id, true)}
          />
        )}

        {route === 'questionnaire' && activeRecord && isSessionUnlocked(activeRecord.id) && (
          <QuestionnaireScreen
            record={activeRecord}
            role={activeRole}
            sectionId={activeSection}
            onSelectAnswer={handleSelectAnswer}
            onUpdateCursor={handleUpdateCursor}
            onPauseAndExit={() => setRoute('sessions')}
            onSwitchSession={(nextSec) => setActiveSection(nextSec)}
            onOpenReport={() => handleOpenReportForRecord(activeRecord.id, true)}
          />
        )}

        {route === 'consent' && activeRecord && isReportVerified(activeRecord.id) && (
          <ParentConsentScreen
            recordId={activeRecord.id}
            initiallyApproved={activeRecord.parentApproved}
            onApprove={handleApproveConsent}
            onBack={() => setRoute('sessions')}
          />
        )}

        {route === 'report' && activeRecord && isReportVerified(activeRecord.id) && (
          <Suspense
            fallback={
              <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 text-center text-sm text-stone-600">
                Rapor ve grafikler hazırlanıyor...
              </div>
            }
          >
            <ReportView
              record={activeRecord}
              onBackToSessions={() => setRoute('sessions')}
            />
          </Suspense>
        )}

        {route === 'history' && (
          <HistoryScreen
            records={records}
            activeRecordId={activeRecordId}
            unlockedSessionIds={unlockedSessionIds}
            verifiedReportIds={verifiedReportIds}
            onSelectRecord={handleSelectRecordFromHistory}
            onOpenReport={(id) => handleOpenReportForRecord(id, true)}
            onUnlockSuccess={(rec) => handleUnlockSuccessFromAnywhere(rec, 'sessions')}
            onDeleteRecord={handleDeleteRecord}
            onCreateNew={handleStartNew}
            onCreateSample={handleCreateSample}
          />
        )}
      </main>

      {pinModalQueue && (
        <PinCredentialsModal
          records={pinModalQueue.records}
          isMigrationNotice={pinModalQueue.isMigrationNotice}
          onAcknowledge={handleAcknowledgePinModal}
        />
      )}

      <footer className="border-t border-stone-200/80 bg-white/60 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-500">
          <span>
            Kendimi Keşfediyorum · 6. Sınıf İlgi, Algılanan Beceri ve Değer Keşif Platformu
          </span>
          <span>
            Yanıtlar ve 4 haneli kayıt şifresi yalnızca bu tarayıcıda saklanır · Teşhis amacı
            taşımaz
          </span>
        </div>
      </footer>
    </div>
  );
}
