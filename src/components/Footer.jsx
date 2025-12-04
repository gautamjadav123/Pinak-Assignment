import React from "react";
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-lg font-bold">BrandName</h4>
            <p className="mt-2 text-sm text-slate-600">
              Crafting clean UI systems that scale. Built with React +
              TailwindCSS.
            </p>
          </div>

          <div>
            <h5 className="font-semibold">Quick Links</h5>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:underline">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:underline">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold">Contact</h5>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <PhoneIcon className="h-5 w-5" /> +91 99999 99999
              </li>
              <li className="flex items-center gap-2">
                <EnvelopeIcon className="h-5 w-5" /> hi@brandname.com
              </li>
              <li className="flex items-center gap-2">
                <MapPinIcon className="h-5 w-5" /> Indore, Madhya Pradesh
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} BrandName. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
