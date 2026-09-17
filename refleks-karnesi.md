# 🎯 Refleks Karnesi — Kişisel Trick Kütüphanesi

Her kart: **soruyu görünce kafanı nasıl çalıştıracağın** + genellenebilir kısayol + tanıma
sinyali. Bu dosya her denemeyle büyür. En üstte **öncelikli zayıf noktalar** (sınava <1 ay).

> Kullanım: bir kartı pekiştirmek için bana **"<başlık> drill"** de.

---

## 🔴 ÖNCELİKLİ (zayıf noktalar)

### R1 — Mutlak değer eşitliği · Hedef: ~1.5 dk
🧠 **Kafanı nasıl çalıştır:** `|X| = |Y|` gördüğün an işaret/durum tahminine girme —
**iki tarafın karesini al.** Kare, tüm ± dallanmasını tek adımda kapatır. Zihnin
"acaba içi + mi − mi" diye dallanmaya başladıysa yanlış yoldasın.
- Kısayol: `|X|=|Y| ⇒ X²=Y² ⇒ X²−Y²=0 ⇒ (X−Y)(X+Y)=0`. İki temiz kök, sıfır kafa karışıklığı.
- Alternatif (hızlıysa): `|X|=|Y| ⇒ X=Y veya X=−Y` — ama üçten fazla mutlak değer varsa kare al.
- Tanıma sinyali: içinde `|...|` olan **eşitlik**; özellikle `|a|=|b|=|a−c|` gibi zincir.
- Tuzak: `|a−c|`'nin içindeki işareti gözle atamak → `c=−2a` gibi ters sonuç. (Senin S9 kaybın.)
- Örnek: `|a|=|a−c| ⇒ a²=(a−c)² ⇒ c(c−2a)=0 ⇒ c=2a` (c≠0).

### R2 — Olasılıkta "parayı/koşulu sayıya çevir" · Hedef: ~2 dk
🧠 **Kafanı nasıl çalıştır:** Olasılık sorusunda para/uzunluk/ağırlık gibi bir eşik varsa,
onu doğrudan saymaya çalışma — **"bu koşul kaç tane X olmasına denk geliyor?"** diye
eşiği bir **sayıya (adet)** indir. Sonra o adet üzerinden binom katsayısı yaz.
- Kısayol: her biri iki durumdan biri (p=1/2) → n denemede `C(n,k)/2ⁿ`. Toplam olay 2ⁿ.
- Tümleyen refleksi: "en az / yeterli / aşan" ifadesi görürsen `P = 1 − P(karşıtı)` genelde kısa.
- Tanıma sinyali: "rastgele", "her biri ... alıyor", bir bütçe/eşik, "olasılığı kaçtır".
- Örnek (S22): 5 kişi çay(5)/kahve(15), eşik 60₺. Toplam=10k+25 ≤60 ⇒ k≤3.
  `P = [C(5,0..3)]/32 = 26/32 = 13/16`.
- Tuzak: tek tek durum yazıp saymaya çalışıp boğulmak; eşiği sayıya çevirmemek.

### R3 — Permütasyon: "önce sabitle, sonra sırala" · Hedef: ~2 dk
🧠 **Kafanı nasıl çalıştır:** "Kaç farklı dizilim/kelime" sorusu seni yorduğunda panikleme —
ilk iş **"kaç konum zaten kilitli?"** Sabit/zorunlu harfleri yerine koy, sadece **boş
kutuları** say. Korkutucu "tüm ihtimaller" böyle küçük bir `n!` sayısına iner.
- Kısayol: kalan slotlar tekrarlı harf içeriyorsa `n! / (tekrarların faktöriyelleri)`.
- Tanıma sinyali: "kaç farklı ... yazılabilir/dizilebilir", bazı konumlar verili, tekrar eden harf.
- Tuzak: tüm harfleri baştan permüte edip sonra kısıt uygulamak (uzun ve hataya açık);
  tekrar eden harfleri bölmeyi unutmak.
- Refleks sırası: (1) sabitleri koy → (2) boş slot sayısı n → (3) tekrarları böl → (4) çarp.

### R4 — Denklem sistemi: "hedefe göre indirge / doğrudan topla" · Hedef: ~1 dk
🧠 **Kafanı nasıl çalıştır:** Soru "x+y+z=?" gibi bir **toplam** istiyorsa, her değişkeni
tek tek bulmaya kalkma. İki refleks: (a) denklemleri **doğrudan toplayınca** o kombinasyon
çıkıyor mu bak; (b) çıkmıyorsa **en kolay yalnız bırakılan değişkeni** seç, hepsini ona bağla,
tek denkleme in.
- Örnek (S7): `x−z=6, 2x+y=14, y+3z=5`. z en kolay: `x=z+6`, `y=5−3z` → `2x+y=14`'e koy →
  `z=3, x=9, y=−4` → toplam **8**. Tek zincir.
- Tanıma sinyali: 3 denklem 3 bilinmeyen ama biri/ikisi zaten bir değişkeni yalnız bırakmış.
- Tuzak: dağınık yok etme; hedef toplamken tek tek çözüp zaman yakmak.

---

## 🟡 GARANTİ-HIZ (S1–S4 tipi — refleks ezber, 30–60 sn)
Bunlar kesin ve hızlı yapılmalı; burada kaybedilen saniye doğrudan puan.

- **G1 · Üslü ifade** — 🧠 Her tabanı **asal tabana** (2 ve 3) indir, sonra üsleri topla/çıkar.
  `2ⁿ, 4=2², 8=2³, 9=3², 6=2·3, 27=3³`. (S2: `2⁷·4³·9⁴/6⁸ = 2⁵ = 32`.)
- **G2 · Köklü ifade** — 🧠 Kök içini **çarpanına ayır**, tam kareyi dışarı at, ortak `√` yakala.
  `√176=4√11, √99=3√11, √44=2√11`. (S3: hepsi `√11` cinsinden → sadeleşir → 3.)
- **G3 · Faktöriyel** — 🧠 En küçük faktöriyeli **ortak çarpan** olarak dışarı al, gerisi sayı.
  `7!=42·5!`, `6!=6·5!`. (S4: pay/payda `5!` cinsinden → `175/5 = 35`.)
- **G4 · Basamaklı (iç içe) kesir** — 🧠 **En içten dışa** sadeleştir, her katı tek kesir yap.
  `2+3/4=11/4`. (S1: `(1/(2+3/4)) / (5/(6+7/8)) = (4/11)/(8/11) = 1/2`.)

---

## 🟢 EK KARTLAR (denemeyle büyüyecek)

### R5 — "k'ya eşitle" oranlı sıralama · Hedef: ~1.5 dk
🧠 **Kafanı nasıl çalıştır:** `(a+b)/2=(a+c)/4=(b+c)/3` gibi zincir gördüğünde hepsini
**ortak bir k'ya eşitle**, her değişkeni k cinsinden yaz, sonra işaret bilgisini uygula.
- Örnek (S6): `a=1.5k, b=0.5k, c=2.5k`. Negatif (k<0) ⇒ katsayı büyüdükçe **daha küçük** ⇒
  `c<a<b`. Sayı vererek doğrula: `a=−3,b=−1,c=−5`.
- Tuzak: negatifte sıralamayı ters çevirmemek (büyük katsayı = daha küçük değer).

### R6 — Tek/çift (parite) · Hedef: ~1 dk
🧠 **Kafanı nasıl çalıştır:** Sayısal değeri değil **sadece pariteyi** takip et. `2·(herhangi)`
her zaman çift → at gitsin; `3a≡a`, `5b≡b` (katsayı tek ise pariteyi değiştirmez).
- Örnek (S8): `3a+5b+2c²` tek ⇒ `a+b` tek; `a+c` tek ⇒ çıkar ⇒ `b+c` **çift**.
- Kısayol: gerekirse küçük tek/çift tablosu kur; genelde `2·X` atınca iş biter.

### R7 — Kriptaritmetik (harfli toplama) · Hedef: ~1.5 dk
🧠 **Kafanı nasıl çalıştır:** **Sağdan (birler) başla**, her sütunda elde (carry) 0/1 diye
ilerle. En soldaki taşma sana en büyük basamağı bedava verir.
- Örnek (S5): sütun sütun ⇒ `A+B=16, C=5, D=7`. (S15): `768+29=797`.
- Tuzak: elde taşımayı unutmak; soldan başlamak.

### R8 — Yaş problemi · Hedef: ~1.5 dk
🧠 **Kafanı nasıl çalıştır:** Kişileri sütun, yılları satır yapıp **tablo** kur. Aradaki
**yaş farkı sabittir**; çoğu soru bu sabiti sorar, tek tek yaş bulmana gerek kalmaz.
- Örnek (S17): dede(2002) − (Kaan+baba)(2002) = 18 (fark sabiti sayesinde x'ler gider).

### R9 — Bölünebilme + rakam · Hedef: ~1 dk
🧠 **Kafanı nasıl çalıştır:** Rakam yapısını cebire çevir: `BB = 11·B`, `AB = 10A+B`.
Bölünebilme kuralını bu forma uygula.
- Örnek (S14): `BB=11B`, 4'e bölünür ⇒ `B∈{4,8}`; `AB` 3'e bölünür ⇒ `A+B≡0(3)` ⇒
  A değerleri toplamı 27.

---
*Sonraki denemelerde yeni kartlar buraya eklenecek. Sık tekrar eden hatalar `hata-defteri.md`'de.*
