import { useState } from "react";
import logo from "@/assets/orlay-pay-logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-8">
        <a href="#" className="flex items-center gap-2">
          <img src={logo} alt="Orlay Pay" className="h-8 brightness-0 invert" />
        </a>
        <div className="hidden md:flex items-center gap-8">
          {["Il Problema", "La Soluzione", "Console", "Per Chi È", "Analytics"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>
        <a href="#contatti" className="hidden md:inline-flex btn-primary text-sm !py-2.5 !px-6">
          Richiedi una demo
        </a>
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground p-2"
          aria-label="Menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden glass-nav border-t border-primary/10 px-4 py-4 flex flex-col gap-3">
          {["Il Problema", "La Soluzione", "Console", "Per Chi È", "Analytics"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground py-2"
            >
              {item}
            </a>
          ))}
          <a href="#contatti" onClick={() => setOpen(false)} className="btn-primary text-sm text-center !py-2.5">
            Richiedi una demo
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;