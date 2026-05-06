import logo from "@/assets/orlay-pay-logo.png";

const Footer = () => (
  <footer className="border-t border-primary/10 py-12 px-4">
    <div className="container mx-auto max-w-4xl text-center">
      <img src={logo} alt="Orlay Pay" className="h-8 mx-auto mb-4 brightness-0 invert" />
      <p className="text-sm text-muted-foreground font-body mb-4">
        Continuità di vendita per eventi live ad alta affluenza.
      </p>
      <p className="text-xs text-muted-foreground/60 font-body">
        © 2026 Orlay Pay. Tutti i diritti riservati.
      </p>
    </div>
  </footer>
);

export default Footer;