import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Coffee } from "lucide-react";

export default function Login() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-primary blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-accent blur-3xl" />
      </div>

      <Card className="w-full max-w-md mx-4 shadow-2xl border-none bg-background/80 backdrop-blur-lg">
        <CardHeader className="text-center space-y-4 pb-8">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-lg">
            <Coffee className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <CardTitle className="font-display text-3xl font-bold text-primary">Welcome Back</CardTitle>
            <CardDescription className="text-base font-serif">
              Sign in to your Espresso & Essence account to access exclusive offers and rewards.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            onClick={handleLogin}
            size="lg" 
            className="w-full text-lg font-semibold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all h-14"
          >
            Continue with Replit Auth
          </Button>
        </CardContent>
        <CardFooter className="justify-center border-t border-border/50 pt-6">
          <p className="text-xs text-muted-foreground text-center max-w-xs">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
