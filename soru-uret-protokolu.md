# 🏭 Soru Üretim Protokolü — Drill Motoru

Amaç: bir trick'i okuyup geçmek değil, **o trick üzerinden soru çözerek düşünme yönünü
kas hafızasına almak.** Sen "<trick adı> çalıştır" dediğinde bu protokolü işletirim.

---

## Döngü
1. **Trick seç** — `refleks-karnesi.md`'den bir kart (senin söylediğin ya da en zayıf olan).
2. **Hatırlat** — o kartın "🧠 Kafanı nasıl çalıştır" satırını 1–2 cümleyle tekrar ederim.
3. **Üret** — o trick'i **zorunlu kılan** 3–5 yeni soru, ALES tarzı 5 şıklı. Cevaplar
   dosyanın en altında, gizli (spoiler) bölümde.
4. **Çöz** — sen çözersin, her sorunun yanına **süreni** yazarsın (hedef süre kartta).
5. **Kontrol + geri bildirim** — doğrularım; her yanlışı **trick'in hangi adımını
   atladığına** bağlarım. Cevabı düz vermem; "şu düşünme yönünü kaçırdın" derim.
6. **Zorluğu ayarla:**
   - Hepsi doğru + süre içinde → bir üst seviye / kombine (iki trick bir arada) soru.
   - 1–2 yanlış → aynı seviyeden 3 soru daha, kaçırılan adımı vurgulayarak.
   - Çok takıldın → trick'i sadeleştirilmiş mini-adımlara böler, tek adımlık sorular veririm.

---

## Üretim ilkeleri (kritik)
- **Ezber-cevap değil, refleks:** her soru tek bir hedef düşünme yönünü test eder;
  sayılar değişir ama doğru refleks hep aynı kapıyı açar.
- **Temiz sonuç:** sayılar rastgele ama cevap "yuvarlak" çıkacak şekilde seçilir
  (sınav gerçekçiliği + hızlı özkontrol).
- **Gerçekçi çeldiriciler:** şıklar, o tipte yapılan klasik hatayı (bkz. `hata-defteri.md`)
  bilerek içerir — yanlış refleks seni bir çeldiriciye götürsün ki fark et.
- **Zaman baskısı gerçek:** hedef süre kartın süresidir; süreni yazmazsan drill eksik sayılır.
- **Zayıfa daha çok:** `hata-defteri.md`'de sık tekrar eden trick daha çok soru alır.

---

## Set dosyası formatı (`alistirmalar\<trick>\set-XX.md`)
```
# <trick> — Set XX · Seviye: <1-5> · Hedef süre/soru: <sn>
🧠 Hatırlatma: <düşünme refleksi tek cümle>

1) <soru> ...  A) .. B) .. C) .. D) .. E) ..     [süren: ___]
2) ...
...
---
<details><summary>Cevaplar (önce çöz!)</summary>
1-C, 2-A, ...  + her birinde hangi refleks adımı devrede
</details>
```

## Sonuç dosyası formatı (`alistirmalar\<trick>\sonuc.md`)
```
## Set XX — <tarih>
- Doğru/Yanlış: x/5 · Ortalama süre: __ sn (hedef __)
- Kaçırılan adım(lar): ...
- Karar: [bir üst seviye] / [aynı seviye tekrar] / [mini-adıma böl]
- hata-defteri.md güncellendi mi: evet/hayır
```
