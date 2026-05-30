import Link from 'next/link';

export default function Navbar() {
return (
<nav className="fixed top-0 left-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 px-6 py-4">
<div className="max-w-7xl mx-auto flex items-center justify-between">
{/* Brand Logo */}
<Link href="/" className="text-xl font-black tracking-tighter uppercase text-white hover:opacity-80 transition-opacity">
Street Fleec
</Link>

{/* Navigation Elements */}
<div className="flex items-center space-x-6">
<Link href="/" className="text-xs font-medium tracking-widest uppercase text-zinc-400 hover:text-white transition-colors">
Shop
</Link>

{/* Cart Button Placeholder */}
<button className="relative text-xs font-bold tracking-widest uppercase text-white hover:opacity-80 transition-opacity cursor-pointer">
Cart (0)
</button>
</div>
</div>
</nav>
);
}