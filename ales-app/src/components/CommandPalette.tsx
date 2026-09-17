import { useEffect, useMemo, useRef, useState } from "react";

export interface Command {
  id: string;
  label: string;
  hint?: string;
  run: () => void;
}

export function CommandPalette({
  commands,
  onClose,
}: {
  commands: Command[];
  onClose: () => void;
}) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return commands;
    return commands.filter((c) => c.label.toLowerCase().includes(s));
  }, [q, commands]);

  useEffect(() => {
    if (i >= filtered.length) setI(0);
  }, [filtered, i]);

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setI((v) => Math.min(filtered.length - 1, v + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setI((v) => Math.max(0, v - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[i]?.run();
      onClose();
    } else if (e.key === "Escape") {
      onClose();
    }
  }

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="palette" onMouseDown={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          placeholder="Bir şey yaz… (deneme yükle, mutlak değer drill, karta git)"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={onKey}
        />
        <div className="palette__list">
          {filtered.map((c, idx) => (
            <div
              key={c.id}
              className={"palette__item" + (idx === i ? " active" : "")}
              onMouseEnter={() => setI(idx)}
              onClick={() => {
                c.run();
                onClose();
              }}
            >
              {c.label}
              {c.hint && <span className="hint">{c.hint}</span>}
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="palette__item muted">eşleşme yok</div>
          )}
        </div>
      </div>
    </div>
  );
}
