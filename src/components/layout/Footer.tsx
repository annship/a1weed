import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Youtube } from "lucide-react";
import { BUSINESS, NAV_LINKS, SERVICE_AREAS } from "@/lib/constants";
import Container from "@/components/ui/Container";

function YelpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.14 11.26c-.15.07-.36.04-.48-.07l-4.47-4.07c-.25-.23-.17-.62.08-.78.83-.55 3.42-2.05 4.38-2.5.28-.13.6.05.65.36l.56 6.56c.02.25-.13.47-.36.54l-.36-.04z" />
      <path d="M11.58 13.47c-.08-.15-.04-.36.09-.47l5.09-3.53c.28-.19.63.01.68.32.17.99.38 3.9.38 5 0 .31-.27.55-.57.5l-5.27-.92c-.2-.04-.36-.2-.4-.4v-.5z" />
      <path d="M10.34 14.36c.08-.15.26-.23.43-.2l5.3.92c.31.05.42.42.21.64-.68.71-2.86 2.8-3.68 3.5-.24.2-.58.1-.7-.18l-1.75-4.18c-.1-.2-.04-.42.12-.54l.07.04z" />
      <path d="M8.83 13.55c.17.02.3.15.33.32l.83 5.34c.05.31-.25.55-.53.44-.92-.35-3.57-1.45-4.47-1.93-.26-.14-.28-.5-.04-.68l3.38-3.53c.15-.15.34-.2.5-.16v.2z" />
      <path d="M9.17 12.29c-.1.14-.28.2-.45.15L3.75 11.1c-.3-.08-.35-.46-.09-.63.85-.55 3.3-2.04 4.28-2.54.28-.14.6.04.66.35l.67 3.47c.04.2-.03.4-.17.52l.07.02z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-primary-100">
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-heading font-bold text-xl text-white"
            >
              A-1 Weed Control
            </Link>
            <p className="mt-3 text-sm text-primary-200">
              Family-owned and operated weed control serving the East Valley for
              over {BUSINESS.yearsInBusiness} years. Licensed, insured, and
              trusted.
            </p>
            <p className="mt-3 text-xs text-primary-300">
              AZ License #{BUSINESS.license}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-200 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">
              Service Areas
            </h3>
            <ul className="space-y-2">
              {SERVICE_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/service-areas/${area.slug}`}
                    className="text-sm text-primary-200 hover:text-white transition-colors"
                  >
                    {area.city}, {area.state}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">
              Contact
            </h3>
            <address className="not-italic space-y-3">
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="flex items-center gap-2 text-sm text-primary-200 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0" />
                {BUSINESS.phone}
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-2 text-sm text-primary-200 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {BUSINESS.email}
              </a>
              <div className="flex items-start gap-2 text-sm text-primary-200">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                <span>
                  {BUSINESS.address.street}
                  <br />
                  {BUSINESS.address.city}, {BUSINESS.address.state}{" "}
                  {BUSINESS.address.zip}
                </span>
              </div>
            </address>

            <div className="mt-6 flex items-center gap-4">
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-300 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.social.yelp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-300 hover:text-white transition-colors"
                aria-label="Yelp"
              >
                <YelpIcon className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-300 hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-primary-900">
        <Container className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-400">
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights
            reserved.
          </p>
          <p className="text-xs text-primary-400">
            Serving Gilbert, Chandler, Mesa, Fountain Hills, Scottsdale &amp;
            surrounding areas
          </p>
        </Container>
      </div>
    </footer>
  );
}
