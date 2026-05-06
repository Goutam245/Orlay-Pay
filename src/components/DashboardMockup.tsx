const DashboardMockup = () => {
  const kpis = [
    { label: "Incassato catturato", value: "€37.866,51", trend: "+12.4%", color: "text-emerald-400" },
    { label: "Ordini", value: "3.000", trend: "+8.2%", color: "text-emerald-400" },
    { label: "Pagamenti", value: "1.950", trend: "+5.7%", color: "text-emerald-400" },
    { label: "Ticket medio", value: "€18,99", trend: "+3.1%", color: "text-emerald-400" },
  ];

  const sparkline = (seed: number) => {
    const points: number[] = [];
    let y = 30 + seed * 5;
    for (let i = 0; i < 12; i++) {
      y = Math.max(10, Math.min(50, y + (Math.sin(i + seed) * 8)));
      points.push(y);
    }
    return points.map((p, i) => `${i * 9},${60 - p}`).join(" ");
  };

  const barData = [35, 42, 28, 55, 68, 75, 82, 90, 72, 60, 45, 30];
  const barLabels = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"];

  return (
    <div className="rounded-2xl border border-primary/20 bg-[hsl(220,33%,8%)] overflow-hidden shadow-2xl shadow-primary/10">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[hsl(220,33%,6%)] border-b border-primary/10">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
        </div>
        <div className="flex-1 mx-8">
          <div className="bg-[hsl(220,20%,12%)] rounded-md px-3 py-1 text-xs text-muted-foreground text-center max-w-xs mx-auto">
            console.orlaypay.com
          </div>
        </div>
      </div>
      {/* Dashboard content */}
      <div className="p-4 md:p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <h3 className="text-sm font-semibold text-foreground">Console organizzatore</h3>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> LIVE
            </span>
          </div>
          <span className="text-xs text-muted-foreground">Festival Estate 2026</span>
        </div>
        {/* KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {kpis.map((kpi, i) => (
            <div key={i} className="bg-[hsl(220,20%,12%)] rounded-xl p-3 border border-primary/10">
              <div className="text-[10px] text-muted-foreground mb-1 uppercase tracking-wider">{kpi.label}</div>
              <div className="text-lg font-bold text-foreground kpi-value" data-value={kpi.value}>{kpi.value}</div>
              <div className="flex items-center justify-between mt-2">
                <span className={`text-[10px] font-medium ${kpi.color}`}>{kpi.trend}</span>
                <svg width="100" height="30" viewBox="0 0 100 60" className="opacity-60">
                  <polyline
                    points={sparkline(i)}
                    fill="none"
                    stroke="hsl(197, 76%, 52%)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
        {/* Bar chart */}
        <div className="bg-[hsl(220,20%,12%)] rounded-xl p-4 border border-primary/10">
          <div className="text-xs font-medium text-foreground mb-3">Ordini e pagamenti nel tempo</div>
          <div className="flex items-end gap-1.5 h-24">
            {barData.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-t bg-gradient-to-t from-primary/60 to-primary transition-all"
                  style={{ height: `${h}%` }}
                />
                <span className="text-[8px] text-muted-foreground hidden md:block">{barLabels[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardMockup;