import { useEffect, useRef, useState } from "react";
import type { DrillSet, WeakTopic } from "../data/types";
import { Rich } from "../lib/rich";
import { IconCheck, IconArrow } from "../components/icons";

function fmt(s: number): string {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}

interface DrillProps {
  set?: DrillSet;
  drills: Record<string, DrillSet>;
  weakTopics: WeakTopic[];
  pendingTopic?: string;
  isTauri: boolean;
  generating: boolean;
  onStart: (d: DrillSet) => void;
  onGenerate: (topic: string) => void;
  onDone: () => void;
}

export function Drill({
  set,
  drills,
  weakTopics,
  pendingTopic,
  isTauri,
  generating,
  onStart,
  onGenerate,
  onDone,
}: DrillProps) {
  const [qi, setQi] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [pulse, setPulse] = useState(false);
  const [phase, setPhase] = useState<"run" | "summary">("run");
  const [elapsed, setElapsed] = useState(0);
  const qStart = useRef(0);
  const [qTime, setQTime] = useState(0);

  useEffect(() => {
    if (phase !== "run") return;
    const id = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [phase]);

  useEffect(() => {
    qStart.current = elapsed;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qi]);

  if (!set) {
    const available = Object.values(drills);
    const pendingHasDrill = pendingTopic ? !!drills[pendingTopic] : true;
    return (
      <>
        <header className="screen-header">
          <div>
            <h1 className="screen-header__title">Drill</h1>
            <div className="screen-header__sub">bir quiz seç, zamanlı çöz</div>
          </div>
        </header>
        <div className="screen fade-in">
          {pendingTopic && !pendingHasDrill && (
            <div className={"gen-callout" + (generating ? " busy" : "")}>
              <div>
                <strong>“{pendingTopic}”</strong> için henüz drill yok.
                {generating && " Üretiliyor…"}
              </div>
              {isTauri ? (
                <button className="btn btn--primary" disabled={generating} onClick={() => onGenerate(pendingTopic)}>
                  {generating ? "Üretiliyor…" : "Drill üret"}
                </button>
              ) : (
                <span className="muted">masaüstü sürümde üretilebilir</span>
              )}
            </div>
          )}

          {available.length > 0 ? (
            <>
              <div className="panel-label">Hazır drill’ler</div>
              <div className="picker-grid">
                {available.map((d) => (
                  <button key={d.trick} className="card picker-card" onClick={() => onStart(d)}>
                    <h3>{d.title}</h3>
                    <div className="meta">
                      <span>Seviye {d.level}</span>
                      <span>{d.questions.length} soru</span>
                      <span>~{d.targetSeconds}sn</span>
                    </div>
                    <span className="go">
                      Başla <IconArrow size={14} />
                    </span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="empty">
              <div className="big">Henüz hazır drill yok</div>
              <p>Bir denemeyi analiz edince ya da bir konu için drill üretince burada belirir.</p>
            </div>
          )}

          {weakTopics.length > 0 && (
            <>
              <div className="panel-label" style={{ marginTop: 24 }}>Zayıf konular</div>
              <div className="queue-list">
                {weakTopics.map((t) => {
                  const ds = drills[t.topic];
                  return (
                    <div key={t.cardId} className="queue-item" style={{ cursor: "default" }}>
                      <span className="queue-item__id mono">{t.cardId}</span>
                      <span className="queue-item__title">{t.title}</span>
                      {ds ? (
                        <button className="btn btn--sm btn--ghost" style={{ marginLeft: "auto" }} onClick={() => onStart(ds)}>
                          Başla
                        </button>
                      ) : isTauri ? (
                        <button className="btn btn--sm btn--ghost" style={{ marginLeft: "auto" }} disabled={generating} onClick={() => onGenerate(t.topic)}>
                          Üret
                        </button>
                      ) : (
                        <span className="muted" style={{ marginLeft: "auto", fontSize: "var(--t-caption)" }}>—</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </>
    );
  }

  const q = set.questions[qi];
  const total = set.questions.length;
  const answered = qi + (submitted ? 1 : 0);
  const isCorrect = submitted && sel === q.correct;
  const overTarget = qTime > set.targetSeconds;

  function submit() {
    if (sel == null) return;
    const spent = elapsed - qStart.current;
    setQTime(spent);
    setSubmitted(true);
    if (sel === q.correct) {
      setCorrect((c) => c + 1);
      setPulse(true);
      setTimeout(() => setPulse(false), 520);
    }
  }

  function next() {
    if (qi + 1 >= total) {
      setPhase("summary");
    } else {
      setQi((v) => v + 1);
      setSel(null);
      setSubmitted(false);
    }
  }

  if (phase === "summary") {
    const avg = Math.round(elapsed / total);
    return (
      <>
        <div className="drill-topbar">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: "100%" }} />
          </div>
        </div>
        <div className="screen">
          <div className="summary fade-in">
            <div className="tick">
              <IconCheck size={30} />
            </div>
            <h2>Drill tamam · {set.title}</h2>
            <div className="stats">
              <div className="stat">
                <span className="n mono">{correct}/{total}</span>
                <span className="l">doğru</span>
              </div>
              <div className="stat">
                <span className="n mono">{fmt(avg)}</span>
                <span className="l">ort. süre</span>
              </div>
              <div className="stat">
                <span className="n mono">{fmt(elapsed)}</span>
                <span className="l">toplam</span>
              </div>
            </div>
            <div className="lines">
              <div>
                Fired: <strong>kare-al refleksi</strong> — çoğu soruda çalıştı.
              </div>
              <div>
                {correct < total
                  ? "Missed: işaret atlama → hata defterine +1, tekrar kartı eklendi."
                  : "Hepsi doğru — bir üst seviyeye (kombine) hazırsın."}
              </div>
              <div className="muted">▣ Isı haritasına eklendi</div>
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button className="btn btn--primary" onClick={onDone}>
                Panele dön
              </button>
              <button
                className="btn btn--ghost"
                onClick={() => {
                  setQi(0);
                  setSel(null);
                  setSubmitted(false);
                  setCorrect(0);
                  setElapsed(0);
                  setPhase("run");
                }}
              >
                Tekrar
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="drill-topbar">
        <div className="progress-track">
          <div
            className={"progress-fill" + (pulse ? " pulse" : "")}
            style={{ width: `${(answered / total) * 100}%`, background: isCorrect ? "var(--correct)" : undefined }}
          />
        </div>
        <div className="drill-status">
          <span>{set.title} drill · {qi + 1}/{total}</span>
          <span>
            <span className={"timer" + (overTarget ? " over" : "")}>⏱ {fmt(elapsed)}</span>
            {"  "}hedef {fmt(set.targetSeconds)}/soru
          </span>
        </div>
      </div>

      <div className="drill-body fade-in">
        <div className="drill-qno mono">Soru {q.no}</div>
        <div className="drill-prompt">
          <Rich text={q.prompt} />
        </div>

        <div className="options">
          {q.options.map((o) => {
            let cls = "option";
            if (submitted) {
              if (o.label === q.correct) cls += " correct";
              else if (o.label === sel) cls += " wrong";
            } else if (sel === o.label) {
              cls += " sel";
            }
            return (
              <button
                key={o.label}
                className={cls}
                disabled={submitted}
                onClick={() => setSel(o.label)}
              >
                <span className="lab">{o.label}</span>
                <span>{o.text}</span>
              </button>
            );
          })}
        </div>

        {!submitted ? (
          <div className="drill-actions">
            <button className="btn btn--primary" disabled={sel == null} onClick={submit}>
              Cevabı gönder ↵
            </button>
          </div>
        ) : (
          <>
            <div className={"feedback " + (isCorrect ? "ok" : "no")}>
              <div className="fb-head">
                {isCorrect ? "✓ Doğru" : `○ Doğru cevap: ${q.correct}`}
                {isCorrect && overTarget && " — ama hedefin üstünde, refleksi hızlandır"}
              </div>
              <div className="fb-note">
                {isCorrect ? "Devreye giren refleks: " : "Kaçırdığın refleks: "}
                {q.reflexNote}
              </div>
            </div>
            <div className="drill-actions">
              <button className="btn btn--primary" onClick={next}>
                {qi + 1 >= total ? "Bitir" : "Devam ↵"}
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
