import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import mark from "@/assets/nashmade-mark.png";
import ironbiteLogo from "@/assets/ironbite-logo.png.asset.json";

export const Hero = () => {
  const scrollToProduct = () => {
    document.getElementById("product")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[52vh] md:min-h-[58vh] flex items-center justify-center overflow-hidden py-14 md:py-16">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 via-background to-background" />
      <img
        src={mark}
        alt=""
        aria-hidden
        className="absolute -right-24 top-1/2 -translate-y-1/2 w-[600px] max-w-[80vw] opacity-[0.04] pointer-events-none select-none"
      />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Product hero */}
        <h1 className="mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <img
            src={ironbiteLogo.url}
            alt="IRONBITE"
            className="w-full max-w-3xl h-auto mx-auto"
          />
        </h1>
        <p
          className="text-muted-foreground text-lg md:text-xl mb-8 font-body max-w-xl mx-auto animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          Ultra-portable tactical target silhouette base. Windproof. Anti-fall. Everything in the box.
        </p>
        <Button
          size="lg"
          onClick={scrollToProduct}
          className="font-display tracking-wider animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          VIEW PRODUCTS
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </section>
  );
};
