import { Link } from "react-router-dom";
import { CartDrawer } from "./CartDrawer";
import logo from "@/assets/nashmade-logo.png";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center" aria-label="NASHMADE — Born to Outperform">
          <img src={logo} alt="NASHMADE — Born to Outperform" className="h-8 w-auto" />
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
