import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen w-full bg-background pb-20">
      {/* Header */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Coffee beans roasting dark */}
          <img
            src="https://pixabay.com/get/ga3c9c5ac89cec055f46a058db60debe915ab2031a2e92e32bd1281e343cea402ce7bf76aed07d186f118ad7aedb1b4131bac53185bebf58d4623310ca566c14c_1280.jpg"
            alt="Coffee beans close up"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/60 mix-blend-multiply z-10" />
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-center px-4"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6">Our Story</h1>
          <p className="text-xl text-white/90 font-serif max-w-2xl mx-auto">
            From a humble coffee cart to a community cornerstone.
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-20 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-card p-8 md:p-12 rounded-3xl shadow-xl border border-border">
          <div className="space-y-6">
            <h2 className="font-display text-3xl font-bold text-primary">The Beginning</h2>
            <div className="w-20 h-1 bg-accent rounded-full" />
            <div className="font-serif text-muted-foreground space-y-4 leading-relaxed text-lg">
              <p>
                Founded in 2024, Espresso & Essence began with a simple mission: to make specialty coffee approachable, sustainable, and deeply connected to its roots.
              </p>
              <p>
                Our founders, seasoned baristas with a shared passion for the craft, traveled to coffee farms across Ethiopia and Colombia. They saw firsthand the dedication required to produce a single perfect bean, and they vowed to honor that labor in every cup they served.
              </p>
              <p>
                What started as a small pop-up stall in the local farmers' market quickly grew. The aroma of our freshly roasted beans drew people in, but it was the warmth of our community that kept them coming back.
              </p>
            </div>
          </div>
          <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg">
             {/* Barista pouring latte art */}
            <img 
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1000" 
              alt="Barista crafting coffee" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mt-24 space-y-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-4xl font-bold text-primary mb-6">Our Process</h2>
            <p className="text-muted-foreground font-serif text-lg">
              We believe that great coffee is a collaboration between nature, the farmer, the roaster, and the barista.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Sourcing",
                desc: "We work directly with farmers to ensure fair wages and sustainable practices. Every bean has a story.",
                img: "https://images.unsplash.com/photo-1611162458324-a929a990a353?auto=format&fit=crop&q=80&w=600"
              },
              {
                title: "Roasting",
                desc: "Our master roaster carefully profiles each batch to highlight the unique characteristics of the origin.",
                img: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&q=80&w=600"
              },
              {
                title: "Brewing",
                desc: "Precision and patience. Whether it's espresso or pour-over, we treat brewing as an art form.",
                img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600"
              }
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group"
              >
                <div className="relative h-64 mb-6 overflow-hidden rounded-xl">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={step.img} 
                    alt={step.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-display text-2xl font-bold text-primary mb-2">{step.title}</h3>
                <p className="text-muted-foreground font-serif">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
