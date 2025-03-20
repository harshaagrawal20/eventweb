"use client";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import NavItems from "./NavItems";

const MobileNav = () => {
  return (
    <nav className="md:hidden">
      <Sheet>
        {/* Mobile Menu Button */}
        <SheetTrigger>
          <Image 
            src="/assets/icons/menu.svg"
            alt="menu"
            width={28}
            height={28}
            className="cursor-pointer"
          />
        </SheetTrigger>

        {/* Mobile Drawer */}
        <SheetContent side="left" className="w-64 bg-white p-6">
          {/* Logo */}
          <Image 
            src="/assets/images/logo.svg"
            alt="logo"
            width={128}
            height={38}
          />
          <Separator className="my-4 border-gray-200" />

          {/* Navigation Links */}
          <NavItems />
        </SheetContent>
      </Sheet>
    </nav>
  );
};

export default MobileNav;
