import DashboardMockup from "./DashboardMockup";

const ConsoleSection = () => (
  <section id="console" className="section-padding overflow-hidden">
    <div className="container mx-auto max-w-6xl">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow mb-4 section-animate">Controllo Live</p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 section-animate">
            Controllo live <span className="text-gradient">dell'evento.</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-4 font-body section-animate">
            Monitora ordini, incassi, ritiri, punti di servizio e aree critiche da una sola vista operativa.
          </p>
          <p className="text-sm text-muted-foreground font-body section-animate">
            Capisci dove la domanda cresce, dove il servizio rallenta e cosa correggere durante l'evento.
          </p>
        </div>
        <div className="console-mockup float-animation">
          <DashboardMockup />
        </div>
      </div>
    </div>
  </section>
);

export default ConsoleSection;