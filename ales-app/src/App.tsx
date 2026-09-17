import { useEffect, useMemo, useState } from "react";
import type { Screen, WeakTopic, Workspace, DrillSet } from "./data/types";
import { loadWorkspace, isTauri } from "./lib/backend";
import { generateDrill } from "./lib/engine";
import { Sidebar } from "./components/Sidebar";
import { CommandPalette, type Command } from "./components/CommandPalette";
import { Dashboard } from "./screens/Dashboard";
import { ReflexReview } from "./screens/ReflexReview";
import { Upload } from "./screens/Upload";
import { Drill } from "./screens/Drill";

export default function App() {
  const [ws, setWs] = useState<Workspace | null>(null);
  const [screen, setScreen] = useState<Screen>("panel");
  const [focusTopic, setFocusTopic] = useState<string | undefined>();
  const [drillSet, setDrillSet] = useState<DrillSet | undefined>();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [pendingTopic, setPendingTopic] = useState<string | undefined>();
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    loadWorkspace().then(setWs);
  }, []);

  const reload = () => loadWorkspace().then(setWs);

  function goTopic(t: WeakTopic) {
    setPendingTopic(t.topic);
    setDrillSet(ws?.drills[t.topic]);
    setScreen("drill");
  }

  async function handleGenerate(topic: string) {
    if (!isTauri) return;
    setGenerating(true);
    try {
      const nw = await generateDrill(topic);
      setWs(nw);
      const ds = nw.drills[topic];
      if (ds) setDrillSet(ds);
    } catch (e) {
      console.error("drill üretilemedi:", e);
    } finally {
      setGenerating(false);
    }
  }

  const commands: Command[] = useMemo(() => {
    if (!ws) return [];
    const cmds: Command[] = [
      { id: "up", label: "Deneme yükle", hint: "Fotoğraf", run: () => setScreen("foto") },
      { id: "panel", label: "Panele git", run: () => setScreen("panel") },
      { id: "refleks", label: "Refleks kartlarını çalış", run: () => { setFocusTopic(undefined); setScreen("refleks"); } },
    ];
    Object.values(ws.drills).forEach((d) =>
      cmds.push({ id: "drill-" + d.trick, label: `${d.title} drill`, hint: "başlat", run: () => { setDrillSet(d); setScreen("drill"); } })
    );
    ws.cards.forEach((c) =>
      cmds.push({ id: "card-" + c.id, label: `Karta git: ${c.title}`, hint: c.id, run: () => { setFocusTopic(c.topic); setScreen("refleks"); } })
    );
    return cmds;
  }, [ws]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const typing =
        document.activeElement &&
        ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        return;
      }
      if (paletteOpen || typing) return;
      if (!e.metaKey && !e.ctrlKey && (screen === "panel" || screen === "foto")) {
        if (e.key === "1") setScreen("panel");
        else if (e.key === "2") setScreen("foto");
        else if (e.key === "3") setScreen("refleks");
        else if (e.key === "4") setScreen("drill");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen, screen]);

  if (!ws) {
    return (
      <div className="app">
        <div className="empty" style={{ marginTop: "40vh" }}>yükleniyor…</div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="chrome">
        <div className="chrome__brand">
          <span className="dot" />
          ALES <small>· refleks motoru</small>
        </div>
        <div className="chrome__right">
          <span className="usage-meter">
            <span className="live" />
            {isTauri ? "yerel Claude" : "önizleme"} · bu ay 42k token
          </span>
          <span className="kbd">⌘K</span>
        </div>
      </div>

      <div className="body">
        <Sidebar
          screen={screen}
          setScreen={(s) => {
            if (s !== "refleks") setFocusTopic(undefined);
            if (s === "drill") {
              setDrillSet(undefined);
              setPendingTopic(undefined);
            }
            setScreen(s);
          }}
          weakTopics={ws.weakTopics}
          streakDays={ws.streakDays}
          onTopic={goTopic}
        />

        <main className="main" key={screen}>
          {screen === "panel" && (
            <Dashboard ws={ws} onTopic={goTopic} onUpload={() => setScreen("foto")} />
          )}
          {screen === "foto" && <Upload onAnalyzed={reload} />}
          {screen === "refleks" && (
            <ReflexReview cards={ws.cards} drills={ws.drills} focusTopic={focusTopic} />
          )}
          {screen === "drill" && (
            <Drill
              set={drillSet}
              drills={ws.drills}
              weakTopics={ws.weakTopics}
              pendingTopic={pendingTopic}
              isTauri={isTauri}
              generating={generating}
              onStart={(d) => setDrillSet(d)}
              onGenerate={handleGenerate}
              onDone={() => setScreen("panel")}
            />
          )}
        </main>
      </div>

      {paletteOpen && (
        <CommandPalette commands={commands} onClose={() => setPaletteOpen(false)} />
      )}
    </div>
  );
}
