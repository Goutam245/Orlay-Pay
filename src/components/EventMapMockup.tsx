const zones = [
  { name: "Food Court", color: "bg-orange-500", x: "20%", y: "25%" },
  { name: "Bar Area", color: "bg-primary", x: "65%", y: "20%" },
  { name: "VIP Lounge", color: "bg-amber-400", x: "75%", y: "55%" },
  { name: "Merch", color: "bg-violet-500", x: "25%", y: "65%" },
  { name: "Pickup", color: "bg-emerald-500", x: "50%", y: "75%" },
  { name: "Main Stage", color: "bg-rose-500", x: "45%", y: "35%" },
];

const EventMapMockup = () => (
  <div className="relative mx-auto" style={{ maxWidth: 320 }}>
    {/* Phone frame */}
    <div className="rounded-[2.5rem] border-4 border-[hsl(220,20%,18%)] bg-[hsl(220,33%,8%)] p-2 shadow-2xl shadow-primary/10">
      {/* Notch */}
      <div className="mx-auto w-24 h-5 bg-[hsl(220,20%,12%)] rounded-b-2xl mb-2" />
      <div className="rounded-[2rem] overflow-hidden">
        {/* Status bar */}
        <div className="bg-[hsl(220,33%,6%)] px-4 py-2 flex items-center justify-between">
          <span className="text-[10px] font-semibold text-foreground">Mappa Evento</span>
          <span className="text-[10px] text-muted-foreground">LIVE</span>
        </div>
        {/* Map area */}
        <div className="relative bg-[hsl(220,20%,10%)] h-80">
          {/* Grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-10">
            {[...Array(8)].map((_, i) => (
              <line key={`h${i}`} x1="0" y1={`${(i + 1) * 12.5}%`} x2="100%" y2={`${(i + 1) * 12.5}%`} stroke="hsl(197,76%,52%)" strokeWidth="0.5" />
            ))}
            {[...Array(6)].map((_, i) => (
              <line key={`v${i}`} x1={`${(i + 1) * 16.6}%`} y1="0" x2={`${(i + 1) * 16.6}%`} y2="100%" stroke="hsl(197,76%,52%)" strokeWidth="0.5" />
            ))}
          </svg>
          {/* Zones */}
          {zones.map((zone, i) => (
            <div
              key={i}
              className="absolute flex flex-col items-center map-zone"
              style={{ left: zone.x, top: zone.y, transform: "translate(-50%, -50%)" }}
            >
              <div className={`w-4 h-4 rounded-full ${zone.color} shadow-lg`}>
                <div className={`w-4 h-4 rounded-full ${zone.color} animate-ping opacity-30 absolute`} />
              </div>
              <span className="text-[9px] font-medium text-foreground mt-1 whitespace-nowrap bg-[hsl(220,20%,10%)]/80 px-1.5 py-0.5 rounded">
                {zone.name}
              </span>
            </div>
          ))}
          {/* Paths connecting zones */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
            <path d="M60 80 L195 64 L225 176" fill="none" stroke="hsl(197,76%,52%)" strokeWidth="1" strokeDasharray="4 4" />
            <path d="M60 80 L75 208 L150 240" fill="none" stroke="hsl(197,76%,52%)" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
        </div>
        {/* Legend */}
        <div className="bg-[hsl(220,33%,6%)] px-3 py-2.5 flex flex-wrap gap-2">
          {zones.map((z, i) => (
            <div key={i} className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${z.color}`} />
              <span className="text-[8px] text-muted-foreground">{z.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default EventMapMockup;