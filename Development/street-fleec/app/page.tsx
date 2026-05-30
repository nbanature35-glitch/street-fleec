"use client"; // This tells Next.js this page handles live interactive elements like a shopping cart!
import { useState } from "react";

// 1. Mock Product Database (Add your real items and prices here!)
const PRODUCTS = [
{
id: "sf-01",
name: "Heavyweight Box Fit Hoodie",
price: 350, // Price in your local currency
image: "⬛", // Using a placeholder symbol for now
description: "450GSM Ultra-heavy brushed cotton. Drop shoulder minimalist fit.",
},
{
id: "sf-02",
name: "Stealth Cargo Sweatpants",
price: 280,
image: "👖",
description: "Heavy fleece with utility hardware. Relaxed tapered silhouette.",
},
{
id: "sf-03",
name: "Culture Graphic Tee",
price: 180,
image: "👕",
description: "Vintage washed luxury cotton. High-density screen print.",
}
];

export default function Home() {
// 2. State to track items added to the cart
const [cart, setCart] = useState<{ id: string; name: string; price: number; quantity: number }[]>([]);

// Function to add an item to the shopping cart
const addToCart = (product: typeof PRODUCTS[0]) => {
setCart((prevCart) => {
const existing = prevCart.find((item) => item.id === product.id);
if (existing) {
return prevCart.map((item) =>
item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
);
}
return [...prevCart, { id: product.id, name: product.name, price: product.price, quantity: 1 }];
});
};

// 3. Automated Cost Calculation Logic
const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

// Free delivery incentive threshold (e.g., Free delivery on orders over 500)
const FREE_DELIVERY_THRESHOLD = 500;
const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;

return (
<main className="max-w-7xl mx-auto px-6 py-12">

{/* Hero Header */}
<div className="text-center space-y-3 mb-16">
<span className="inline-block bg-rose-600 text-white text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded">
001 / INITIAL DROP
</span>
<h1 className="text-5xl font-black tracking-tighter uppercase sm:text-6xl text-white">
The Catalog
</h1>
<p className="text-zinc-500 text-xs tracking-widest uppercase">
Premium Heavyweight Garments. Crafted for the Culture.
</p>
</div>

{/* Grid Layout: Left is Products, Right is the Interactive Cart Summary */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">

{/* Product Catalog Grid (Takes up 2 columns) */}
<div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
{PRODUCTS.map((product) => (
<div key={product.id} className="bg-zinc-900/50 border border-zinc-900 rounded-lg p-6 flex flex-col justify-between space-y-4">
<div className="bg-zinc-900 h-48 rounded flex items-center justify-center text-4xl">
{product.image}
</div>
<div>
<h3 className="text-lg font-bold text-white uppercase tracking-tight">{product.name}</h3>
<p className="text-zinc-400 text-xs mt-1 leading-relaxed">{product.description}</p>
</div>
<div className="flex items-center justify-between pt-2">
<span className="text-white font-mono font-bold">GHS {product.price}.00</span>
<button
onClick={() => addToCart(product)}
className="bg-white text-black text-[10px] font-black tracking-widest uppercase px-4 py-2 rounded hover:bg-zinc-200 transition-colors cursor-pointer"
>
Add To Drop
</button>
</div>
</div>
))}
</div>

{/* Dynamic Cost Calculator Box (Takes up 1 column) */}
<div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 space-y-6 lg:sticky lg:top-24">
<h2 className="text-md font-bold tracking-widest uppercase text-white pb-3 border-b border-zinc-800">
Order Summary ({totalItems})
</h2>

{totalItems === 0 ? (
<p className="text-zinc-500 text-xs italic py-4">Your drop selection is empty.</p>
) : (
<div className="space-y-4 max-h-48 overflow-y-auto pr-1">
{cart.map((item) => (
<div key={item.id} className="flex justify-between items-center text-xs text-zinc-300">
<div>
<span className="font-bold text-white">{item.quantity}x</span> {item.name}
</div>
<span className="font-mono">GHS {item.price * item.quantity}.00</span>
</div>
))}
</div>
)}

{/* Pricing Calculations */}
<div className="space-y-2 pt-4 border-t border-zinc-800 text-xs">
<div className="flex justify-between text-zinc-400">
<span>Subtotal</span>
<span className="font-mono text-zinc-200">GHS {subtotal}.00</span>
</div>

<div className="flex justify-between text-zinc-400">
<span>Delivery Fee</span>
{isFreeDelivery ? (
<span className="text-emerald-500 uppercase font-bold tracking-wider">Free Delivery</span>
) : (
<span className="font-mono text-zinc-200">Calculated on Bolt</span>
)}
</div>

{/* Free Delivery Progression Bar */}
{subtotal > 0 && !isFreeDelivery && (
<div className="pt-2">
<p className="text-[10px] text-zinc-500 lowercase tracking-wider mb-1">
add <span className="font-mono font-bold text-white">GHS {FREE_DELIVERY_THRESHOLD - subtotal}.00</span> more for free delivery
</p>
<div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
<div
className="bg-rose-600 h-full transition-all duration-300"
style={{ width: `${(subtotal / FREE_DELIVERY_THRESHOLD) * 100}%` }}
></div>
</div>
</div>
)}
</div>

{/* Order Total */}
<div className="flex justify-between items-center pt-2 font-bold text-white">
<span className="text-xs uppercase tracking-widest">Total</span>
<span className="text-lg font-mono">GHS {subtotal}.00</span>
</div>

<button
disabled={totalItems === 0}
className="w-full bg-rose-600 text-white disabled:bg-zinc-800 disabled:text-zinc-600 text-xs font-bold tracking-widest uppercase py-3 rounded transition-all hover:bg-rose-700 disabled:cursor-not-allowed cursor-pointer text-center block"
>
Request Secure Checkout
</button>
</div>

</div>
</main>
);
}