import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export const Hero = () => {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-background to-background" />
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, hsl(var(--border)) 40px, hsl(var(--border)) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, hsl(var(--border)) 40px, hsl(var(--border)) 41px)',
      }} />
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <p className="text-primary font-display tracking-[0.3em] text-sm mb-4 animate-fade-in">PRECISION • PERFORMANCE • PROTECTION</p>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          GEAR UP FOR<br />
          <span className="text-primary">THE RANGE</span>
        </h1>
        <p className="text-muted-foreground text-lg mb-8 font-body max-w-xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Premium tactical equipment and accessories for sport shooting enthusiasts. Built to perform when it matters most.
        </p>
        <Button
          size="lg"
          onClick={scrollToProducts}
          className="font-display tracking-wider animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          SHOP NOW
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </section>
  );
};
