// layout.tsx
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { ClerkProvider, UserButton } from "@clerk/nextjs";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Evently",
  description: "Evently is a platform for event management.",
  icons: {
    icon: "/assets/images/logo.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={poppins.variable}>
        <ClerkProvider>
          <header className="flex justify-between items-center p-4 border-b bg-white">
            <Link href="/" className="flex items-center">
              <Image
                src="/assets/images/logo.svg"
                alt="Evently Logo"
                width={32}
                height={32}
                className="mr-2"
              />
              <span className="text-xl font-bold">Evently</span>
            </Link>
            <nav className="hidden md:flex space-x-4">
              <Link href="/" className="hover:text-primary-500">
                Home
              </Link>
              <Link href="/create-event" className="hover:text-primary-500">
                Create Event
              </Link>
              <Link href="/my-profile" className="hover:text-primary-500">
                My Profile
              </Link>
            </nav>
            <div className="flex items-center">
              <UserButton afterSignOutUrl="/" />
            </div>
          </header>
          <main className="container mx-auto p-4">
            {children}
          </main>
          <footer className="border-t bg-gray-800 text-white p-4 text-center">
            <p>&copy; 2025 Evently. All rights reserved.</p>
          </footer>
        </ClerkProvider>
      </body>
    </html>
  );
}