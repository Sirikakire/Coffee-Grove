import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Star, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Coffee shop interior warm lighting */}
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=2000"
            alt="Warm coffee shop atmosphere"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background z-10" />
        </div>

        {/* Content */}
        <div className="container relative z-20 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent-foreground backdrop-blur-sm border border-accent/30 text-sm font-medium tracking-wide uppercase">
              Est. 2024
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white text-shadow-lg tracking-tight leading-tight">
              Brewing <span className="text-accent italic font-serif">Life</span> Into <br/> Every Cup.
            </h1>
            <p className="text-lg md:text-xl text-gray-200 font-serif max-w-2xl mx-auto leading-relaxed">
              Experience the art of coffee in a space designed for connection. 
              Sustainably sourced beans, roasted to perfection, and poured with passion.
            </p>
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/products">
                <Button size="lg" className="rounded-full px-8 py-6 text-lg bg-accent hover:bg-accent/90 text-white border-none shadow-xl hover:shadow-accent/25 transition-all">
                  View Menu
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="rounded-full px-8 py-6 text-lg bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm transition-all">
                  Our Story
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary mx-auto flex items-center justify-center text-primary">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-bold">Premium Quality</h3>
              <p className="text-muted-foreground font-serif">
                We source only the top 1% of Arabica beans from sustainable farms across the globe.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary mx-auto flex items-center justify-center text-primary">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-bold">Roasted Fresh</h3>
              <p className="text-muted-foreground font-serif">
                Small batch roasting daily ensures that every cup captures the peak flavor profile.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary mx-auto flex items-center justify-center text-primary">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-bold">Local Community</h3>
              <p className="text-muted-foreground font-serif">
                More than a coffee shop, we are a gathering place for the neighborhood to connect.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured CTA */}
      {/* <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden"> */}
      {/*   <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div> */}
      {/*   <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12"> */}
      {/*     <div className="max-w-xl space-y-6"> */}
      {/*       <h2 className="font-display text-4xl md:text-5xl font-bold text-white"> */}
      {/*         Try Our Signature <span className="text-accent">Nitro Cold Brew</span> */}
      {/*       </h2> */}
      {/*       <p className="text-primary-foreground/80 text-lg font-serif leading-relaxed"> */}
      {/*         Steeped for 24 hours and infused with nitrogen for a creamy, stout-like texture without the bitterness. It's the perfect pick-me-up. */}
      {/*       </p> */}
      {/*       <Link href="/products"> */}
      {/*         <Button size="lg" className="rounded-full px-8 bg-white text-primary hover:bg-gray-100 font-semibold mt-4"> */}
      {/*           Explore The Menu <ArrowRight className="ml-2 w-4 h-4" /> */}
      {/*         </Button> */}
      {/*       </Link> */}
      {/*     </div> */}
      {/*     <div className="relative"> */}
      {/*       {/* Nitro cold brew glass */} */}
      {/*       <img  */}
      {/*         src="https://pixabay.com/get/g8c9bc30b7082d3f41b72ed99d5dd2b30add59d00ffca9c46f71ecbbaf8aa3d5d5d90fc2f612b9fea1f44e7e7c5818ea8d4712e8ff0c3b766c068c265d206b1d1_1280.jpg" */}
      {/*         alt="Nitro Cold Brew" */}
      {/*         className="rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-white/10 w-full max-w-sm mx-auto" */}
      {/*       /> */}
      {/*     </div> */}
      {/*   </div> */}
      {/* </section> */}
    </div>
  );
}
