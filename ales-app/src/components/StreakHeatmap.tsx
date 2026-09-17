// Forest tarzı: biten oturum ısı-haritasında kalıcı kutu. 12 hafta.
function shade(v: number): string {
  switch (v) {
    case 0:
      return "var(--paper-sunk)";
    case 1:
      return "var(--zone-progress)";
    case 2:
      return "var(--zone-solid)";
    case 3:
      return "var(--correct)";
    default:
      return "var(--zone-strong)";
  }
}

export function StreakHeatmap({ data }: { data: number[] }) {
  return (
    <>
      <div className="heat">
        {data.map((v, i) => (
          <i
            key={i}
            className={i === data.length - 1 ? "today" : ""}
            style={{ background: v === 0 ? undefined : shade(v) }}
            title={`gün ${i + 1} · ${v} oturum`}
          />
        ))}
      </div>
      <div className="heat-legend">
        <span>az</span>
        <i style={{ background: "var(--paper-sunk)" }} />
        <i style={{ background: shade(1) }} />
        <i style={{ background: shade(2) }} />
        <i style={{ background: shade(3) }} />
        <i style={{ background: shade(4) }} />
        <span>çok</span>
      </div>
    </>
  );
}
