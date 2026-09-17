import { useState } from "react";
import type { Workspace, WeakTopic } from "../data/types";
import { zoneColor } from "../data/types";
import { StatRing } from "../components/StatRing";
import { StreakHeatmap } from "../components/StreakHeatmap";
import { IconArrow, IconChevron } from "../components/icons";

export function Dashboard({
  ws,
  onTopic,
  onUpload,
}: {
  ws: Workspace;
  onTopic: (t: WeakTopic) => void;
  onUpload: () => void;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const maxBar = Math.max(...ws.weeklyBars);
  const days = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

  return (
    <>
      <header className="screen-header">
        <div>
          <h1 className="screen-header__title">Panel</h1>
          <div className="screen-header__sub">
            ALES sayısal · sınava &lt; 1 ay · bugünkü refleks durumun
          </div>
        </div>
        <div className="screen-header__actions">
          <span className="kbd">⌘K</span>
          <button className="btn btn--primary" onClick={onUpload}>
            Deneme yükle
          </button>
        </div>
      </header>

      <div className="screen fade-in">
        <div className="dash-grid">
          {/* Skor halkası + katkı satırları */}
          <div className="card score-card">
            <div className="panel-label">Sınav Hazırlık Skoru</div>
            <StatRing value={ws.score} verdict={ws.scoreVerdict} delta={ws.scoreDelta} />
            <div className="contribs">
              {ws.contributors.map((c, idx) => {
                const isOpen = open === idx;
                const maxSpark = Math.max(...c.spark);
                return (
                  <div key={c.name} className={"contrib" + (isOpen ? " open" : "")}>
                    <button
                      className="contrib__head"
                      onClick={() => setOpen(isOpen ? null : idx)}
                    >
                      <span className="zone-dot" style={{ background: zoneColor(c.zone) }} />
                      <span className="contrib__name">{c.name}</span>
                      <span className="contrib__val">{c.value}</span>
                      <span className="contrib__verdict">{c.verdict}</span>
                      <IconChevron size={16} className="contrib__chevron" />
                    </button>
                    <div className="contrib__body">
                      <div className="spark">
                        {c.spark.map((s, si) => (
                          <span key={si} style={{ height: `${(s / maxSpark) * 100}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bugün çalış / zayıf konular */}
          <div className="card queue-card">
            <div className="queue-head">
              <div className="panel-label">Bugün çalış · zayıf konular</div>
              <span className="muted" style={{ fontSize: "var(--t-caption)" }}>
                öncelik sırasıyla
              </span>
            </div>
            <div className="queue-list">
              {ws.weakTopics.map((t) => (
                <button key={t.cardId} className="queue-item" onClick={() => onTopic(t)}>
                  <span className="queue-item__id mono">{t.cardId}</span>
                  <span className="queue-item__title">{t.title}</span>
                  <span className="zone-badge">
                    <span className="zone-dot" style={{ background: zoneColor(t.zone) }} />
                    {t.verdict}
                  </span>
                  <span className="queue-item__go">
                    Drill <IconArrow size={14} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="dash-bottom">
          {/* Haftalık — kendi geçmişin */}
          <div className="card bars-card">
            <div className="panel-label">Haftalık · kendi geçmişin</div>
            <div className="bars">
              {ws.weeklyBars.map((b, i) => (
                <div key={i} className={"bar" + (i === ws.weeklyBars.length - 1 ? "" : " dim")}>
                  <i style={{ height: `${(b / maxBar) * 100}%` }} />
                  <span>{days[i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Isı haritası */}
          <div className="card heat-card">
            <div className="panel-label">Seri ısı haritası · son 12 hafta</div>
            <StreakHeatmap data={ws.heatmap} />
          </div>
        </div>
      </div>
    </>
  );
}
