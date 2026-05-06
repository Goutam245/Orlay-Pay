import { MapPin, Activity, Package, Lightbulb } from "lucide-react";

const cards = [
  { icon: MapPin, title: "Performance per area", text: "Quali zone vendono e quali rallentano." },
  { icon: Activity, title: "Picchi reali", text: "Quando la domanda cresce davvero." },
  { icon: Package, title: "Mix prodotti", text: "Cosa viene scelto, cosa resta indietro." },
  { icon: Lightbulb, title: "Decisioni migliori", text: "Meno percezioni, più evidenze operative." },
];

const AnalyticsSection = () => (
  <section id="analytics" className="section-padding">
    <div className="container mx-auto max-w-5xl">
      <p className="eyebrow mb-4 section-animate">Post-Evento</p>
      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 section-animate">
        Il valore non finisce <span className="text-gradient">a fine serata.</span>
      </h2>
      <p className="text-muted-foreground text-lg max-w-2xl mb-12 font-body section-animate">
        Leggi cosa converte, cosa rallenta e dove si perde domanda. Usa i dati per migliorare pricing, staffing, layout e offerta del prossimo evento.
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="glass-card glass-card-hover p-6 transition-all duration-300 stagger-card text-center">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 mx-auto">
              <card.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-base font-bold mb-2 text-foreground">{card.title}</h3>
            <p className="text-sm text-muted-foreground font-body">{card.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AnalyticsSection;