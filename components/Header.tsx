'use client';

import Link from "next/link";
import Image from "next/image"; // ✅ Import Next.js Image
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-15">
          
          {/* Left: Logo */}
          <Link href="/" className="flex items-center">
            <Image 
              src="/logo.jpg"  // ✅ Place logo.png in /public folder
              alt="SkillCaptain Logo"
              width={250}
              height={40}
              className="h-16 w-auto object-contain bg-white "
            />
          </Link>

          {/* Center: Navigation */}
          <nav className="hidden md:flex flex-1 justify-center items-center space-x-8">
            <a className="text-md font-bold hover:text-primary transition-colors cursor-pointer">About</a>
            <a className="text-md font-bold hover:text-primary transition-colors cursor-pointer">Past Events</a>
            <a className="text-md font-bold hover:text-primary transition-colors cursor-pointer">Projects</a>
            <a className="text-md font-bold hover:text-primary transition-colors cursor-pointer">Register</a>
          </nav>

          {/* Right: Register Button */}
          <Link
            href="https://skillcaptain.app/fe/login"
            target="_blank"
            className="px-6 py-3 rounded-lg bg-sky-400 text-black font-semibold shadow-lg hover:bg-white-300 transition"
          >
            Register Now
          </Link>
        </div>
      </div>
    </header>
  );
}
