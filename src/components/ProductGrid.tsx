import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Loader2, PackageOpen } from "lucide-react";
import { toast } from "sonner";

export const ProductGrid = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((s) => s.addItem);
  const isCartLoading = useCartStore((s) => s.isLoading);

  useEffect(() => {
    fetchProducts(20)
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleAddToCart = async (product: ShopifyProduct, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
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

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <PackageOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-2xl font-display mb-2">No Products Found</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          The store doesn't have any products yet. Tell the chat what products you'd like to add and their prices!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => {
        const image = product.node.images.edges[0]?.node;
        const price = product.node.priceRange.minVariantPrice;

        return (
          <Link
            key={product.node.id}
            to={`/product/${product.node.handle}`}
            className="group bg-card border rounded-sm overflow-hidden hover:border-primary/50 transition-all duration-300"
          >
            <div className="aspect-square bg-muted overflow-hidden">
              {image ? (
                <img
                  src={image.url}
                  alt={image.altText || product.node.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <PackageOpen className="h-12 w-12 text-muted-foreground" />
                </div>
              )}
            </div>
            <div className="p-4 space-y-3">
              <h3 className="font-display text-lg truncate">{product.node.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{product.node.description}</p>
              <div className="flex items-center justify-between pt-2">
                <span className="text-primary font-bold text-lg">
                  {price.currencyCode} {parseFloat(price.amount).toFixed(2)}
                </span>
                <Button
                  size="sm"
                  onClick={(e) => handleAddToCart(product, e)}
                  disabled={isCartLoading}
                  className="font-display tracking-wider text-xs"
                >
                  {isCartLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><ShoppingCart className="h-4 w-4 mr-1" />Add</>}
                </Button>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};
