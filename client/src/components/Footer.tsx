import { Coffee, Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="w-6 h-6 text-accent" />
              <span className="font-display text-2xl font-bold">Espresso & Essence</span>
            </div>
            <p className="text-primary-foreground/80 font-serif max-w-sm leading-relaxed">
              Crafting moments of clarity and warmth, one cup at a time. Ethically sourced, carefully roasted, and brewed with passion.
            </p>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-accent">Opening Hours</h4>
            <ul className="space-y-2 text-primary-foreground/80 text-sm">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span>7:00 AM - 7:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span>8:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>8:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-accent">Visit Us</h4>
            <address className="not-italic text-primary-foreground/80 text-sm space-y-2">
              <p>123 Roast Avenue</p>
              <p>Coffee District, NY 10012</p>
              <p className="mt-4 hover:text-accent transition-colors cursor-pointer">
                hello@espressoessence.com
              </p>
              <p>+1 (555) 123-4567</p>
            </address>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/60">
            © {new Date().getFullYear()} Espresso & Essence. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Instagram className="w-5 h-5 text-primary-foreground/60 hover:text-accent cursor-pointer transition-colors" />
            <Facebook className="w-5 h-5 text-primary-foreground/60 hover:text-accent cursor-pointer transition-colors" />
            <Twitter className="w-5 h-5 text-primary-foreground/60 hover:text-accent cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
}
