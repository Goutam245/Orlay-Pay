import { TrendingUp, Zap, LayoutGrid, BarChart3 } from "lucide-react";

const cards = [
  { icon: TrendingUp, title: "Più ordini completati", text: "Soprattutto nelle finestre di massima domanda." },
  { icon: Zap, title: "Più velocità al banco", text: "Meno passaggi manuali, meno errori, meno improvvisazione." },
  { icon: LayoutGrid, title: "Più controllo per zona", text: "Ordini, incassi, ritiri e performance leggibili per area." },
  { icon: BarChart3, title: "Più valore post-evento", text: "Dati utili per decidere pricing, staffing e layout successivi." },
];

const SolutionSection = () => (
  <section id="la-soluzione" className="section-padding">
    <div className="container mx-auto max-w-5xl">
      <p className="eyebrow mb-4 section-animate">La Soluzione</p>
      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 section-animate">
        Una regia unica per trasformare <span className="text-gradient">il servizio in ricavo.</span>
      </h2>
      <p className="text-muted-foreground text-lg max-w-2xl mb-12 font-body section-animate">
        Orlay Pay rende più leggibile il percorso del fan, più veloce il lavoro dello staff e più chiaro il controllo dell'organizzatore.
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        {cards.map((card, i) => (
          <div
            key={i}
            className="glass-card glass-card-hover p-6 transition-all duration-300 cursor-default stagger-card"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <card.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-foreground">{card.title}</h3>
            <p className="text-sm text-muted-foreground font-body">{card.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SolutionSection;