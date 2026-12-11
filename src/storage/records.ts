import { INVENTORY_ITEMS } from '../data/inventory';
import { ActorRole, AnswerMap, AnswerValue, AssessmentRecord, SectionId } from '../types/inventory';

const STORAGE_KEY = 'kendimi_kesfediyorum_records_v1';
const DEVICE_ACTIVITY_KEY = 'kendimi_kesfediyorum_device_activity_v1';
const LOCKOUT_STATE_KEY = 'kendimi_kesfediyorum_pin_lockout_v1';

export const MAX_PIN_ATTEMPTS = 5;
export const LOCKOUT_DURATION_MS = 30_000;

export interface PinLockoutState {
  failedAttempts: number;
  lockedUntil: number | null;
}

export function generateRecordId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `KSF-${suffix}`;
}

export function generatePin(): string {
  const num = Math.floor(Math.random() * 10000);
  return num.toString().padStart(4, '0');
}

export function isValidPinFormat(pin: string): boolean {
  return /^\d{4}$/.test(pin);
}

export function sanitizePinInput(raw: string): string {
  return raw.replace(/\D/g, '').slice(0, 4);
}

function loadDeviceActivityIds(): Set<string> {
  try {
    const raw = localStorage.getItem(DEVICE_ACTIVITY_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

export function markDeviceActivityForRecord(recordId: string): void {
  try {
    const set = loadDeviceActivityIds();
    set.add(recordId.toUpperCase());
    localStorage.setItem(DEVICE_ACTIVITY_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore
  }
}

export function hasDeviceActivityForRecord(recordId: string): boolean {
  const rec = getRecordById(recordId);
  if (!rec) return false;
  const totalAnswers =
    Object.keys(rec.childAnswers).length + Object.keys(rec.parentAnswers).length;
  if (totalAnswers === 0) return false;
  return loadDeviceActivityIds().has(recordId.toUpperCase());
}

export function loadAllRecords(): AssessmentRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    let migrated = false;
    const normalized: AssessmentRecord[] = parsed.map((rec: AssessmentRecord) => {
      if (!isValidPinFormat(rec.pin)) {
        migrated = true;
        return {
          ...rec,
          pin: generatePin(),
          pinAcknowledged: false,
          pinMigratedNotice: true,
        };
      }
      return rec;
    });

    if (migrated) {
      persistAllRecords(normalized);
    }

    return normalized;
  } catch {
    return [];
  }
}

function persistAllRecords(records: AssessmentRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Storage quota exceeded or unavailable
  }
}

export function getRecordById(id: string): AssessmentRecord | null {
  const clean = id.trim().toUpperCase();
  if (!clean) return null;
  const all = loadAllRecords();
  return all.find((r) => r.id.toUpperCase() === clean) ?? null;
}

export function verifyRecordCredentials(
  id: string,
  pin: string
): AssessmentRecord | null {
  const cleanId = id.trim().toUpperCase();
  const cleanPin = sanitizePinInput(pin);
  if (!cleanId || !isValidPinFormat(cleanPin)) return null;

  const all = loadAllRecords();
  const match = all.find(
    (r) => r.id.toUpperCase() === cleanId && r.pin === cleanPin
  );
  return match ?? null;
}

export function getLockoutState(): PinLockoutState {
  try {
    const raw = localStorage.getItem(LOCKOUT_STATE_KEY);
    if (!raw) return { failedAttempts: 0, lockedUntil: null };
    const parsed = JSON.parse(raw) as PinLockoutState;
    if (parsed.lockedUntil && Date.now() >= parsed.lockedUntil) {
      const reset: PinLockoutState = { failedAttempts: 0, lockedUntil: null };
      localStorage.setItem(LOCKOUT_STATE_KEY, JSON.stringify(reset));
      return reset;
    }
    return {
      failedAttempts: typeof parsed.failedAttempts === 'number' ? parsed.failedAttempts : 0,
      lockedUntil: typeof parsed.lockedUntil === 'number' ? parsed.lockedUntil : null,
    };
  } catch {
    return { failedAttempts: 0, lockedUntil: null };
  }
}

export function recordFailedPinAttempt(): PinLockoutState {
  const current = getLockoutState();
  const nextAttempts = current.failedAttempts + 1;
  const lockedUntil =
    nextAttempts >= MAX_PIN_ATTEMPTS ? Date.now() + LOCKOUT_DURATION_MS : null;
  const next: PinLockoutState = {
    failedAttempts: nextAttempts,
    lockedUntil,
  };
  try {
    localStorage.setItem(LOCKOUT_STATE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function resetPinLockout(): PinLockoutState {
  const reset: PinLockoutState = { failedAttempts: 0, lockedUntil: null };
  try {
    localStorage.setItem(LOCKOUT_STATE_KEY, JSON.stringify(reset));
  } catch {
    // ignore
  }
  return reset;
}

export function createNewRecord(): AssessmentRecord {
  const now = new Date().toISOString();
  const existingIds = new Set(loadAllRecords().map((r) => r.id));
  let id = generateRecordId();
  while (existingIds.has(id)) {
    id = generateRecordId();
  }

  const record: AssessmentRecord = {
    id,
    pin: generatePin(),
    pinAcknowledged: false,
    pinMigratedNotice: false,
    createdAt: now,
    updatedAt: now,
    childAnswers: {},
    parentAnswers: {},
    childCurrentIndex: { ilgi: 0, beceri: 0, deger: 0 },
    parentCurrentDimIndex: { ilgi: 0, beceri: 0, deger: 0 },
    parentApproved: false,
  };

  const all = loadAllRecords();
  persistAllRecords([record, ...all]);
  return record;
}

export function saveRecord(updated: AssessmentRecord): AssessmentRecord {
  const next: AssessmentRecord = {
    ...updated,
    updatedAt: new Date().toISOString(),
  };
  const all = loadAllRecords();
  const index = all.findIndex((r) => r.id === next.id);
  if (index >= 0) {
    all[index] = next;
  } else {
    all.unshift(next);
  }
  persistAllRecords(all);
  return next;
}

export function acknowledgeRecordPin(recordId: string): AssessmentRecord | null {
  const record = getRecordById(recordId);
  if (!record) return null;
  record.pinAcknowledged = true;
  record.pinMigratedNotice = false;
  return saveRecord(record);
}

export function updateRecordAnswer(
  recordId: string,
  role: ActorRole,
  itemId: string,
  value: AnswerValue
): AssessmentRecord | null {
  const record = getRecordById(recordId);
  if (!record) return null;

  if (role === 'child') {
    record.childAnswers = { ...record.childAnswers, [itemId]: value };
  } else {
    record.parentAnswers = { ...record.parentAnswers, [itemId]: value };
  }
  markDeviceActivityForRecord(record.id);
  return saveRecord(record);
}

export function updateSessionCursor(
  recordId: string,
  role: ActorRole,
  sectionId: SectionId,
  index: number
): AssessmentRecord | null {
  const record = getRecordById(recordId);
  if (!record) return null;

  if (role === 'child') {
    record.childCurrentIndex = { ...record.childCurrentIndex, [sectionId]: index };
  } else {
    record.parentCurrentDimIndex = { ...record.parentCurrentDimIndex, [sectionId]: index };
  }
  return saveRecord(record);
}

export function setParentApproval(recordId: string, approved: boolean): AssessmentRecord | null {
  const record = getRecordById(recordId);
  if (!record) return null;
  record.parentApproved = approved;
  return saveRecord(record);
}

export function deleteRecord(recordId: string): void {
  const all = loadAllRecords().filter((r) => r.id !== recordId);
  persistAllRecords(all);
  try {
    const set = loadDeviceActivityIds();
    set.delete(recordId.toUpperCase());
    localStorage.setItem(DEVICE_ACTIVITY_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore
  }
}

export function createSampleDemoRecord(): AssessmentRecord {
  const now = new Date().toISOString();
  const existingIds = new Set(loadAllRecords().map((r) => r.id));
  let id = generateRecordId();
  while (existingIds.has(id)) {
    id = generateRecordId();
  }

  const childPattern: Record<string, AnswerValue[]> = {
    doga_yasam: [5, 5, 4, 5, 4, 5],
    teknoloji_sistemler: [3, 4, 3, 3, 4, 3],
    tasarim_uretim: [5, 4, 5, 5, 4, 4],
    ifade_iletisim: [4, 4, 3, 4, 4, 3],
    sosyal_yardim: [3, 4, 5, 4, 4, 3],
    arastirma_analiz: [5, 4, 5, 4, 5, 4],
    sozel_dil: [4, 4, 3, 4, 4, 4],
    mantiksal_sayisal: [4, 5, 4, 4, 3, 4],
    gorsel_uzamsal: [5, 5, 4, 5, 5, 4],
    uygulamali_el: [4, 4, 3, 4, 5, 4],
    sosyal_isbirligi: [4, 4, 3, 5, 4, 4],
    ozduzenleme_planlama: [3, 3, 2, 3, 3, 2],
    merak_ogrenme: [5, 5, 5, 4, 5],
    yardimseverlik_paylasim: [4, 5, 4, 4, 5],
    sorumluluk_guvenilirlik: [4, 3, 4, 4, 3],
    adalet_esitlik: [5, 4, 5, 5, 4],
    ozgurluk_ozgunluk: [5, 5, 4, 4, 5],
    emek_sebat: [4, 4, 4, 5, 3],
    isbirligi_aidiyet: [4, 4, 4, 5, 4],
  };

  const parentPattern: Record<string, AnswerValue[]> = {
    doga_yasam: [5, 4, 5, 4, 4, 5],
    teknoloji_sistemler: [5, 4, 5, 4, 5, 4],
    tasarim_uretim: [5, 5, 4, 5, 4, 5],
    ifade_iletisim: [4, 4, 4, 3, 4, 4],
    sosyal_yardim: [4, 4, 5, 4, 4, 4],
    arastirma_analiz: [4, 5, 4, 4, 5, 4],
    sozel_dil: [4, 4, 4, 4, 4, 4],
    mantiksal_sayisal: [4, 4, 5, 4, 4, 4],
    gorsel_uzamsal: [5, 4, 5, 4, 5, 4],
    uygulamali_el: [4, 4, 4, 4, 4, 4],
    sosyal_isbirligi: [4, 5, 4, 5, 4, 4],
    ozduzenleme_planlama: [2, 3, 2, 3, 2, 2],
    merak_ogrenme: [5, 5, 5, 5, 4],
    yardimseverlik_paylasim: [5, 5, 4, 4, 5],
    sorumluluk_guvenilirlik: [4, 4, 4, 4, 3],
    adalet_esitlik: [5, 5, 4, 5, 5],
    ozgurluk_ozgunluk: [4, 4, 3, 4, 4],
    emek_sebat: [4, 5, 4, 4, 4],
    isbirligi_aidiyet: [4, 4, 5, 5, 4],
  };

  const childAnswers: AnswerMap = {};
  const parentAnswers: AnswerMap = {};
  const dimCounter: Record<string, number> = {};

  for (const item of INVENTORY_ITEMS) {
    const idx = dimCounter[item.dimensionId] ?? 0;
    dimCounter[item.dimensionId] = idx + 1;
    childAnswers[item.id] = childPattern[item.dimensionId]?.[idx] ?? 3;
    parentAnswers[item.id] = parentPattern[item.dimensionId]?.[idx] ?? 3;
  }

  const record: AssessmentRecord = {
    id,
    pin: generatePin(),
    pinAcknowledged: false,
    pinMigratedNotice: false,
    createdAt: now,
    updatedAt: now,
    childAnswers,
    parentAnswers,
    childCurrentIndex: { ilgi: 35, beceri: 35, deger: 34 },
    parentCurrentDimIndex: { ilgi: 5, beceri: 5, deger: 6 },
    parentApproved: true,
    isDemo: true,
  };

  const all = loadAllRecords();
  persistAllRecords([record, ...all]);
  markDeviceActivityForRecord(record.id);
  return record;
}
