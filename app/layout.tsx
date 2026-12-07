import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "CYCLE HUB | Ride Better. Live Better.", description: "Discover your next ride at CYCLE HUB." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
