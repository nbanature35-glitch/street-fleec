export default function Footer() {
return (
<footer className="w-full bg-zinc-950 border-t border-zinc-900 px-6 py-12 mt-20">
<div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-zinc-500 text-xs">

{/* Brand Column */}
<div className="space-y-3">
<h3 className="text-white font-bold tracking-widest uppercase">Street Fleec</h3>
<p className="max-w-xs leading-relaxed">
Premium heavyweight garments crafted for the culture. Built from scratch, curated for longevity.
</p>
</div>

{/* Manual Fulfillment Process Notice */}
<div className="space-y-3">
<h3 className="text-white font-bold tracking-widest uppercase">Order & Delivery Policy</h3>
<p className="max-w-xs leading-relaxed">
Secure checkout generates an instant operational receipt via <span className="text-emerald-500 font-semibold">WhatsApp</span>. Deliveries are dispatched instantly across the city utilizing premium <span className="text-white font-semibold">Bolt Logistics</span> for real-time tracking.
</p>
</div>

{/* Legal & Copyright */}
<div className="space-y-3 md:text-right flex flex-col md:items-end justify-between">
<div>
<h3 className="text-white font-bold tracking-widest uppercase mb-2">Connect</h3>
<p className="text-zinc-400 hover:text-white transition-colors cursor-pointer">Instagram</p>
</div>
<p className="pt-4 md:pt-0 text-[10px] tracking-wider uppercase">
© {new Date().getFullYear()} STREET FLEEC. ALL RIGHTS RESERVED.
</p>
</div>

</div>
</footer>
);
}