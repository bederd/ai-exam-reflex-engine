import { useEffect, useRef, useState } from "react";
import { isTauri } from "../lib/backend";
import { pickImages, importImages, analyzeExam } from "../lib/engine";

type PageState = "up" | "ready" | "err";
interface Page {
  id: number;
  state: PageState;
  path?: string;
}
type Phase = "idle" | "analyzing" | "done" | "error";

const STAGES = [
  "El yazını okuyorum…",
  "Adımlarını kontrol ediyorum…",
  "Cevaplarla karşılaştırıyorum…",
];

const DEMO_RESULT = [
  { q: "S1", ok: true, note: "Basamaklı kesir — temiz, hedefin altında" },
  { q: "S2", ok: true, note: "Üslü — asal tabana indirgeme oturmuş" },
  { q: "S7", ok: true, note: "Denklem sistemi — indirgeme refleksi çalıştı" },
  { q: "S9", ok: false, note: "Mutlak değer — yine işareti gözle attın (kare al!)" },
  { q: "S22", ok: true, note: "Olasılık — eşiği adete çevirdin" },
];

let uid = 0;

export function Upload({ onAnalyzed }: { onAnalyzed: () => void }) {
  const [armed, setArmed] = useState(false);
  const [pages, setPages] = useState<Page[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [stage, setStage] = useState(0);
  const [examName, setExamName] = useState("yeni-deneme");
  const [errMsg, setErrMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function addDemoPages(count: number) {
    const start = uid;
    const next: Page[] = [];
    for (let i = 0; i < count; i++) next.push({ id: uid++, state: "up" });
    setPages((p) => [...p, ...next]);
    next.forEach((pg, i) => {
      const t = window.setTimeout(() => {
        setPages((p) =>
          p.map((x) =>
            x.id === pg.id
              ? { ...x, state: pg.id - start === 3 && count >= 4 ? "err" : "ready" }
              : x
          )
        );
      }, 500 + i * 350);
      timers.current.push(t);
    });
  }

  async function chooseFiles() {
    if (isTauri) {
      const paths = await pickImages();
      if (!paths.length) return;
      setPages((p) => [...p, ...paths.map((path) => ({ id: uid++, state: "ready" as PageState, path }))]);
    } else {
      fileRef.current?.click();
    }
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setArmed(false);
    if (isTauri) return; // Tauri'de dosya seçici kullan
    addDemoPages(e.dataTransfer.files?.length || 5);
  }

  function retry(id: number) {
    setPages((p) => p.map((x) => (x.id === id ? { ...x, state: "up" } : x)));
    const t = window.setTimeout(
      () => setPages((p) => p.map((x) => (x.id === id ? { ...x, state: "ready" } : x))),
      700
    );
    timers.current.push(t);
  }

  const readyPages = pages.filter((p) => p.state === "ready");

  function cycleStages() {
    setStage(0);
    let i = 0;
    const id = window.setInterval(() => {
      i = Math.min(STAGES.length - 1, i + 1);
      setStage(i);
    }, 2200);
    timers.current.push(id);
    return id;
  }

  async function analyze() {
    setPhase("analyzing");
    const cyc = cycleStages();

    if (isTauri) {
      try {
        const sources = readyPages.map((p) => p.path!).filter(Boolean);
        const slug = await importImages(sources, examName);
        await analyzeExam(slug);
        clearInterval(cyc);
        setPhase("done");
        onAnalyzed();
      } catch (e: any) {
        clearInterval(cyc);
        setErrMsg(typeof e === "string" ? e : e?.message || "analiz başarısız");
        setPhase("error");
      }
    } else {
      // tarayıcı simülasyonu
      const done = window.setTimeout(() => {
        clearInterval(cyc);
        setPhase("done");
      }, 1400 * STAGES.length + 600);
      timers.current.push(done);
    }
  }

  function reset() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPages([]);
    setPhase("idle");
    setStage(0);
    setErrMsg("");
  }

  return (
    <>
      <header className="screen-header">
        <div>
          <h1 className="screen-header__title">Deneme Yükle</h1>
          <div className="screen-header__sub">
            {phase === "done"
              ? "analiz hazır · kartların güncellendi"
              : "çözdüğün denemenin sayfalarını ekle, motor seni tanısın"}
          </div>
        </div>
        <div className="screen-header__actions">
          {phase === "idle" && (
            <button className="btn btn--primary" disabled={readyPages.length === 0} onClick={analyze}>
              Analiz et {readyPages.length > 0 && `(${readyPages.length})`}
            </button>
          )}
          {(phase === "done" || phase === "error") && (
            <button className="btn btn--ghost" onClick={reset}>
              Yeni deneme
            </button>
          )}
        </div>
      </header>

      <div className="screen fade-in">
        {phase === "idle" && (
          <>
            {isTauri && (
              <div className="row-between" style={{ marginBottom: 16, gap: 12 }}>
                <label className="muted" style={{ fontSize: "var(--t-label)" }}>Deneme adı</label>
                <input
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  style={{
                    flex: 1,
                    padding: "8px 12px",
                    border: "var(--border-card)",
                    borderRadius: "var(--r-input)",
                    background: "var(--paper-sunk)",
                    fontFamily: "var(--font-mono)",
                    color: "var(--ink)",
                  }}
                />
              </div>
            )}
            <div
              className={"dropzone" + (armed ? " armed" : "")}
              onDragOver={(e) => {
                e.preventDefault();
                setArmed(true);
              }}
              onDragLeave={() => setArmed(false)}
              onDrop={onDrop}
              onClick={chooseFiles}
            >
              <div className="dropzone__big">
                {armed ? "Bırak, ekleyeyim" : "Sayfaları buraya sürükle"}
              </div>
              <div className="dropzone__sub">el yazılı çözümlerini fotoğrafla · JPG / PNG</div>
              <button
                className="btn btn--ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  chooseFiles();
                }}
              >
                veya dosya seç
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={(e) => addDemoPages(e.target.files?.length || 5)}
              />
            </div>

            {pages.length > 0 && (
              <>
                <div className="row-between" style={{ marginTop: 24 }}>
                  <div className="panel-label">{pages.length} sayfa</div>
                </div>
                <div className="pages">
                  {pages.map((p, i) => (
                    <div className="page-tile" key={p.id}>
                      <span className="page-tile__badge mono">{i + 1}</span>
                      <div className="page-tile__img">sayfa {i + 1}</div>
                      <div className="page-tile__chip">
                        {p.state === "up" && (
                          <>
                            <Spinner /> <span className="chip-up">Yükleniyor</span>
                          </>
                        )}
                        {p.state === "ready" && <span className="chip-ready">✓ Hazır</span>}
                        {p.state === "err" && (
                          <>
                            <span className="chip-err">⚠ Bulanık</span>
                            <button
                              className="btn btn--sm btn--ghost"
                              style={{ marginLeft: "auto", padding: "2px 8px" }}
                              onClick={() => retry(p.id)}
                            >
                              Tekrar
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {pages.length === 0 && (
              <p className="muted" style={{ textAlign: "center", marginTop: 32 }}>
                {isTauri
                  ? "‘dosya seç’ ile denemenin fotoğraflarını ekle."
                  : "İpucu: 5 sayfalık deneme fotoğrafını sürükleyip bırak (önizleme)."}
              </p>
            )}
          </>
        )}

        {phase === "analyzing" && (
          <div className="analyze-grid">
            <div className="scan-photo">
              <div className="scan-line" />
            </div>
            <div>
              <div className="skeleton-card">
                <div className="sk title" />
                <div className="sk hero" />
                <div className="sk line" />
                <div className="sk line" />
                <div className="sk line short" />
                <div className="sk line" />
                <div className="sk line short" />
              </div>
              <div className="stage-copy">{STAGES[stage]}</div>
            </div>
          </div>
        )}

        {phase === "done" && (
          <div className="analyze-grid">
            <div className="scan-photo" />
            <div className="result-card fade-in">
              <div className="result-head">
                <span className="result-score mono">✓</span>
                <span className="muted">
                  {isTauri ? "analiz tamam · dosyalar güncellendi" : "4/5 doğru · el yazın okundu"}
                </span>
              </div>
              {isTauri ? (
                <>
                  <div className="q-line">
                    <span className="qn mono">md</span>
                    <span>analiz.md üretildi, refleks-karnesi.md ve hata-defteri.md güncellendi.</span>
                  </div>
                  <div className="q-line">
                    <span className="qn mono">→</span>
                    <span>Panel ve Refleks ekranlarında yeni verini gör.</span>
                  </div>
                </>
              ) : (
                DEMO_RESULT.map((r) => (
                  <div key={r.q} className={"q-line" + (r.ok ? "" : " miss")}>
                    <span className="qn mono">{r.q}</span>
                    <span>
                      {r.ok ? "✓ " : "○ "}
                      {r.note}
                    </span>
                  </div>
                ))
              )}
              <div className="new-cards">refleks kütüphanen büyüdü</div>
            </div>
          </div>
        )}

        {phase === "error" && (
          <div className="empty">
            <div className="big">Analiz yapılamadı</div>
            <p className="muted" style={{ maxWidth: 480, margin: "8px auto" }}>{errMsg}</p>
            <p className="muted" style={{ fontSize: "var(--t-caption)" }}>
              Claude Code kurulu ve girişli mi? Terminalde <code>claude --version</code> ile kontrol et.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

function Spinner() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" style={{ animation: "spin 0.9s linear infinite" }}>
      <circle cx="12" cy="12" r="9" fill="none" stroke="var(--structural)" strokeWidth="3" />
      <path d="M12 3a9 9 0 019 9" fill="none" stroke="var(--warning)" strokeWidth="3" strokeLinecap="round" />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </svg>
  );
}
