const tags = [
  "Festival", "Concerti", "Stadi e palazzetti", "Food court",
  "Hospitality", "Aree VIP", "Merchandising", "Eventi corporate",
];

const ForWhoSection = () => (
  <section id="per-chi-è" className="section-padding">
    <div className="container mx-auto max-w-4xl text-center">
      <p className="eyebrow mb-4 section-animate">Per Chi È</p>
      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 section-animate">
        Pensato per eventi dove ogni minuto <span className="text-gradient">di coda costa ricavo.</span>
      </h2>
      <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-12 font-body section-animate">
        Orlay Pay è adatto a contesti con alta densità di pubblico, più punti di servizio e domanda concentrata in finestre brevi.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {tags.map((tag, i) => (
          <span
            key={i}
            className={`chip-tag px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              i % 2 === 0
                ? "bg-primary text-primary-foreground"
                : "border border-primary/40 text-primary"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default ForWhoSection;