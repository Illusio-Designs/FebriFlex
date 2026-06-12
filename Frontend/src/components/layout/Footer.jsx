import Link from "next/link";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { COMPANY, NAV } from "@/config/site";
import Container from "@/components/ui/Container";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-immersive text-white">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo tone="dark" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              {COMPANY.tagline}. Morbi-based manufacturer & trader of recycled
              plastics, granules and industrial chemicals.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-eco-300">
              Navigate
            </h4>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-eco-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-eco-300">
              Divisions
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>Plastic Recycling & Granules</li>
              <li>Washed Plastic Material</li>
              <li>Food-Grade PET Products</li>
              <li>Chemical Trading</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-eco-300">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-0.5 h-4 w-4 shrink-0 text-eco-500" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="h-4 w-4 shrink-0 text-eco-500" />
                <a href={`tel:${COMPANY.phone}`} className="hover:text-eco-300">{COMPANY.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="h-4 w-4 shrink-0 text-eco-500" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-eco-300">{COMPANY.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="h-4 w-4 shrink-0 text-eco-500" />
                <a
                  href={`https://wa.me/${COMPANY.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-eco-300"
                >
                  WhatsApp Chat
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p>{COMPANY.location}</p>
        </div>
      </Container>
    </footer>
  );
}
