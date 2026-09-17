# ALES Refleks Motoru — Masaüstü Uygulaması · HANDOFF

> Sonraki oturum: bu dosyayı oku, "devam et" yeter. Durum ve kalan işler aşağıda.

## Ne durumdayız (TAMAMLANAN)
- **Tauri v2 masaüstü uygulaması** kuruldu ve çalıştı: `C:\Users\Bedirhan\Desktop\ALES\ales-app`
- Stack: React + Vite + TypeScript (frontend), Rust (motor). Görsel yön: **sıcak kağıt/editoryal** (Fraunces + Hanken Grotesk + IBM Plex Mono, krem #FBF6EE, espresso #2F2A25, terracotta #B3572E).
- Toolchain kuruldu: **Rust 1.97**, **MSVC C++ Build Tools**, **WebView2** (hepsi hazır). cargo: `%USERPROFILE%\.cargo\bin`.
- **4 ekran çalışıyor** (gerçek verilerle): Panel, Fotoğraf (yükle+analiz), Refleks (SRS kart), Drill (quiz).
- **Rust motoru** senin gerçek markdown'larını okuyor:
  - `src-tauri/src/parse.rs` — refleks-karnesi.md / hata-defteri.md / drill setlerini parse eder
  - `src-tauri/src/workspace.rs` — Panel/Refleks/Drill verisini üretir
  - `src-tauri/src/engine.rs` — **yerel Claude CLI**'yi çalıştırır (`claude -p`, cwd=ALES kökü, `acceptEdits`, konsol flaşlamaz, API/key YOK)
  - `src-tauri/src/lib.rs` — komutlar: load_workspace, analyze_exam, generate_drill, import_images, set_root
  - Kök tespiti: `detect_root()` → `C:\Users\Bedirhan\Desktop\ALES`
- Frontend: `src/lib/backend.ts` + `src/lib/engine.ts` → Tauri'de gerçek komutlara gider, tarayıcıda `src/data/seed.ts`'e düşer.
- **Bu oturumda düzeltilen geri bildirimler:**
  - Kart ön yüzü: büyük **konu başlığı** + **"Ne tip soru?"** (tanıma sinyali) + **"Örnek soru"** (drill'in ilk sorusu, yoksa kart örneği). Arka yüz: konu + 🧠 satırı + kısayol/tuzak.
  - Kart görünümü: sabit yükseklik yerine ortalanır/kaydırılır (boş/taşan hali gitti).
  - Drill "quize geçemiyorum": Drill ekranına **quiz seçici** eklendi ("HAZIR DRILLER" + zayıf konularda Başla/Üret).

## NASIL ÇALIŞTIRILIR (dev)
```
# port 1420 doluysa önce boşalt (Get-NetTCPConnection -LocalPort 1420 ... Stop-Process)
$env:Path = "$env:USERPROFILE\.cargo\bin;$env:Path"
cd C:\Users\Bedirhan\Desktop\ALES\ales-app
npx tauri dev      # pencere açılır, kod değişince HMR ile yenilenir
```
Sadece tasarım önizlemesi (Rust'sız, seed veri): `npm run dev` → tarayıcıda http://localhost:1420

## KALAN İŞLER (öncelik sırası)
1. **Kurulabilir .msi/.exe üret** — kullanıcı bunu istedi. `npx tauri build` → çıktı: `src-tauri/target/release/bundle/{nsis,msi}/`. (Bu oturumda başlatıldı ama "örnek soru" eklemesi için durduruldu; yeni kodla baştan çalıştır.)
2. **⚠️ ÖNEMLİ — Fontları paket içine göm.** Şu an fontlar `index.html`'de **Google Fonts CDN**'den geliyor → **bundled app internetsiz açılınca fontlar yüklenmez** (serif/sistem fontuna düşer). Shipping'den önce Fraunces/Hanken/IBM Plex Mono `.woff2`'lerini `src/assets/fonts/`'a indirip `@font-face` ile self-host et.
3. **Kart fixlerini görsel doğrula** — kullanıcı son halini tam onaylamadı (ön yüz net mi, örnek soru iyi mi).
4. **SRS + drill sonucu kalıcılığı** — `.ales/state.json`'a yaz (şu an ilerleme kaydedilmiyor). Rust'ta `save_srs` / `save_drill_result` komutları + frontend bağlantısı.
5. **analiz.md → sonuç kartı** — "Analiz et" sonrası analiz.md'yi parse edip Fotoğraf ekranında gerçek sonuç kartını göster (şu an genel "tamam" mesajı).
6. **Cila:** özel başlık çubuğu (decorations:false + drag region), model-kademe seçici, koalisyon/BYO-API ayar ekranı (repo paylaşımı için, varsayılan kapalı).

## BİLİNEN NOTLAR / TUZAKLAR
- Windows'ta `claude` = `.ps1`/`.cmd` shim → engine.rs `cmd /C claude ...` ile çağırıyor, `CREATE_NO_WINDOW` ile konsol flaşlamıyor.
- `tauri dev` penceresi kapatılınca süreç biter (exit 0, normal). Yeniden açmak için `npx tauri dev`.
- Ekran görüntüsü almak zor: VS Code foreground'u kapıyor; `SwitchToThisWindow` işe yarıyor ama sonra geri kaçabiliyor.
- Temizlik: `ales-app/_shot.png` (screenshot artığı) silinebilir.
- Orijinal plan: `C:\Users\Bedirhan\.claude\plans\projeyi-incele-bir-web-bright-sedgewick.md`
