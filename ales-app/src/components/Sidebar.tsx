import type { Screen, WeakTopic } from "../data/types";
import { zoneColor } from "../data/types";
import {
  IconPanel,
  IconPhoto,
  IconCard,
  IconDrill,
  IconGear,
  IconFlame,
} from "./icons";

const NAV: { id: Screen; label: string; key: string; Icon: typeof IconPanel }[] = [
  { id: "panel", label: "Panel", key: "1", Icon: IconPanel },
  { id: "foto", label: "Fotoğraf", key: "2", Icon: IconPhoto },
  { id: "refleks", label: "Refleks", key: "3", Icon: IconCard },
  { id: "drill", label: "Drill", key: "4", Icon: IconDrill },
];

export function Sidebar({
  screen,
  setScreen,
  weakTopics,
  streakDays,
  onTopic,
}: {
  screen: Screen;
  setScreen: (s: Screen) => void;
  weakTopics: WeakTopic[];
  streakDays: number;
  onTopic: (t: WeakTopic) => void;
}) {
  return (
    <aside className="sidebar">
      <nav className="nav">
        {NAV.map(({ id, label, key, Icon }) => (
          <button
            key={id}
            className={"nav__item" + (screen === id ? " active" : "")}
            onClick={() => setScreen(id)}
          >
            <Icon size={18} className="nav__icon" />
            {label}
            <span className="nav__key">{key}</span>
          </button>
        ))}
      </nav>

      <div>
        <div className="sidebar__group-label">zayıf konular</div>
        <div className="topic-list">
          {weakTopics.map((t) => (
            <button key={t.cardId} className="topic-row" onClick={() => onTopic(t)}>
              <span className="zone-dot" style={{ background: zoneColor(t.zone) }} />
              {t.title}
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar__footer">
        <span className="streak-badge">
          <IconFlame size={15} />
          {streakDays} gün
        </span>
        <button className="icon-button" title="Ayarlar">
          <IconGear size={17} />
        </button>
      </div>
    </aside>
  );
}
