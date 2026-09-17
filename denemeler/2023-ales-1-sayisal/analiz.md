# 📄 Analiz — ALES 2023/1 Sayısal · Soru 1–24

Format: takılınan/yanlış/uzun sorular **tam kart**; temiz çözülenler **tek satır** (yalnız
gereksiz işlem görülürse `⚡` notu). Kartların tepesinde **🧠 kafanı nasıl çalıştır**.
Cevaplar benim hesabım — elinde **cevap anahtarı** varsa ⚠️ işaretli 2 soruyu teyit edelim.

---

## 🔴 Takıldığın / müdahale edilen sorular (tam kart)

### S6 — Oranlı sıralama · Tür: "k'ya eşitle" + negatif sıralama · Hedef: ~1.5 dk ⚠️
`(a+b)/2=(a+c)/4=(b+c)/3, a,b,c farklı negatif → sıralama?`
🧠 **Kafanı nasıl çalıştır:** Üç şeyin eşit olduğu zinciri görünce hepsini **tek bir k'ya
eşitle**, her değişkeni k cinsinden yaz. İşaret kararını en sona bırak.
- İlk hamle: `a+b=2k, a+c=4k, b+c=3k` → topla → `a+b+c=4.5k` → `a=1.5k, b=0.5k, c=2.5k`.
- Negatif adımı: hepsi negatifse **k<0**. k negatifken katsayı büyüdükçe değer **küçülür**
  ⇒ `c(2.5k) < a(1.5k) < b(0.5k)` ⇒ **c < a < b** = **E**.
- Doğrulama (10 sn): `a=−3, b=−1, c=−5` → `−5<−3<−1` ✓ hepsi negatif ve farklı ✓.
- ⚠️ **Cevap uyuşmazlığı:** görselde B) b<a<c işaretli görünüyor; hesap **E) c<a<b** veriyor.
  Anahtarla teyit et. (Tuzak: negatifte sıralamayı ters çevirmemek → bkz. `refleks-karnesi` R5.)

### S7 — Denklem sistemi · Tür: "toplamı bul" · Hedef: ~1 dk
`x−z=6, 2x+y=14, y+3z=5 → x+y+z=?`  · Senin notun: *"çok zaman kaybettim, amacım ne olmalıydı?"*
🧠 **Kafanı nasıl çalıştır:** Amacın **x+y+z toplamı** — o yüzden değişkenleri tek tek
avlama. Zaten iki denklem birer değişkeni yalnız bırakmış: onları en kolay değişkene bağla,
tek denkleme in. "Amacım ne?" derdinin cevabı: *hedef toplam, o yüzden en kısa indirgeme.*
- İlk hamle: z'yi seç → `x=z+6`, `y=5−3z` → `2x+y=14`'e koy: `2(z+6)+(5−3z)=14 ⇒ z=3`.
- Sonra `x=9, y=−4` → `x+y+z = 8` = **C**.
- Kök neden (yavaşlığın): üç bilinmeyeni dağınık yok etmeye çalışmak. Refleks: hedef toplamsa
  önce "doğrudan toplayınca çıkıyor mu?", çıkmıyorsa "en kolay değişkene indir." (R4)
- Tanıma sinyali: 3 denklem, biri/ikisi zaten `x=...`, `y=...` formuna yakın.

### S9 — Mutlak değer · Tür: `|X|=|Y|` eşitliği · Hedef: ~1.5 dk
`|a|=|b|=|a−c|, sıfırdan farklı ve farklı → I: a·c>0, II: a=b+c, III: a·b−c<0 hangileri?`
Senin notun: *"başta c=−2a dedim, o hata çok zaman kaybettirdi."*
🧠 **Kafanı nasıl çalıştır:** `|X|=|Y|` gördüğün an işaret tahminine **girme** — **kare al**.
Zihnin "içi + mi − mi" diye dallanıyorsa dur, karesini alınca dallanma biter. Senin
kaybın tam buradaydı: `|a−c|`'nin işaretini gözle atadın → `c=−2a`.
- İlk hamle: `|a|=|a−c| ⇒ a²=(a−c)² ⇒ c(c−2a)=0 ⇒ c=2a` (c≠0). Ayrıca `|a|=|b|, a≠b ⇒ b=−a`.
- Değerlendir (`b=−a, c=2a`): I) `a·c=2a²>0` ✓ hep · II) `b+c=−a+2a=a` ✓ hep ·
  III) `a·b−c=−a²−2a`, işaret **değişir** (a=−1 için +) ⇒ değil. ⇒ **I ve II = C**.
- Kısayol: mutlak değer eşitliğinde **kare al** = tüm ± durumlarını tek adımda bitir. (R1)
- Tuzak: içteki işareti gözle atamak (senin `c=−2a` hatan → `hata-defteri` H1).

### S10 — Eşitsizlik · Tür: bileşik eşitsizlik + tam sayı toplamı · Hedef: ~1.5 dk ⚡
`(x−1)/2 < (x+2)/3 < 3x+9 → tam sayı x'lerin toplamı?`
🧠 **Kafanı nasıl çalıştır:** Bileşik eşitsizliği **iki ayrı eşitsizliğe** böl, her birini
çöz, kesişimdeki tam sayıları topla. Payı temizlerken **paranteze dikkat** — burada takıldın.
- İlk hamle: 6 ile çarp → `3(x−1) < 2(x+2) < 6(3x+9)` → `3x−3 < 2x+4 < 18x+54`.
  Sol: `x<7`. Sağ: `−50<16x ⇒ x>−3.125`. ⇒ `x ∈ {−3,...,6}` → toplam **15** = **A**.
- ⚡ **Müdahale:** çözümünde `3(x−1)`'i `3x−1` yazmışsın — doğrusu `3x−3`. Bu dağıtım kayması
  cevabı bozar (`3x−1` ile `x<5` çıkar, yanlış). Payı açarken **her terime dağıt** (H5).
- Tanıma sinyali: `A < B < C` tek satır → daima ikiye böl.

### S22 — Olasılık · Tür: eşiği sayıya çevir + binom · Hedef: ~2 dk ⚠️
`5 kişi rastgele çay(5₺)/kahve(15₺); Ahmet 60₺ ile öder, yetmezse kart. Nakit olasılığı?`
Senin notun: *"cevabın bu olduğuna eminim ama nasıl yapıldığını hatırlamıyorum."*
🧠 **Kafanı nasıl çalıştır:** Paradan korkma, **eşiği adete çevir.** "60₺ yeter mi?" sorusunu
"kaç kahve çıkarsa yeter?" sorusuna dönüştür; sonra binom katsayısıyla say.
- İlk hamle: k = kahve sayısı → toplam `= 15k + 5(5−k) = 10k+25`. Nakit yeter: `10k+25 ≤ 60 ⇒ k≤3`.
- Her kişi 1/2 → `P(nakit) = [C(5,0)+C(5,1)+C(5,2)+C(5,3)]/2⁵ = 26/32 = 13/16` = **B**.
- ⚠️ **Cevap uyuşmazlığı:** senin hatırladığın A) 7/8; hesap **13/16 (B)** veriyor. Anahtarla teyit et.
- Kısayol: "yeterli/aşan" görürsen tümleyen (`1−P(kart)`) de dener; hangisi kısa (R2).
- Tuzak: durumları tek tek yazıp boğulmak → eşiği sayıya çevir, bitir (H2).

### S24 — Permütasyon · Tür: "kaç farklı kelime" · Hedef: ~2 dk
`Kelime: _ _ _ I _ _ K, Harfler: A A I K M Ş T → kaç farklı anlamlı/anlamsız kelime?`
Senin notun: *"ihtimalleri düşünmek çok yorucu geldi, permütasyon bolca çözmem gerek."*
🧠 **Kafanı nasıl çalıştır:** "Yorucu" hissi gelince kaba kuvvete kaçma — **problemi küçült.**
İlk iş: **kaç konum zaten kilitli?** Sabit harfleri yerine koy, sadece **boş kutuları** say;
tekrar eden harf varsa böl. Korkutucu tablo böyle küçük bir `n!` sayısına iner.
- Yöntem: sabitleri (görselde açılan harfler: I, K...) yerleştir → kalan boş slot sayısı `n`
  → kalan harflerde tekrar varsa `n!/(tekrar!)`.
- ⚠️ **Görselden netleştirelim:** açılan (sabit) tam konumları netleşince kesin sayıyı
  birlikte hesaplayalım; şıklar 8–30 aralığında olduğu için birden fazla konum kilitli olmalı.
  Refleksin doğru; eksik olan tek şey sabitleri tam okumak.
- Bu tip senin **1 numaralı drill hedefin** → *"permütasyon drill"* de, üzerine gideceğiz.

---

## 🟢 Temiz çözülenler (tek satır + gereken yerde müdahale)

- **S1** · Basamaklı kesir · hedef ~40 sn · 🧠 en içten dışa sadeleştir → `(4/11)/(8/11)=1/2` (**C**).
- **S2** · Üslü · hedef ~40 sn · 🧠 her tabanı asal tabana (2,3) indir → `2⁵=32` (**C**).
- **S3** · Köklü · hedef ~50 sn · 🧠 kök içini çarpanına ayır, ortak `√11` yakala → `6/2=3` (**E**).
- **S4** · Faktöriyel · hedef ~45 sn · 🧠 `5!`'i ortak çarpan al → `175/5=35` (**A**).
- **S5** · Kriptaritmetik · hedef ~90 sn · 🧠 sağdan elde ile → `A+B=16, C=5, D=7`; toplam **28** (**A**). ✓ senin sonucun doğru.
- **S8** · Parite · hedef ~60 sn · 🧠 sadece tek/çift izle, `2c²` çift→at → `a+b` tek & `a+c` tek ⇒ `b+c` **çift** (**B**).
- **S11** · Üslü denklem · hedef ~75 sn · 🧠 base-2'ye çevir, ortak `2^(2x−1)` çarpanını at → `7·2^(2x−1)=28 ⇒ x=3/2` (**E**).
- **S12** · Bileşke fonksiyon · hedef ~75 sn · 🧠 içi hedefe eşitle (`(x+1)/2=7 ⇒ x=13`), yerine koy. ⚠️ *görseldeki `a`'lı ifade tam okunamadı — soruyu birlikte netleştirelim.*
- **S13** · Kümeler/Venn · hedef ~90 sn · 🧠 en içten (A∩B∩C) dışa doğru bölge bölge doldur, verilenleri tek tek yaz. *(bölge sayıları görselden netleşince kesin sonuç.)*
- **S14** · Bölünebilme+rakam · hedef ~60 sn · 🧠 `BB=11B` (4'e böl ⇒ B∈{4,8}), `AB` 3'e böl → A'ların toplamı **27** (**E**). ✓
- **S15** · Kriptaritmetik · hedef ~75 sn · 🧠 sağdan elde ile → `768+29=797` ⇒ A+B=**16** (**E**). ✓
- **S16** · Sayı kurma (çiftbeş) · hedef ~90 sn · 🧠 koşulu ikiye böl (sayı 5'e böl **ve** rakam toplamı 5'e böl); en büyük 965, en küçük 140 → fark **825** (**B**). ✓
- **S17** · Yaş · hedef ~75 sn · 🧠 tablo kur, **fark sabiti**ni kullan → dede−(Kaan+baba)=**18** (**D**).
- **S18** · Problem (indirim) · hedef ~90 sn · 🧠 birim fiyata `p` de: `95p−92p=3p=210 ⇒ p=70`; öder `95p=` **6650** (**C**).
- **S19** · Örüntü/spiral · hedef ~110 sn · 🧠 kuralı 2–3 adım elle simüle et, periyodu yakala. *(uzun tip; sınavda gerekirse 2. tura.)*
- **S20** · Hız/uzaklık · hedef ~90 sn · 🧠 hız = kapsama/süre (`12.5/5=2.5 km/dk`), ölü bölge = `hız·12=30`; `d−25=30 ⇒ d=` **55** (**A**).
- **S21** · Problem (kâr) · hedef ~90 sn · 🧠 maliyeti çöz (`1800−1125=675 ⇒ birim 15`), denklem kur → solgun **18** (**C**).
- **S23** · Örüntü (harf tahmin) · hedef ~90 sn · 🧠 iki tahmini üst üste koy, sabit doğru konumları çıkar → ilk N, son K (**E**).

---

## 📌 Bu denemenin özeti
- **Doğrulanan cevaplar:** S1-C, S2-C, S3-E, S4-A, S5-A, S7-C, S8-B, S9-C, S10-A, S11-E,
  S14-E, S15-E, S16-B, S17-D, S18-C, S20-A, S21-C, S22-B, S23-E · S6-**E** (uyuşmazlık).
- **Netleştirilecek:** S12 (`a`'lı ifade), S13 (Venn bölgeleri), S24 (sabit konumlar).
- **⚠️ Anahtarla teyit:** S6 (E mi B mi), S22 (B mi A mı) — sen "emin"din, hesap farklı çıktı.
- **Müdahale:** S10'da dağıtım kayması (`3x−3` yerine `3x−1`).
- **Drill önceliğin (bu denemeden):** 1) permütasyon (S24) · 2) olasılık (S22) ·
  3) mutlak değer (S9) · 4) denklem sistemi hızı (S7). → `refleks-karnesi.md` R1–R4.
