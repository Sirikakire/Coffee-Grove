import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Products() {
  const { data: products, isLoading, error } = useProducts();

  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 animate-spin text-accent" />
          <p className="text-muted-foreground font-display text-lg animate-pulse">Brewing the menu...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-display font-bold text-destructive">Oops!</h2>
          <p className="text-muted-foreground">We couldn't load the menu. Please try again later.</p>
        </div>
      </div>
    );
  }

  // Filter products by category if needed, for now just displaying all
  const categories = ["All", "Hot Coffee", "Cold Coffee", "Pastries"];

  return (
    <div className="min-h-screen bg-background w-full pb-24">
      <div className="bg-primary py-20 text-center text-primary-foreground mb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>
        <div className="container relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl font-bold mb-4"
          >
            Our Menu
          </motion.h1>
          <p className="font-serif text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Discover our selection of handcrafted beverages and artisanal pastries.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        {/* Simple category pills (visual only for MVP) */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat, i) => (
            <button
              key={cat}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                i === 0 
                  ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25" 
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-muted-foreground font-serif">
            <p className="text-xl">Our menu is currently being updated. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}
