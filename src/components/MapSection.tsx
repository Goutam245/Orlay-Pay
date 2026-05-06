import EventMapMockup from "./EventMapMockup";

const MapSection = () => (
  <section id="mappa" className="section-padding overflow-hidden">
    <div className="container mx-auto max-w-6xl">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1 map-mockup">
          <EventMapMockup />
        </div>
        <div className="order-1 lg:order-2">
          <p className="eyebrow mb-4 section-animate">Navigazione Evento</p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 section-animate">
            L'evento diventa <span className="text-gradient">più leggibile.</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-4 font-body section-animate">
            Mappe, informazioni e percorsi aiutano il pubblico a capire dove andare e riducono domande ripetitive allo staff.
          </p>
          <p className="text-sm text-muted-foreground font-body section-animate">
            Utile per food court, bar, hospitality, VIP, merch e punti di ritiro dedicati.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default MapSection;