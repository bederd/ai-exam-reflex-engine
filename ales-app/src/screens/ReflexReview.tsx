import { useEffect, useMemo, useState } from "react";
import type { ReflexCard, DrillSet } from "../data/types";
import { zoneColor } from "../data/types";
import { Rich } from "../lib/rich";

const RATES = [
  { k: "1", lab: "Tekrar", iv: "<1g" },
  { k: "2", lab: "Zor", iv: "2g" },
  { k: "3", lab: "İyi", iv: "6g" },
  { k: "4", lab: "Kolay", iv: "12g" },
];

const order = { RED: 0, YELLOW: 1, GREEN: 2 } as const;

const STATUS_LABEL: Record<string, string> = {
  RED: "öncelikli · zayıf nokta",
  YELLOW: "garanti-hız",
  GREEN: "ek kart",
};

export function ReflexReview({
  cards,
  drills,
  focusTopic,
}: {
  cards: ReflexCard[];
  drills: Record<string, DrillSet>;
  focusTopic?: string;
}) {
  const deck = useMemo(() => {
    const list = [...cards].sort((a, b) => order[a.status] - order[b.status] || a.dueDays - b.dueDays);
    if (focusTopic) {
      const hit = list.filter((c) => c.topic === focusTopic);
      return hit.length ? [...hit, ...list.filter((c) => c.topic !== focusTopic)] : list;
    }
    return list;
  }, [cards, focusTopic]);

  const [idx, setIdx] = useState(0);
  const [back, setBack] = useState(false);
  const total = deck.length;
  const card = deck[idx];
  const done = idx >= total;

  const drill = card ? drills[card.topic] : undefined;
  const exampleQ = drill?.questions?.[0]?.prompt ?? card?.example;
  const exampleLabel = drill?.questions?.[0]?.prompt ? "Örnek soru" : "Örnek";

  function rate() {
    setBack(false);
    setIdx((v) => v + 1);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const typing =
        document.activeElement &&
        ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName);
      if (typing || done) return;
      if (e.key === " ") {
        e.preventDefault();
        setBack((b) => !b);
      } else if (back && ["1", "2", "3", "4"].includes(e.key)) {
        rate();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [back, done]);

  return (
    <>
      <header className="screen-header">
        <div>
          <h1 className="screen-header__title">Refleks Kartları</h1>
          <div className="screen-header__sub">
            {done ? "bugünlük bitti" : `sırada ${total - idx} · çevir ve kendini değerlendir`}
          </div>
        </div>
        <div className="screen-header__actions">
          <span className="kbd">Space çevir</span>
          <span className="kbd">1–4 değerlendir</span>
        </div>
      </header>

      <div className="screen">
        {done ? (
          <div className="empty">
            <div className="big">Bugünlük refleksler taze 🍵</div>
            <p>Zayıf bir konudan ekstra drill çalışabilirsin.</p>
            <button className="btn btn--ghost" style={{ marginTop: 16 }} onClick={() => { setIdx(0); setBack(false); }}>
              Baştan çalış
            </button>
          </div>
        ) : (
          <div className="srs-stage">
            <div className="card-meta">
              <span>{card.id}</span>
              <span>·</span>
              <span>~{Math.round(card.targetSeconds / 60 * 10) / 10} dk</span>
              <span>·</span>
              <span className="zone-dot" style={{ background: zoneColor(card.zone) }} />
            </div>

            <div className="card-stack">
              {idx + 1 < total && <div className="peek" />}
              {idx + 2 < total && <div className="peek p2" />}
              <div
                className={"flip" + (back ? " is-back" : "")}
                onClick={() => setBack((b) => !b)}
              >
                {/* ÖN — hangi konu, ne tip soru */}
                <div className="face face--front">
                  <div className="face__topic">{card.id} · {STATUS_LABEL[card.status] ?? ""}</div>
                  <div className="front-mid">
                    <h2 className="front-title">{card.title}</h2>
                    <div className="front-cue">
                      <span className="cue-k">Ne tip soru?</span>
                      <p className="cue-v">
                        {card.recognition ? (
                          <Rich text={card.recognition} />
                        ) : (
                          <>“{card.title}” tipinde bir işlem/soru gördüğünde.</>
                        )}
                      </p>
                    </div>
                    {exampleQ && (
                      <div className="front-ex">
                        <span className="cue-k">{exampleLabel}</span>
                        <p className="ex-q">
                          <Rich text={exampleQ} />
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="hint">Çevir → nasıl çözeceğini hatırla · space</div>
                </div>
                {/* ARKA — kafanı nasıl çalıştır */}
                <div className="face face--back">
                  <div className="face__topic">{card.id} · nasıl düşün</div>
                  <div className="back-title">{card.title}</div>
                  <div className="hero-line">
                    <span className="brain">🧠 </span>
                    <Rich text={card.hero} />
                  </div>
                  <div className="kv">
                    {card.shortcut && (
                      <div className="row">
                        <span className="k">Kısayol</span>
                        <span className="v"><Rich text={card.shortcut} /></span>
                      </div>
                    )}
                    {card.trap && (
                      <div className="row trap">
                        <span className="k">Tuzak</span>
                        <span className="v"><Rich text={card.trap} /></span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="rate-bar" style={{ opacity: back ? 1 : 0.4, pointerEvents: back ? "auto" : "none", transition: "opacity var(--d-standard)" }}>
              {RATES.map((r) => (
                <button key={r.k} className="rate-btn" data-k={r.k} onClick={rate}>
                  <span className="lab">{r.lab}</span>
                  <span className="iv">{r.k} · {r.iv}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
