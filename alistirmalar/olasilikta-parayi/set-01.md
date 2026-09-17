# Olasılıkta "parayı sayıya çevir" — Set 01 · Seviye: 2 · Hedef: ~120 sn/soru
🧠 **Hatırlatma (R2):** Eşiği (para/uzunluk/puan) **doğrudan sayma.** Önce "kaç tanesi büyük
seçenek?" diye bir **adet k** tanımla, toplamı k cinsinden yaz, eşitsizliği çöz → k aralığı çıkar.
Sonra o aralıktaki `C(n,k)`'leri topla, `2ⁿ`'e böl. "En az / en fazla / pozitif" gördüğünde
tümleyeni de düşün: `P = 1 − P(karşıtı)` bazen daha kısa.

> Süreni her sorunun yanına yaz. Önce hepsini çöz, sonra en alttaki cevapları aç.

1) 5 kişinin her biri bağımsızca (eşit olasılıkla) ya **çay (4₺)** ya **kahve (10₺)** alıyor.
   Toplam hesabın **en fazla 28₺** olması olasılığı kaçtır?
   A) 3/16  B) 5/32  C) 1/2  D) 13/16  E) 1/32    · [süren: ___]

2) 6 kişinin her biri bir kasaya (eşit olasılıkla) ya **5₺** ya **15₺** atıyor.
   Toplam katkının **en az 70₺** olması olasılığı kaçtır?
   A) 11/32  B) 21/32  C) 15/64  D) 7/64  E) 1/2    · [süren: ___]

3) Bir oyunda **4 turun** her birinde (eşit olasılıkla) ya **+3** ya **−1** puan alınıyor.
   4 tur sonunda toplam puanın **pozitif (> 0)** olması olasılığı kaçtır?
   A) 11/16  B) 5/16  C) 1/2  D) 3/16  E) 11/32    · [süren: ___]

4) Bir çubuk 5 parçadan oluşuyor; her parça bağımsızca (eşit olasılıkla) ya **2 cm** ya **6 cm**.
   Çubuğun toplam uzunluğunun **20 cm'den kısa (< 20)** olması olasılığı kaçtır?
   A) 1/2  B) 3/16  C) 13/16  D) 5/16  E) 11/16    · [süren: ___]

5) 6 arkadaşın her biri bahşiş kutusuna (eşit olasılıkla) ya **10₺** ya **20₺** atıyor.
   Toplamın **en fazla 90₺** olması olasılığı kaçtır?
   A) 21/32  B) 11/32  C) 1/2  D) 5/8  E) 13/16    · [süren: ___]

---
<details>
<summary>✅ Cevaplar (önce çöz!) — her birinde devreye giren refleks adımı</summary>

1) **A) 3/16.** k = kahve sayısı. Toplam = `10k + 4(5−k) = 6k + 20`. `6k+20 ≤ 28 ⇒ k ≤ 1`.
   k∈{0,1} ⇒ `C(5,0)+C(5,1) = 1+5 = 6`; `6/32 = 3/16`.
   (Tuzak: 13/16 = tümleyeni, yani P(>28) hesaplayıp bırakmak.)

2) **A) 11/32.** k = 15₺ atan sayı. Toplam = `15k + 5(6−k) = 10k + 30`. `10k+30 ≥ 70 ⇒ k ≥ 4`.
   k∈{4,5,6} ⇒ `C(6,4)+C(6,5)+C(6,6) = 15+6+1 = 22`; `22/64 = 11/32`.
   ("En az" → tümleyen refleksi: `1 − P(k≤3) = 1 − 42/64 = 22/64`. Tuzak: 21/32 = tümleyenin kendisi.)

3) **A) 11/16.** k = +3 alınan tur sayısı. Toplam = `3k − 1·(4−k) = 4k − 4`. `4k−4 > 0 ⇒ k ≥ 2`.
   k∈{2,3,4} ⇒ `C(4,2)+C(4,3)+C(4,4) = 6+4+1 = 11`; `11/16`.
   (Tuzak: 5/16 = tümleyen k≤1 = `1+4`; puanı doğrudan saymaya kalkma, k'ya indir.)

4) **A) 1/2.** k = 6 cm parça sayısı. Uzunluk = `6k + 2(5−k) = 4k + 10`. `4k+10 < 20 ⇒ k ≤ 2`.
   k∈{0,1,2} ⇒ `C(5,0)+C(5,1)+C(5,2) = 1+5+10 = 16`; `16/32 = 1/2`.
   (Para değil ama aynı refleks: eşiği **adet**e çevir. Tuzak: 13/16 = yanlışlıkla k≤3 alıp saymak.)

5) **A) 21/32.** k = 20₺ atan sayı. Toplam = `20k + 10(6−k) = 10k + 60`. `10k+60 ≤ 90 ⇒ k ≤ 3`.
   k∈{0,1,2,3} ⇒ `C(6,0..3) = 1+6+15+20 = 42`; `42/64 = 21/32`.
   (Tuzak: 11/32 = tümleyen k≥4. Not: Soru 2 ile aynı sayı düzeni — biri "en az", biri "en fazla";
   hangi tarafı saydığına dikkat.)

**Kaçırdığın adımı işaretle:** en sık iki hata → (a) eşiği k'ya çevirmeden tek tek durum saymaya
boğulmak, (b) "en az/en fazla"da tümleyeni ters alıp karşıt tarafı yazmak.
İki+ yanlışın varsa → aynı seviyeden Set 02; hepsi doğru + süre içindeyse → Seviye 3
(kombine: farklı olasılıklı seçenek p≠1/2, ya da iki eşik birden).
</details>
