import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <section id="products" className="container mx-auto px-4 py-16">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-border" />
            <h2 className="text-3xl font-display tracking-widest">PRODUCTS</h2>
            <div className="h-px flex-1 bg-border" />
          </div>
          <ProductGrid />
        </section>
        <footer className="border-t py-8 text-center text-sm text-muted-foreground font-body">
          © {new Date().getFullYear()} Tactical Supply. All rights reserved.
        </footer>
      </main>
    </div>
  );
};

export default Index;
