import React, { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-[90vw] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <a href="#" className="text-2xl font-bold text-slate-900">
              BrandName
            </a>
            <p className="hidden sm:block text-sm text-slate-500">
              Modern UI Kit
            </p>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm hover:text-slate-900">
              Home
            </a>
            <a href="#services" className="text-sm hover:text-slate-900">
              Services
            </a>
            <a href="#contact" className="text-sm hover:text-slate-900">
              Contact
            </a>
            <a href="#" className="text-sm hover:text-slate-900">
              About
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden md:inline-flex btn bg-teal-500 text-white hover:bg-teal-600"
            >
              Get Started
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-400"
            >
              {open ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a
              href="#"
              className="block px-3 py-2 rounded-md text-base font-medium"
            >
              Home
            </a>
            <a
              href="#services"
              className="block px-3 py-2 rounded-md text-base font-medium"
            >
              Services
            </a>
            <a
              href="#contact"
              className="block px-3 py-2 rounded-md text-base font-medium"
            >
              Contact
            </a>
            <a
              href="#"
              className="block px-3 py-2 rounded-md text-base font-medium"
            >
              About
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
