// Tiplenmiş veri modeli. Tauri tarafında Rust `ts-rs` bunun aynısını üretecek;
// tarayıcı önizlemesinde seed.ts bu tipleri doldurur.

export type CardStatus = "RED" | "YELLOW" | "GREEN";
export type Screen = "panel" | "foto" | "refleks" | "drill";

export interface ReflexCard {
  id: string; // "R1", "G3"
  title: string;
  topic: string; // slug — drill eşleşmesi için
  status: CardStatus;
  targetSeconds: number;
  hero: string; // "🧠 Kafanı nasıl çalıştır" satırı
  shortcut?: string;
  recognition?: string; // tanıma sinyali
  trap?: string;
  example?: string;
  zone: number; // 0 (zayıf) .. 1 (sağlam)
  dueDays: number; // SRS: kaç gün sonra (mock)
}

export interface ErrorEntry {
  id: string; // "H1"
  mistake: string;
  where: string;
  remedy: string; // panzehir
  frequency: number; // dolu nokta sayısı (●)
}

export interface WeakTopic {
  cardId: string;
  title: string;
  verdict: string; // "zayıf — drill gerek"
  zone: number;
  topic: string;
}

export interface Contributor {
  name: string;
  value: string; // mono gösterim
  verdict: string;
  zone: number;
  spark: number[]; // mini geçmiş
}

export interface DrillOption {
  label: string; // "A"
  text: string;
}
export interface DrillQuestion {
  no: number;
  prompt: string;
  options: DrillOption[];
  correct: string; // "A" — reveal'a kadar gösterilmez
  reflexNote: string;
}
export interface DrillSet {
  trick: string;
  title: string;
  setNo: number;
  level: number;
  targetSeconds: number;
  reminder: string;
  questions: DrillQuestion[];
}

export interface Workspace {
  score: number;
  scoreVerdict: string;
  scoreDelta: string;
  streakDays: number;
  contributors: Contributor[];
  weakTopics: WeakTopic[];
  weeklyBars: number[];
  heatmap: number[]; // 0..4 yoğunluk, kronolojik (son = bugün)
  cards: ReflexCard[];
  errors: ErrorEntry[];
  drills: Record<string, DrillSet>;
}

export function zoneColor(z: number): string {
  if (z < 0.25) return "var(--zone-critical)";
  if (z < 0.45) return "var(--zone-weak)";
  if (z < 0.65) return "var(--zone-progress)";
  if (z < 0.85) return "var(--zone-solid)";
  return "var(--zone-strong)";
}
