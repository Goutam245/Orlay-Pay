import { Hourglass, UserX, TrendingDown } from "lucide-react";

const cards = [
  {
    icon: Hourglass,
    title: "Code e doppia attesa",
    text: "Il fan perde tempo tra scelta, pagamento e ritiro.",
  },
  {
    icon: UserX,
    title: "Staff sotto pressione",
    text: "Il banco rallenta quando deve ricostruire ordini, importi e prossime azioni.",
  },
  {
    icon: TrendingDown,
    title: "Dati frammentati",
    text: "A fine evento è difficile capire dove si è persa domanda.",
  },
];

const ProblemSection = () => (
  <section id="il-problema" className="section-padding">
    <div className="container mx-auto max-w-5xl">
      <p className="eyebrow mb-4 section-animate">Il Problema</p>
      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 section-animate">
        La vendita si perde <span className="text-gradient">prima del pagamento.</span>
      </h2>
      <p className="text-muted-foreground text-lg max-w-2xl mb-12 font-body section-animate">
        Quando l'affluenza cresce, il punto di servizio diventa il collo di bottiglia: il pubblico aspetta, ordina meno o rinuncia. Lo staff gestisce confusione invece di servire. L'organizzatore vede i dati quando è troppo tardi.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <div
            key={i}
            className="glass-card p-6 problem-card transition-all duration-300 cursor-default stagger-card"
          >
            <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4">
              <card.icon className="w-6 h-6 text-destructive" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-foreground">{card.title}</h3>
            <p className="text-sm text-muted-foreground font-body">{card.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProblemSection;