// Gerçek ALES içeriğinden birebir seed. Tauri eklendiğinde bu veriler
// refleks-karnesi.md / hata-defteri.md / alistirmalar/**'dan parse edilecek.
import type { Workspace, ReflexCard, ErrorEntry, DrillSet } from "./types";

const cards: ReflexCard[] = [
  {
    id: "R1",
    title: "Mutlak değer eşitliği",
    topic: "mutlak-deger",
    status: "RED",
    targetSeconds: 90,
    hero:
      "`|X| = |Y|` gördüğün an işaret/durum tahminine girme — **iki tarafın karesini al.** Kare, tüm ± dallanmasını tek adımda kapatır.",
    shortcut: "`|X|=|Y| ⇒ X²=Y² ⇒ (X−Y)(X+Y)=0` — iki temiz kök.",
    recognition: "İçinde `|...|` olan bir **eşitlik**; özellikle `|a|=|b|=|a−c|` zinciri.",
    trap: "`|a−c|` içindeki işareti gözle atamak → `c=−2a` gibi ters sonuç.",
    example: "`|a|=|a−c| ⇒ a²=(a−c)² ⇒ c(c−2a)=0 ⇒ c=2a` (c≠0)",
    zone: 0.2,
    dueDays: 0,
  },
  {
    id: "R2",
    title: "Olasılıkta koşulu sayıya çevir",
    topic: "olasilik",
    status: "RED",
    targetSeconds: 120,
    hero:
      "Olasılıkta bir eşik (para/uzunluk/ağırlık) varsa saymaya çalışma — **“bu koşul kaç X’e denk?”** diye eşiği bir **adete** indir, sonra binom yaz.",
    shortcut: "Her biri iki durumdan biri (p=1/2) ⇒ n denemede `C(n,k)/2ⁿ`. Toplam olay `2ⁿ`.",
    recognition: "“rastgele”, “her biri ... alıyor”, bir bütçe/eşik, “olasılığı kaçtır”.",
    trap: "Tek tek durum yazıp boğulmak; eşiği sayıya çevirmemek.",
    example: "5 kişi çay(5)/kahve(15), eşik 60₺ ⇒ k≤3 ⇒ `P=C(5,0..3)/32=13/16`",
    zone: 0.42,
    dueDays: 0,
  },
  {
    id: "R3",
    title: "Permütasyon: önce sabitle, sonra sırala",
    topic: "permutasyon",
    status: "RED",
    targetSeconds: 120,
    hero:
      "“Kaç farklı dizilim” seni yorunca panikleme — ilk iş **“kaç konum zaten kilitli?”**. Sabitleri koy, sadece **boş kutuları** say.",
    shortcut: "Kalan slotlar tekrarlı ise `n! / (tekrarların faktöriyelleri)`.",
    recognition: "“kaç farklı ... dizilebilir”, bazı konumlar verili, tekrar eden harf.",
    trap: "Tüm harfleri baştan permüte edip sonra kısıt uygulamak; tekrarları bölmeyi unutmak.",
    example: "(1) sabitleri koy → (2) boş slot n → (3) tekrarları böl → (4) çarp",
    zone: 0.18,
    dueDays: 0,
  },
  {
    id: "R4",
    title: "Denklem sistemi: hedefe göre indirge",
    topic: "denklem-sistemi",
    status: "RED",
    targetSeconds: 60,
    hero:
      "Soru bir **toplam** (`x+y+z=?`) istiyorsa her değişkeni tek tek bulma. Önce denklemleri **doğrudan topla**; çıkmazsa en kolay yalnız değişkene indirge.",
    recognition: "3 denklem 3 bilinmeyen, biri zaten bir değişkeni yalnız bırakmış.",
    trap: "Dağınık yok etme; hedef toplamken tek tek çözüp zaman yakmak.",
    example: "`x−z=6, 2x+y=14, y+3z=5 ⇒ z=3,x=9,y=−4 ⇒ toplam 8`",
    zone: 0.5,
    dueDays: 1,
  },
  {
    id: "G1",
    title: "Üslü ifade",
    topic: "uslu",
    status: "YELLOW",
    targetSeconds: 45,
    hero: "Her tabanı **asal tabana** (2 ve 3) indir, sonra üsleri topla/çıkar.",
    example: "`2⁷·4³·9⁴/6⁸ = 2⁵ = 32`",
    zone: 0.72,
    dueDays: 2,
  },
  {
    id: "G2",
    title: "Köklü ifade",
    topic: "koklu",
    status: "YELLOW",
    targetSeconds: 45,
    hero: "Kök içini **çarpanına ayır**, tam kareyi dışarı at, ortak `√` yakala.",
    example: "`√176=4√11, √99=3√11, √44=2√11`",
    zone: 0.7,
    dueDays: 2,
  },
  {
    id: "G3",
    title: "Faktöriyel",
    topic: "faktoriyel",
    status: "YELLOW",
    targetSeconds: 45,
    hero: "En küçük faktöriyeli **ortak çarpan** olarak dışarı al, gerisi sayı.",
    example: "`7!=42·5!, 6!=6·5! ⇒ 175/5 = 35`",
    zone: 0.74,
    dueDays: 3,
  },
  {
    id: "G4",
    title: "Basamaklı (iç içe) kesir",
    topic: "ic-ice-kesir",
    status: "YELLOW",
    targetSeconds: 45,
    hero: "**En içten dışa** sadeleştir, her katı tek kesir yap.",
    example: "`2+3/4=11/4 ⇒ (4/11)/(8/11)=1/2`",
    zone: 0.68,
    dueDays: 3,
  },
  {
    id: "R5",
    title: "“k’ya eşitle” oranlı sıralama",
    topic: "oranli-siralama",
    status: "GREEN",
    targetSeconds: 90,
    hero:
      "`(a+b)/2=(a+c)/4=(b+c)/3` gibi zincirde hepsini **ortak k’ya eşitle**, her değişkeni k cinsinden yaz, sonra işareti uygula.",
    trap: "Negatifte sıralamayı ters çevirmemek (büyük katsayı = daha küçük değer).",
    example: "`a=1.5k, b=0.5k, c=2.5k`, k<0 ⇒ `c<a<b`",
    zone: 0.82,
    dueDays: 4,
  },
  {
    id: "R6",
    title: "Tek/çift (parite)",
    topic: "parite",
    status: "GREEN",
    targetSeconds: 60,
    hero:
      "Sayısal değeri değil **sadece pariteyi** takip et. `2·(herhangi)` her zaman çift → at; katsayı tek ise pariteyi değiştirmez.",
    example: "`3a+5b+2c²` tek ⇒ `a+b` tek; `a+c` tek ⇒ `b+c` **çift**",
    zone: 0.85,
    dueDays: 5,
  },
  {
    id: "R7",
    title: "Kriptaritmetik (harfli toplama)",
    topic: "kriptaritmetik",
    status: "GREEN",
    targetSeconds: 90,
    hero:
      "**Sağdan (birler) başla**, her sütunda elde (carry) 0/1 diye ilerle. En soldaki taşma en büyük basamağı bedava verir.",
    trap: "Elde taşımayı unutmak; soldan başlamak.",
    example: "`A+B=16, C=5, D=7`; `768+29=797`",
    zone: 0.8,
    dueDays: 5,
  },
  {
    id: "R8",
    title: "Yaş problemi",
    topic: "yas",
    status: "GREEN",
    targetSeconds: 90,
    hero:
      "Kişileri sütun, yılları satır yapıp **tablo** kur. **Yaş farkı sabittir**; çoğu soru bu sabiti sorar.",
    example: "dede − (Kaan+baba) = 18 (fark sabiti sayesinde x’ler gider)",
    zone: 0.78,
    dueDays: 6,
  },
  {
    id: "R9",
    title: "Bölünebilme + rakam",
    topic: "bolunebilme",
    status: "GREEN",
    targetSeconds: 60,
    hero:
      "Rakam yapısını cebire çevir: `BB = 11·B`, `AB = 10A+B`. Bölünebilme kuralını bu forma uygula.",
    example: "`BB=11B` 4’e bölünür ⇒ `B∈{4,8}`; `AB` 3’e bölünür ⇒ `A+B≡0 (mod 3)`",
    zone: 0.8,
    dueDays: 6,
  },
];

const errors: ErrorEntry[] = [
  { id: "H1", mistake: "Mutlak değerde işareti gözle atamak (c=−2a gibi)", where: "S9", remedy: "|X|=|Y| görünce kare al, dallanma", frequency: 1 },
  { id: "H2", mistake: "Olasılıkta durumları tek tek sayıp boğulmak", where: "S22", remedy: "Eşiği adete çevir → binom + tümleyen", frequency: 1 },
  { id: "H3", mistake: "Permütasyonda tüm harfleri baştan permüte edip sonra kısıtlamak", where: "S24", remedy: "Önce sabitle, sadece boş slotu say", frequency: 1 },
  { id: "H4", mistake: "Denklem sisteminde hedef toplamken her değişkeni tek tek çözmek", where: "S7", remedy: "En kolay değişkene indirge, tek zincir", frequency: 1 },
  { id: "H5", mistake: "Parantez dağıtırken hata (3(x−1)=3x−3)", where: "S10", remedy: "Her terime dağıt, kontrol et", frequency: 1 },
  { id: "H6", mistake: "Emin olunan cevabı yöntemsiz işaretlemek / yanlış hatırlamak", where: "S6, S22", remedy: "“Eminim” hissine güvenme; 10 sn hızlı doğrulama yap", frequency: 2 },
];

const mutlakDegerSet: DrillSet = {
  trick: "mutlak-deger",
  title: "Mutlak Değer",
  setNo: 1,
  level: 2,
  targetSeconds: 60,
  reminder:
    "`|X|=|Y|` gördüğün an işaret tahminine girme → **kare al** ya da `X=Y veya X=−Y` yaz.",
  questions: [
    {
      no: 1,
      prompt: "`|x − 3| = |x + 5|` ise x kaçtır?",
      options: [
        { label: "A", text: "−1" },
        { label: "B", text: "1" },
        { label: "C", text: "−2" },
        { label: "D", text: "2" },
        { label: "E", text: "0" },
      ],
      correct: "A",
      reflexNote: "Kare al: (x−3)²=(x+5)² ⇒ −16x=16 ⇒ x=−1. İşaret tahmini yapmadan tek adımda.",
    },
    {
      no: 2,
      prompt: "`|2x − 1| = |x + 4|` eşitliğini sağlayan x değerlerinin toplamı kaçtır?",
      options: [
        { label: "A", text: "4" },
        { label: "B", text: "3" },
        { label: "C", text: "5" },
        { label: "D", text: "−4" },
        { label: "E", text: "0" },
      ],
      correct: "A",
      reflexNote: "Kare al ⇒ x²−4x−5=0 ⇒ kökler 5 ve −1 ⇒ toplam 4 (Vieta: −b/a).",
    },
    {
      no: 3,
      prompt: "a ve b sıfırdan farklı, `|a| = |b|` ve a ≠ b ise a + b kaçtır?",
      options: [
        { label: "A", text: "0" },
        { label: "B", text: "1" },
        { label: "C", text: "2a" },
        { label: "D", text: "2b" },
        { label: "E", text: "−1" },
      ],
      correct: "A",
      reflexNote: "|a|=|b| ⇒ a=±b; a≠b olduğundan a=−b ⇒ a+b=0.",
    },
    {
      no: 4,
      prompt: "`|a| = |a − 6|` ise a kaçtır?",
      options: [
        { label: "A", text: "2" },
        { label: "B", text: "3" },
        { label: "C", text: "6" },
        { label: "D", text: "−3" },
        { label: "E", text: "4" },
      ],
      correct: "B",
      reflexNote: "Kare al ⇒ 0=−12a+36 ⇒ a=3 (a=a−6 imkânsız olduğundan tek kök).",
    },
    {
      no: 5,
      prompt: "`|x² − 4| = |x² − 16|` ise x² kaçtır?",
      options: [
        { label: "A", text: "8" },
        { label: "B", text: "10" },
        { label: "C", text: "12" },
        { label: "D", text: "20" },
        { label: "E", text: "6" },
      ],
      correct: "B",
      reflexNote: "x²−4=x²−16 imkânsız ⇒ x²−4=−(x²−16) ⇒ 2x²=20 ⇒ x²=10.",
    },
  ],
};

// Deterministik ısı haritası (84 gün ~ 12 hafta). Son eleman = bugün.
function buildHeat(): number[] {
  const out: number[] = [];
  for (let i = 0; i < 84; i++) {
    const seed = (i * 37 + 11) % 17;
    let v = 0;
    if (i > 55) v = seed % 5; // son haftalarda daha aktif
    else if (i > 30) v = seed % 4 === 0 ? 2 : seed % 3;
    else v = seed % 6 === 0 ? 1 : 0;
    out.push(Math.min(4, v));
  }
  out[out.length - 1] = 2; // bugün
  return out;
}

export const workspace: Workspace = {
  score: 72,
  scoreVerdict: "gelişiyor",
  scoreDelta: "▲6 bu hafta",
  streakDays: 5,
  contributors: [
    { name: "Doğruluk", value: "%78", verdict: "sağlam", zone: 0.8, spark: [3, 4, 4, 5, 5, 6, 6] },
    { name: "Kapsam", value: "12/24 tip", verdict: "gelişiyor", zone: 0.5, spark: [1, 2, 3, 4, 5, 5, 6] },
    { name: "Hız", value: "1.7 dk/soru", verdict: "yavaş", zone: 0.3, spark: [2, 2, 3, 2, 3, 4, 4] },
    { name: "Seri", value: "5 gün", verdict: "sağlam", zone: 0.8, spark: [0, 1, 2, 3, 4, 4, 5] },
  ],
  weakTopics: [
    { cardId: "R1", title: "Mutlak değer eşitliği", verdict: "zayıf — drill gerek", zone: 0.2, topic: "mutlak-deger" },
    { cardId: "R3", title: "Permütasyon", verdict: "zayıf — drill gerek", zone: 0.18, topic: "permutasyon" },
    { cardId: "H6", title: "“Eminim” tuzağı (yöntemsiz işaretleme)", verdict: "tekrar eden hata ●●", zone: 0.3, topic: "meta" },
    { cardId: "R2", title: "Olasılık — koşulu sayıya çevir", verdict: "gelişiyor", zone: 0.42, topic: "olasilik" },
    { cardId: "R4", title: "Denklem sistemi", verdict: "gelişiyor", zone: 0.5, topic: "denklem-sistemi" },
  ],
  weeklyBars: [1, 3, 2, 5, 7, 6, 8],
  heatmap: buildHeat(),
  cards,
  errors,
  drills: { "mutlak-deger": mutlakDegerSet },
};
