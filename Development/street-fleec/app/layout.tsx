import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
title: "Street Fleec | Premium Streetwear",
description: "Premium Heavyweight Garments. Crafted for the Culture.",
};

export default function RootLayout({
children,
}: Readonly<{
children: React.ReactNode;
}>) {
return (
<html lang="en">
<body className="antialiased bg-zinc-950 text-zinc-50 flex flex-col min-h-screen">
{/* Persistent Fixed Top Navigation Header */}
<Navbar />

{/* Main Content Wrapper (Pushed down so Navbar doesn't cover it) */}
<div className="pt-20 flex-grow">
{children}
</div>

{/* Persistent Bottom Footer with Logistics Info */}
<Footer />
</body>
</html>
);
}