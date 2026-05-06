import { useState } from "react";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contatti" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-xl relative z-10">
        <div className="text-center mb-10">
          <p className="eyebrow mb-4 section-animate">Contatti</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 section-animate">
            Vuoi capire dove il tuo evento sta <span className="text-gradient">perdendo vendite?</span>
          </h2>
          <p className="text-muted-foreground text-lg font-body section-animate">
            Prenota una demo: analizziamo insieme flussi, punti bar, aree critiche e opportunità di ricavo.
          </p>
        </div>

        {submitted ? (
          <div className="glass-card p-8 text-center">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-foreground mb-2">Richiesta inviata!</h3>
            <p className="text-muted-foreground font-body">Ti ricontatteremo al più presto.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-4">
            <input
              type="text"
              required
              placeholder="Nome"
              className="w-full bg-muted border border-primary/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all font-body"
            />
            <input
              type="text"
              required
              placeholder="Azienda / venue"
              className="w-full bg-muted border border-primary/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all font-body"
            />
            <select
              required
              defaultValue=""
              className="w-full bg-muted border border-primary/10 rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all font-body"
            >
              <option value="" disabled className="text-muted-foreground">Tipo di evento</option>
              <option value="festival">Festival</option>
              <option value="concerto">Concerto</option>
              <option value="stadio">Stadio</option>
              <option value="corporate">Corporate</option>
              <option value="altro">Altro</option>
            </select>
            <input
              type="email"
              required
              placeholder="Email"
              className="w-full bg-muted border border-primary/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all font-body"
            />
            <input
              type="tel"
              placeholder="Telefono"
              className="w-full bg-muted border border-primary/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all font-body"
            />
            <textarea
              rows={3}
              placeholder="Descrivici il tuo evento..."
              className="w-full bg-muted border border-primary/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all font-body resize-none"
            />
            <button
              type="submit"
              className="w-full btn-primary text-base pulse-soft"
            >
              Invia richiesta
            </button>
            <p className="text-xs text-muted-foreground text-center font-body">
              🔒 Ti ricontattiamo solo per valutare il progetto Orlay Pay. Nessuno spam, nessuna cessione dati.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};

export default ContactSection;