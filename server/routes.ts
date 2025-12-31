import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Replit Auth
  await setupAuth(app);
  registerAuthRoutes(app);

  // Seed database
  await seedDatabase();

  // Product routes
  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  return httpServer;
}

export async function seedDatabase() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    const coffeeProducts = [
      {
        name: "Classic Espresso",
        description: "Rich and bold, our signature espresso shot.",
        price: 350,
        imageUrl: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&q=80&w=800",
        category: "coffee"
      },
      {
        name: "Cafe Latte",
        description: "Espresso with steamed milk and a light layer of foam.",
        price: 450,
        imageUrl: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800",
        category: "coffee"
      },
      {
        name: "Americano",
        description: "Espresso diluted with hot water for a smooth taste.",
        price: 300,
        imageUrl: "https://images.unsplash.com/photo-1551030173-122faddeb8ac?auto=format&fit=crop&q=80&w=800",
        category: "coffee"
      },
      {
        name: "Cappuccino",
        description: "Espresso with equal parts steamed milk and foam.",
        price: 450,
        imageUrl: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=800",
        category: "coffee"
      },
      {
        name: "Mocha",
        description: "Espresso with chocolate and steamed milk.",
        price: 500,
        imageUrl: "https://images.unsplash.com/photo-1596078061225-b873a0a38779?auto=format&fit=crop&q=80&w=800",
        category: "coffee"
      }
    ];

    for (const product of coffeeProducts) {
      await storage.createProduct(product);
    }
    console.log("Seeded database with products");
  }
}
