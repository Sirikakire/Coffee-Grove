import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background p-4 text-center">
      <div className="bg-secondary/50 p-6 rounded-full mb-6">
        <AlertCircle className="h-16 w-16 text-primary/80" />
      </div>
      <h1 className="font-display text-5xl font-bold text-primary mb-4">404</h1>
      <h2 className="font-display text-2xl font-bold text-muted-foreground mb-6">Page Not Found</h2>
      <p className="text-muted-foreground font-serif max-w-md mb-8 leading-relaxed">
        It seems like the page you are looking for has been spilled... or never existed in the first place.
      </p>
      <Link href="/">
        <Button size="lg" className="rounded-full bg-accent hover:bg-accent/90">
          Return Home
        </Button>
      </Link>
    </div>
  );
}
