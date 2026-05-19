import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import mark from "@/assets/nashmade-mark.png";
import nameImg from "@/assets/nashmade-name.png";
import slogan from "@/assets/nashmade-slogan.png";

export const Hero = () => {
  const scrollToProduct = () => {
    document.getElementById("product")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 via-background to-background" />
      <img
        src={mark}
        alt=""
        aria-hidden
        className="absolute -right-24 top-1/2 -translate-y-1/2 w-[600px] max-w-[80vw] opacity-[0.04] pointer-events-none select-none"
      />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Brand mark */}
        <img
          src={mark}
          alt="NASHMADE mark"
          className="h-44 md:h-56 lg:h-64 w-auto mx-auto mb-8 animate-fade-in drop-shadow-md"
        />

        {/* Brand name */}
        <img
          src={nameImg}
          alt="NASHMADE"
          className="h-7 md:h-9 w-auto mx-auto mb-3 animate-fade-in"
          style={{ animationDelay: "0.1s" }}
        />

        {/* Slogan with accent lines */}
        <div
          className="flex items-center justify-center gap-3 mb-10 animate-fade-in"
          style={{ animationDelay: "0.15s" }}
        >
          <span className="h-px w-8 bg-primary/60" />
          <img src={slogan} alt="Born to Outperform" className="h-2.5 md:h-3 w-auto opacity-80" />
          <span className="h-px w-8 bg-primary/60" />
        </div>

        {/* Product hero */}
        <h1
          className="text-6xl md:text-8xl font-display font-bold leading-none mb-5 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          IRON<span className="text-primary">BITE</span>
        </h1>
        <p
          className="text-muted-foreground text-lg md:text-xl mb-6 font-body max-w-xl mx-auto animate-fade-in"
          style={{ animationDelay: "0.25s" }}
        >
          Ultra-portable tactical target silhouette base. Windproof. Anti-fall. Everything in the box.
        </p>
        <p
          className="text-3xl font-display font-bold text-foreground mb-8 animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          $149.00
        </p>
        <Button
          size="lg"
          onClick={scrollToProduct}
          className="font-display tracking-wider animate-fade-in"
          style={{ animationDelay: "0.35s" }}
        >
          LEARN MORE
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </section>
  );
};
