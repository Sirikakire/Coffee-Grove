import { Product } from "@shared/routes";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="group h-full overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-card rounded-xl flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          <div className="absolute top-4 right-4">
            <Badge variant="secondary" className="bg-background/90 backdrop-blur text-foreground font-semibold shadow-sm">
              {product.category}
            </Badge>
          </div>
        </div>
        
        <CardContent className="pt-6 flex-grow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-display text-xl font-bold text-primary group-hover:text-accent transition-colors">
              {product.name}
            </h3>
            <span className="font-sans font-bold text-accent text-lg">
              {formatter.format(product.price / 100)}
            </span>
          </div>
          <p className="text-muted-foreground text-sm font-serif leading-relaxed line-clamp-3">
            {product.description}
          </p>
        </CardContent>

        <CardFooter className="pb-6 pt-0">
          <div className="w-full h-1 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-accent w-0 group-hover:w-full transition-all duration-500 ease-in-out" />
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
