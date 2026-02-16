"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { NAV_LINKS, BUSINESS } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 text-neutral-700 hover:text-primary-600 transition-colors"
        aria-label="Open menu"
      >
        <Menu className="h-6 w-6" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-neutral-200">
              <span className="font-heading font-bold text-lg text-primary-700">
                {BUSINESS.name}
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-neutral-500 hover:text-neutral-700"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-4">
              {NAV_LINKS.map((link) => (
                <div key={link.href}>
                  {"children" in link && link.children ? (
                    <>
                      <button
                        onClick={() =>
                          setExpandedItem(
                            expandedItem === link.label ? null : link.label
                          )
                        }
                        className="flex items-center justify-between w-full px-6 py-3 text-lg text-neutral-700 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                      >
                        {link.label}
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${
                            expandedItem === link.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {expandedItem === link.label && (
                        <div className="bg-neutral-50">
                          <Link
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="block px-10 py-2.5 text-base text-neutral-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                          >
                            All Services
                          </Link>
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setIsOpen(false)}
                              className="block px-10 py-2.5 text-base text-neutral-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-6 py-3 text-lg text-neutral-700 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className="p-4 border-t border-neutral-200 space-y-3">
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg border-2 border-primary-600 text-primary-600 font-semibold hover:bg-primary-50 transition-colors"
              >
                <Phone className="h-5 w-5" />
                {BUSINESS.phone}
              </a>
              <Button href="/contact" className="w-full text-center">
                Get Free Quote
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
