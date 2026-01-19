import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const categories = [
  "Tailored Pants",
  "Oxford Shirts",
  "Cashmere Sweaters",
  "Minimal Hoodies",
  "Classic Hats",
  "Structured Jackets",
];

const colorPalette = [
  "Black",
  "Ivory",
  "Navy",
  "Charcoal",
  "Olive (Seasonal)",
  "Burgundy (Seasonal)",
];

function ProductPage({ name, price, type, onAdd }) {
  return (
    <section className="max-w-5xl mx-auto px-6 py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="h-[420px] bg-stone-800 rounded-3xl" />
        <div>
          <span className="inline-block text-xs px-3 py-1 rounded-full bg-stone-800 mb-4">
            {type}
          </span>
          <h1 className="text-3xl font-semibold mb-4">{name}</h1>
          <p className="text-stone-400 mb-6">
            Timeless old-money essential designed for everyday wear. Built with
            premium materials and a refined silhouette.
          </p>

          <div className="mb-6">
            <p className="text-sm text-stone-400 mb-2">Size</p>
            <div className="flex gap-3">
              {['S','M','L','XL'].map(size => (
                <button key={size} className="px-4 py-2 rounded-xl bg-stone-900 border border-stone-700">
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <p className="text-sm text-stone-400 mb-2">Color</p>
            <div className="flex gap-3">
              {['Black','Ivory','Navy','Olive'].map(color => (
                <span key={color} className="px-4 py-2 rounded-xl bg-stone-900 border border-stone-700 text-sm">
                  {color}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-2xl font-semibold">${price}</span>
            <Button
              className="rounded-2xl px-8 py-6"
              onClick={() => onAdd({ name, price })}
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ name, price, type }) {
  return (
    <section className="max-w-5xl mx-auto px-6 py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="h-[420px] bg-stone-800 rounded-3xl" />
        <div>
          <span className="inline-block text-xs px-3 py-1 rounded-full bg-stone-800 mb-4">
            {type}
          </span>
          <h1 className="text-3xl font-semibold mb-4">{name}</h1>
          <p className="text-stone-400 mb-6">
            Timeless old-money essential designed for everyday wear. Built with
            premium materials and a refined silhouette.
          </p>

          <div className="mb-6">
            <p className="text-sm text-stone-400 mb-2">Size</p>
            <div className="flex gap-3">
              {['S','M','L','XL'].map(size => (
                <button key={size} className="px-4 py-2 rounded-xl bg-stone-900 border border-stone-700">
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <p className="text-sm text-stone-400 mb-2">Color</p>
            <div className="flex gap-3">
              {['Black','Ivory','Navy','Olive'].map(color => (
                <span key={color} className="px-4 py-2 rounded-xl bg-stone-900 border border-stone-700 text-sm">
                  {color}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-2xl font-semibold">${price}</span>
            <Button className="rounded-2xl px-8 py-6">Add to Cart</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ name, price, type }) {
  return (
    <Card className="bg-stone-900 border-stone-800 rounded-3xl">
      <CardContent className="p-6">
        <div className="h-56 bg-stone-800 rounded-2xl mb-6" />
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-medium">{name}</h3>
          <span className="text-xs px-3 py-1 rounded-full bg-stone-800">
            {type}
          </span>
        </div>
        <p className="text-stone-400 text-sm mb-4">Old-money inspired essential.</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold">${price}</span>
          <Button className="rounded-xl">View Product</Button>
        </div>
      </CardContent>
    </Card>
  );
}

import { useState } from "react";

function Cart({ items, onRemove }) {
  const subtotal = items.reduce((sum, item) => sum + Number(item.price), 0);
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + tax;

  return (
    <aside className="fixed right-6 bottom-6 w-80 bg-stone-900 border border-stone-800 rounded-3xl p-6 shadow-xl">
      <h3 className="text-lg font-semibold mb-4">Cart</h3>
      {items.length === 0 ? (
        <p className="text-stone-400 text-sm">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-stone-400">${item.price}</p>
              </div>
              <button
                onClick={() => onRemove(idx)}
                className="text-xs text-stone-400 hover:text-white"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="border-t border-stone-800 pt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>${subtotal}</span></div>
            <div className="flex justify-between text-stone-400"><span>Estimated Tax</span><span>${tax}</span></div>
            <div className="flex justify-between font-semibold"><span>Total</span><span>${total}</span></div>
          </div>
          <Button className="w-full rounded-xl">Secure Checkout</Button>
        </div>
      )}
    </aside>
  );
}({ items, onRemove }) {
  const subtotal = items.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <aside className="fixed right-6 bottom-6 w-80 bg-stone-900 border border-stone-800 rounded-3xl p-6 shadow-xl">
      <h3 className="text-lg font-semibold mb-4">Cart</h3>
      {items.length === 0 ? (
        <p className="text-stone-400 text-sm">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-stone-400">${item.price}</p>
              </div>
              <button
                onClick={() => onRemove(idx)}
                className="text-xs text-stone-400 hover:text-white"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="border-t border-stone-800 pt-4 flex justify-between text-sm">
            <span>Subtotal</span>
            <span>${subtotal}</span>
          </div>
          <Button className="w-full rounded-xl" onClick={() => alert('Proceeding to secure checkout (Stripe integration placeholder)')}>
            Secure Checkout
          </Button>
        </div>
      )}
    </aside>
  );
}

export default function ClothingBrandSite() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-serif">
      {(() => null)()}
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center py-28 px-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-semibold tracking-wide"
        >
          DB ESSENTIALS
        </motion.h1>
        <p className="mt-6 max-w-xl text-stone-400 text-lg">
          A curated marketplace blending old-money elegance with modern youth culture. Own designs and verified resale pieces — timeless, minimal, authentic.
        </p>
        <div className="mt-10 flex gap-4">
          <Button className="rounded-2xl px-8 py-6 text-base">Shop Collection</Button>
          <Button variant="outline" className="rounded-2xl px-8 py-6 text-base">
            How It’s Made
          </Button>
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 pb-28 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-10 text-center">DB Originals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-20">
          <ProductCard name="Minimal Hoodie" price="85" type="DB Original" />
          <ProductCard name="Tailored Wool Pants" price="110" type="DB Original" />
          <ProductCard name="Oxford Cotton Shirt" price="75" type="DB Original" />
          <ProductCard name="Merino Sweater" price="120" type="DB Original" />
          <ProductCard name="Classic DB Cap" price="45" type="DB Original" />
        </div>

        <h2 className="text-2xl font-semibold mb-10 text-center">DB Resale</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        <h2 className="text-2xl font-semibold mb-10 text-center">Shop by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
          { name: "Vintage Knit Sweater", price: "95", type: "Verified Resale" },
          { name: "Wool Trousers", price: "90", type: "Verified Resale" },
          { name: "Heavyweight Hoodie", price: "80", type: "Verified Resale" },
        ].map((item) => (
          <ProductCard key={item.name} {...item} />
        ))}((category) => (
            <Card key={category} className="bg-stone-900 border-stone-800 rounded-3xl">
              <CardContent className="p-6">
                <div className="h-52 bg-stone-800 rounded-2xl mb-6" />
                <h3 className="text-lg font-medium tracking-wide">{category}</h3>
                <p className="text-stone-400 text-sm mt-2">
                  Timeless silhouettes. Premium materials.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Dual Model */}
      <section className="px-6 pb-28 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-10 text-center">Two Ways to Shop</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-stone-900 rounded-3xl p-10">
            <h3 className="text-xl font-medium mb-4">DB Originals</h3>
            <p className="text-stone-400 leading-relaxed">
              Our in-house designs. Limited runs, premium fabrics, timeless fits.
              Designed to age well and never chase trends.
            </p>
          </div>
          <div className="bg-stone-900 rounded-3xl p-10">
            <h3 className="text-xl font-medium mb-4">DB Resale</h3>
            <p className="text-stone-400 leading-relaxed">
              Curated resale of elevated essentials. Every piece authenticated,
              condition-graded, and verified before shipping.
            </p>
          </div>
        </div>
      </section>

      {/* Color Philosophy */}
      <section className="bg-stone-900 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">Color Philosophy</h2>
          <p className="text-stone-400 text-lg leading-relaxed mb-8">
            Our core palette stays neutral and permanent. Seasonal colors are introduced
            carefully — never loud, never excessive.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {colorPalette.map((color) => (
              <span key={color} className="px-4 py-2 rounded-full bg-stone-800 text-sm">
                {color}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="bg-stone-900 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">Our Philosophy</h2>
          <p className="text-stone-400 text-lg leading-relaxed">
            We believe style should feel inherited, not invented. Our pieces blend
            classic tailoring with modern comfort — made to last, designed to age
            beautifully, and worn effortlessly by teens and young adults.
          </p>
        </div>
      </section>

      {/* Footer */}
      {/* Example Product Page */}
      {(() => {
        const [cart, setCart] = useState([]);
        const addToCart = (item) => setCart([...cart, item]);
        const removeFromCart = (idx) => setCart(cart.filter((_, i) => i !== idx));
        return (
          <>
            <ProductPage name="Minimal Hoodie" price="85" type="DB Original" onAdd={addToCart} />
            <Cart items={cart} onRemove={removeFromCart} />
          </>
        );
      })()}

      <footer className="py-10 text-center text-stone-500 text-sm">
        © 2026 Modern Heritage. All rights reserved.
      </footer>
    </div>
  );
}
