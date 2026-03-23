import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export const Hero = () => {
  const scrollToProduct = () => {
    document.getElementById("product")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/40 via-background to-background" />
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <p className="text-primary font-display tracking-[0.3em] text-sm mb-4 animate-fade-in">
          BY NASHMADE
        </p>
        <h1
          className="text-6xl md:text-8xl font-display font-bold leading-none mb-6 animate-fade-in"
          style={{ animationDelay: "0.1s" }}
        >
          IRON<span className="text-primary">BITE</span>
        </h1>
        <p
          className="text-muted-foreground text-lg md:text-xl mb-4 font-body max-w-xl mx-auto animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          Ultra-portable tactical target silhouette base. Windproof. Anti-fall. Everything in the box.
        </p>
        <p
          className="text-3xl font-display font-bold text-foreground mb-8 animate-fade-in"
          style={{ animationDelay: "0.25s" }}
        >
          $149.00
        </p>
        <Button
          size="lg"
          onClick={scrollToProduct}
          className="font-display tracking-wider animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          LEARN MORE
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </section>
  );
};
