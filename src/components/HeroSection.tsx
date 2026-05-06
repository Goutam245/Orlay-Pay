import DashboardMockup from "./DashboardMockup";

const HeroSection = () => (
  <section className="relative min-h-screen flex flex-col items-center justify-center section-padding pt-32 overflow-hidden">
    {/* Background glow */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
    <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

    <div className="relative z-10 text-center max-w-4xl mx-auto mb-12 md:mb-16">
      <p className="eyebrow mb-6 hero-animate">Continuità di vendita per eventi live ad alta affluenza</p>
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight mb-6">
        <span className="hero-line block">Il pubblico è già lì.</span>
        <span className="hero-line block text-gradient">Non perdere vendite</span>
        <span className="hero-line block">nei momenti di picco.</span>
      </h1>
      <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8 font-body hero-animate">
        Orlay Pay aiuta organizzatori, venue e operatori food & beverage a rendere ordine, incasso e ritiro più fluidi: meno code, meno rinunce, più controllo operativo.
      </p>
      <a href="#contatti" className="btn-primary-lg inline-block hero-animate">
        Richiedi una demo
      </a>
      <p className="text-sm text-muted-foreground mt-6 hero-animate">
        Food & beverage · Hospitality · Aree VIP · Punti bar · Merchandising
      </p>
    </div>

    <div className="relative z-10 w-full max-w-5xl mx-auto dashboard-mockup">
      <DashboardMockup />
    </div>
  </section>
);

export default HeroSection;