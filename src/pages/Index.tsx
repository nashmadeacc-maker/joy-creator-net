import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Loader2, Wind, Shield, Box, Wrench, Target } from "lucide-react";
import { toast } from "sonner";

const features = [
  { icon: Wind, title: "Windproof", desc: "Stays put in harsh outdoor conditions" },
  { icon: Shield, title: "Anti-Fall", desc: "Engineered stability on any terrain" },
  { icon: Box, title: "All-in-One Box", desc: "Everything for target practice included" },
  { icon: Wrench, title: "Universal Mount", desc: "1×2 and 2×4 lumber grabbing points" },
  { icon: Target, title: "Modular Design", desc: "Adapt for various target types" },
];

const Index = () => {
  const [product, setProduct] = useState<ShopifyProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((s) => s.addItem);
  const isCartLoading = useCartStore((s) => s.isLoading);

  useEffect(() => {
    fetchProducts(1)
      .then((products) => setProduct(products[0] || null))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleAddToCart = async () => {
    if (!product) return;
    const variant = product.node.variants.edges[0]?.node;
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

  const image = product?.node.images.edges[0]?.node;
  const price = product?.node.priceRange.minVariantPrice;

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <Hero />

        {/* Media Banner */}
        <section className="w-full">
          <div className="relative w-full aspect-[21/9] sm:aspect-[21/8] max-h-[420px] bg-secondary/40 overflow-hidden">
            <img
              src="/banner-placeholder.jpg"
              alt="IRONBITE in action"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center text-center px-6 pointer-events-none">
              <div className="text-foreground/40">
                <p className="font-display text-sm tracking-[0.3em] uppercase">
                  Drop your photo or video here
                </p>
                <p className="text-xs font-body mt-1">
                  21:9 banner · replace /banner-placeholder.jpg or swap the src below
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Product Section */}
        <section id="product" className="container mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="aspect-square bg-secondary/30 rounded-sm overflow-hidden flex items-center justify-center">
              {loading ? (
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              ) : image ? (
                <img
                  src={image.url}
                  alt={image.altText || "IRONBITE"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Target className="h-24 w-24 text-muted-foreground" />
              )}
            </div>

            {/* Info */}
            <div className="space-y-6">
              <p className="text-primary font-display tracking-[0.2em] text-sm">NASHMADE</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold">IRONBITE</h2>
              <p className="text-muted-foreground text-lg font-body leading-relaxed">
                {product?.node.description ||
                  "Ultra-portable cardboard and metal target silhouette base. Windproof, anti-fall, and modular — everything you need for tactical target practice comes in one compact box. Features universal 1×2 and 2×4 lumber grabbing points."}
              </p>
              {price && (
                <p className="text-3xl font-display font-bold">
                  {price.currencyCode} {parseFloat(price.amount).toFixed(2)}
                </p>
              )}
              <Button
                size="lg"
                onClick={handleAddToCart}
                disabled={isCartLoading || !product}
                className="font-display tracking-wider text-base px-8"
              >
                {isCartLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    ADD TO CART — {price ? `$${parseFloat(price.amount).toFixed(2)}` : "$149.00"}
                  </>
                )}
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="bg-secondary/30 py-20">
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
        <section className="py-20">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              READY TO <span className="text-primary">DEPLOY</span>?
            </h2>
            <p className="text-muted-foreground font-body text-lg mb-8">
              Get the IRONBITE and take your target practice anywhere. Compact, rugged, and ready.
            </p>
            <Button
              size="lg"
              onClick={handleAddToCart}
              disabled={isCartLoading || !product}
              className="font-display tracking-wider text-base px-8"
            >
              {isCartLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  ORDER NOW
                </>
              )}
            </Button>
          </div>
        </section>

        <footer className="border-t py-8 text-center text-sm text-muted-foreground font-body">
          © {new Date().getFullYear()} NASHMADE. All rights reserved.
        </footer>
      </main>
    </div>
  );
};

export default Index;
