"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Phone } from "lucide-react";

const services = [
  { label: "Household Moving", href: "/household-moving" },
  { label: "Packing", href: "/packing" },
  { label: "Office Moving", href: "/office-moving" },
  { label: "Storage Services", href: "/storage-services" },
  { label: "Local Moving", href: "/local-moving" },
  { label: "Nationwide Moves", href: "/nationwide-moves" },
  { label: "International Moving", href: "/international-moving" },
];

const aboutLinks = [
  { label: "Locations", href: "/locations" },
  { label: "Testimonials", href: "/testimonials" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      {/* Top utility bar */}
      <div style={{ backgroundColor: "#1b2a4a" }} className="py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-white text-sm">
          <span className="flex items-center gap-2">
            <Phone size={14} />
            <a href="tel:4174616108" className="hover:text-yellow-300 transition-colors">
              (417) 461-6108
            </a>
          </span>
          <span>moorespackingandmoving@gmail.com</span>
        </div>
      </div>

      {/* Main nav */}
      <nav className="bg-white px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div
              style={{ backgroundColor: "#1b2a4a" }}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
            >
              M
            </div>
            <div>
              <div style={{ color: "#1b2a4a" }} className="font-bold text-lg leading-tight">
                Moore&apos;s Packing
              </div>
              <div style={{ color: "#1b2a4a" }} className="text-sm leading-tight">
                &amp; Moving
              </div>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-6">
            <Link href="/" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">
              Home
            </Link>

            {/* About dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <Link
                href="/about-us"
                className="flex items-center gap-1 text-gray-700 hover:text-blue-900 font-medium transition-colors"
              >
                About Us <ChevronDown size={16} />
              </Link>
              {aboutOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white shadow-lg border rounded-lg py-2 w-44 z-50">
                  {aboutLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-900 text-sm"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="flex items-center gap-1 text-gray-700 hover:text-blue-900 font-medium transition-colors">
                Services <ChevronDown size={16} />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white shadow-lg border rounded-lg py-2 w-52 z-50">
                  {services.map((svc) => (
                    <Link
                      key={svc.href}
                      href={svc.href}
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-900 text-sm"
                    >
                      {svc.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/careers" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">
              Careers
            </Link>
            <Link href="/contact-us" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">
              Contact Us
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/contact-us"
              style={{ backgroundColor: "#32373c" }}
              className="text-white px-5 py-2.5 rounded font-semibold hover:opacity-90 transition-opacity text-sm"
            >
              Get A Quote
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden text-gray-700"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="lg:hidden mt-3 pb-3 border-t pt-3">
            <div className="flex flex-col gap-2 px-2">
              <Link
                href="/"
                className="py-2 text-gray-700 hover:text-blue-900 font-medium"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>

              <button
                className="flex items-center justify-between py-2 text-gray-700 font-medium"
                onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
              >
                About Us <ChevronDown size={16} className={mobileAboutOpen ? "rotate-180" : ""} />
              </button>
              {mobileAboutOpen && (
                <div className="pl-4 flex flex-col gap-1">
                  <Link href="/about-us" className="py-1 text-gray-600 text-sm" onClick={() => setMobileOpen(false)}>About Us</Link>
                  {aboutLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="py-1 text-gray-600 text-sm" onClick={() => setMobileOpen(false)}>
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}

              <button
                className="flex items-center justify-between py-2 text-gray-700 font-medium"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              >
                Services <ChevronDown size={16} className={mobileServicesOpen ? "rotate-180" : ""} />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 flex flex-col gap-1">
                  {services.map((svc) => (
                    <Link key={svc.href} href={svc.href} className="py-1 text-gray-600 text-sm" onClick={() => setMobileOpen(false)}>
                      {svc.label}
                    </Link>
                  ))}
                </div>
              )}

              <Link href="/careers" className="py-2 text-gray-700 font-medium" onClick={() => setMobileOpen(false)}>
                Careers
              </Link>
              <Link href="/contact-us" className="py-2 text-gray-700 font-medium" onClick={() => setMobileOpen(false)}>
                Contact Us
              </Link>
              <Link
                href="/contact-us"
                style={{ backgroundColor: "#32373c" }}
                className="text-white px-4 py-2.5 rounded font-semibold text-center mt-2"
                onClick={() => setMobileOpen(false)}
              >
                Get A Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
