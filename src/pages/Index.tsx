import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Loader2, Wind, Shield, Box, Wrench, Target, Check, Minus } from "lucide-react";
import { toast } from "sonner";
import slogan from "@/assets/nashmade-slogan.png";

const features = [
  { icon: Wind, title: "Windproof", desc: "Stays put in harsh outdoor conditions" },
  { icon: Shield, title: "Anti-Fall", desc: "Engineered stability on any terrain" },
  { icon: Box, title: "All-in-One Box", desc: "Everything for target practice included" },
  { icon: Wrench, title: "Universal Mount", desc: "1×2 and 2×4 lumber grabbing points" },
  { icon: Target, title: "Modular Design", desc: "Adapt for various target types" },
];

const TAGLINES: Record<string, string> = {
  "portable base": "Wanna get creative? Build your custom range with your own 1x2s, 2x4s and targets.",
  "complete range kit": "Unbox and shoot. Everything you need to set up your range in seconds.",
  "pro kit": "Heavy-duty galvanized steel built to survive heavy use, high volume, and extreme weather.",
};

const rank = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes("base")) return 0;
  if (t.includes("complete")) return 1;
  return 2;
};

const taglineFor = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes("base")) return TAGLINES["portable base"];
  if (t.includes("complete")) return TAGLINES["complete range kit"];
  if (t.includes("pro")) return TAGLINES["pro kit"];
  return "";
};

const comparison = [
  { label: "Portable base", base: true, kit: true, pro: true },
  { label: "Targets & hardware included", base: false, kit: true, pro: true },
  { label: "Ready to shoot out of the box", base: false, kit: true, pro: true },
  { label: "Galvanized all-weather steel", base: false, kit: false, pro: true },
  { label: "Multi-unit packs (1/3/5/10)", base: false, kit: false, pro: true },
];

const ProductCard = ({ product, featured }: { product: ShopifyProduct; featured: boolean }) => {
  const addItem = useCartStore((s) => s.addItem);
  const isCartLoading = useCartStore((s) => s.isLoading);
  const [variantIndex, setVariantIndex] = useState(0);

  const variants = product.node.variants.edges;
  const variant = variants[variantIndex]?.node;
  const image = product.node.images.edges[0]?.node;
  const hasOptions =
    variants.length > 1 || (variants.length === 1 && variants[0].node.title !== "Default Title");

  const handleAdd = async () => {
    if (!variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success("Added to cart", { description: product.node.title });
  };

  return (
    <div
      className={`relative flex flex-col bg-card border rounded-sm overflow-hidden transition-colors ${
        featured ? "border-primary shadow-lg md:-mt-4" : "hover:border-primary/50"
      }`}
    >
      {featured && (
        <span className="absolute top-3 right-3 z-10 bg-primary text-primary-foreground text-[10px] font-display tracking-[0.2em] px-3 py-1 rounded-sm">
          MOST POPULAR
        </span>
      )}
      <Link to={`/product/${product.node.handle}`} className="block aspect-square bg-secondary/30 overflow-hidden">
        {image ? (
          <img
            src={image.url}
            alt={image.altText || product.node.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Target className="h-16 w-16 text-muted-foreground" />
          </div>
        )}
      </Link>

      <div className="flex flex-col flex-1 p-6 space-y-4">
        <Link to={`/product/${product.node.handle}`}>
          <h3 className="font-display text-xl tracking-wide">{product.node.title}</h3>
        </Link>
        <p className="text-muted-foreground text-sm font-body leading-relaxed flex-1">
          {taglineFor(product.node.title) || product.node.description}
        </p>

        {hasOptions && (
          <div className="flex flex-wrap gap-2">
            {variants.map((v, i) => (
              <button
                key={v.node.id}
                onClick={() => setVariantIndex(i)}
                className={`px-3 py-1.5 border rounded-sm text-xs font-body transition-colors ${
                  i === variantIndex
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border text-muted-foreground hover:border-foreground"
                }`}
              >
                {v.node.title}
              </button>
            ))}
          </div>
        )}

        <p className="text-2xl font-display font-bold">
          ${parseFloat(variant?.price.amount || "0").toFixed(2)}
        </p>

        <Button
          onClick={handleAdd}
          disabled={isCartLoading || !variant}
          variant={featured ? "default" : "outline"}
          className="w-full font-display tracking-wider"
        >
          {isCartLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <ShoppingCart className="h-4 w-4 mr-2" />
              ADD TO CART
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

const Index = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts(20)
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const ordered = useMemo(
    () => [...products].sort((a, b) => rank(a.node.title) - rank(b.node.title)),
    [products]
  );

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Media Banner */}
        <section className="w-full">
          <div className="relative w-full aspect-[21/9] sm:aspect-[21/8] max-h-[420px] bg-secondary/50 overflow-hidden border-y-2 border-dashed border-primary/30 flex items-center justify-center">
            <div className="text-center px-6">
              <p className="font-display text-base sm:text-lg tracking-[0.3em] uppercase text-muted-foreground">
                IRONBITE — In Action
              </p>
              <p className="text-xs font-body mt-2 text-muted-foreground/70">
                21:9 media slot · drop a photo or video here
              </p>
            </div>
          </div>
        </section>

        <Hero />

        {/* Products */}
        <section id="product" className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-wide">
              PICK YOUR <span className="text-primary">SETUP</span>
            </h2>
            <p className="text-muted-foreground font-body mt-3 max-w-lg mx-auto">
              Three ways to run the IRONBITE system — from bare base to full instructor-grade kit.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : ordered.length === 0 ? (
            <p className="text-center text-muted-foreground font-body py-16">No products found.</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6 items-start">
              {ordered.map((p) => (
                <ProductCard
                  key={p.node.id}
                  product={p}
                  featured={p.node.title.toLowerCase().includes("complete")}
                />
              ))}
            </div>
          )}
        </section>

        {/* Comparison */}
        <section className="bg-secondary/30 py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-2xl font-display tracking-widest text-center mb-8">WHAT'S INCLUDED</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-body">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 font-display tracking-wider font-normal"> </th>
                    <th className="py-3 font-display tracking-wider text-xs">BASE</th>
                    <th className="py-3 font-display tracking-wider text-xs text-primary">RANGE KIT</th>
                    <th className="py-3 font-display tracking-wider text-xs">PRO KIT</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.label} className="border-b border-border/50">
                      <td className="py-3 text-muted-foreground">{row.label}</td>
                      {[row.base, row.kit, row.pro].map((val, i) => (
                        <td key={i} className="py-3 text-center">
                          {val ? (
                            <Check className="h-4 w-4 mx-auto text-primary" />
                          ) : (
                            <Minus className="h-4 w-4 mx-auto text-muted-foreground/40" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-14">
              <h2 className="text-3xl font-display tracking-widest mb-3">BUILT DIFFERENT</h2>
              <p className="text-muted-foreground font-body max-w-md mx-auto">
                Designed from the ground up for sport shooters who need reliability anywhere.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="bg-card border rounded-sm p-6 text-center space-y-3 hover:border-primary/50 transition-colors"
                >
                  <f.icon className="h-8 w-8 mx-auto text-primary" />
                  <h3 className="font-display text-sm tracking-wider">{f.title}</h3>
                  <p className="text-muted-foreground text-sm font-body">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-secondary/30 py-20">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              READY TO <span className="text-primary">DEPLOY</span>?
            </h2>
            <p className="text-muted-foreground font-body text-lg mb-8">
              Take your target practice anywhere. Compact, rugged, and ready.
            </p>
            <Button
              size="lg"
              onClick={() => document.getElementById("product")?.scrollIntoView({ behavior: "smooth" })}
              className="font-display tracking-wider text-base px-8"
            >
              SHOP THE LINE
            </Button>
          </div>
        </section>

        <footer className="border-t py-10 text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-primary/60" />
            <img src={slogan} alt="Born to Outperform" className="h-2.5 md:h-3 w-auto opacity-80" />
            <span className="h-px w-8 bg-primary/60" />
          </div>
          <p className="text-sm text-muted-foreground font-body">
            © {new Date().getFullYear()} NASHMADE. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
