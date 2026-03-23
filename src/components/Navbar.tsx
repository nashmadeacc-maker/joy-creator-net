import { Link } from "react-router-dom";
import { Crosshair } from "lucide-react";
import { CartDrawer } from "./CartDrawer";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Crosshair className="h-6 w-6 text-primary" />
          <span className="font-display text-xl tracking-widest">TACTICAL SUPPLY</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors font-body uppercase tracking-wide">
            Shop
          </Link>
          <CartDrawer />
        </div>
      </div>
    </nav>
  );
};
