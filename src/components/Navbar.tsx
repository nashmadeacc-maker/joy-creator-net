import { Link } from "react-router-dom";
import { CartDrawer } from "./CartDrawer";
import mark from "@/assets/nashmade-mark.png";
import name from "@/assets/nashmade-name.png";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3" aria-label="NASHMADE">
          <img src={mark} alt="" className="h-14 w-14 object-contain" />
          <img src={name} alt="NASHMADE" className="h-6 md:h-7 w-auto object-contain hidden sm:block" />
        </Link>
        <div className="flex items-center gap-4">
          <a
            href="#product"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors font-body uppercase tracking-wide"
          >
            IRONBITE
          </a>
          <a
            href="#features"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors font-body uppercase tracking-wide hidden sm:block"
          >
            Features
          </a>
          <CartDrawer />
        </div>
      </div>
    </nav>
  );
};
