import Link from "next/link";
import { Phone, Mail, MapPin, Facebook } from "lucide-react";

const usefulLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Locations", href: "/locations" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Careers", href: "/careers" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact-us" },
];

const serviceLinks = [
  { label: "Household Moving", href: "/household-moving" },
  { label: "Packing", href: "/packing" },
  { label: "Office Moving", href: "/office-moving" },
  { label: "Storage Services", href: "/storage-services" },
  { label: "Local Moving", href: "/local-moving" },
  { label: "Nationwide Moves", href: "/nationwide-moves" },
  { label: "International Moving", href: "/international-moving" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#1b2a4a" }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-bold text-lg" style={{ color: "#1b2a4a" }}>
                M
              </div>
              <div>
                <div className="font-bold text-lg leading-tight">Moore&apos;s Packing</div>
                <div className="text-sm text-blue-200 leading-tight">&amp; Moving</div>
              </div>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed mb-5">
              At Moore&apos;s Packing &amp; Moving, our mission is to provide excellent moving services while ensuring a smooth and stress-free experience for every client.
            </p>
            <a
              href="https://www.facebook.com/springfieldmovers"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded transition-colors"
            >
              <Facebook size={16} />
              <span className="text-sm">Facebook</span>
            </a>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 border-b border-blue-400 pb-2">Useful Links</h3>
            <ul className="space-y-2">
              {usefulLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-blue-100 hover:text-white text-sm transition-colors flex items-center gap-2"
                  >
                    <span className="text-yellow-400">›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-bold text-lg mb-4 border-b border-blue-400 pb-2">Our Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-blue-100 hover:text-white text-sm transition-colors flex items-center gap-2"
                  >
                    <span className="text-yellow-400">›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="font-bold text-lg mb-4 border-b border-blue-400 pb-2">Contact Us</h3>
            <p className="text-blue-100 text-sm mb-4">Get in Touch with Moore&apos;s Packing &amp; Moving.</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-blue-100">
                <MapPin size={16} className="text-yellow-400 mt-0.5 flex-shrink-0" />
                <span>2215 N Burton Ave, Springfield MO 65803</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-blue-100">
                <MapPin size={16} className="text-yellow-400 mt-0.5 flex-shrink-0" />
                <span>7857 Lawrence 1105 Mt Vernon, MO 65712</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-blue-100">
                <Mail size={16} className="text-yellow-400 flex-shrink-0" />
                <a href="mailto:moorespackingandmoving@gmail.com" className="hover:text-white transition-colors break-all">
                  moorespackingandmoving@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-blue-100">
                <Phone size={16} className="text-yellow-400 flex-shrink-0" />
                <a href="tel:4174616108" className="hover:text-white transition-colors font-semibold">
                  (417) 461-6108
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div style={{ backgroundColor: "#142038" }} className="py-4 text-center">
        <p className="text-blue-200 text-sm">
          © {new Date().getFullYear()} Moore&apos;s Packing &amp; Moving. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
