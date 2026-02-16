import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Hero from "@/components/sections/Hero";
import Container from "@/components/ui/Container";
import QuoteForm from "@/components/forms/QuoteForm";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us | Get a Free Quote",
  description: `Contact A-1 Weed Control for a free weed removal or prevention estimate. Call ${BUSINESS.phone} or submit a quote request online. Serving the East Valley.`,
};

const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Phone",
    value: BUSINESS.phone,
    href: `tel:${BUSINESS.phoneTel}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: BUSINESS.email,
    href: `mailto:${BUSINESS.email}`,
  },
  {
    icon: MapPin,
    label: "Address",
    value: `${BUSINESS.address.street}, ${BUSINESS.address.city}, ${BUSINESS.address.state} ${BUSINESS.address.zip}`,
    href: `https://maps.google.com/?q=${encodeURIComponent(`${BUSINESS.address.street}, ${BUSINESS.address.city}, ${BUSINESS.address.state} ${BUSINESS.address.zip}`)}`,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Monday – Saturday: 7:00 AM – 5:00 PM",
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact Us"
        subtitle="Get your free weed control quote today. We typically respond within 1 business day."
        size="short"
      />

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                Get in Touch
              </h2>
              <div className="space-y-6 mb-10">
                {CONTACT_INFO.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-neutral-500 mb-0.5">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-neutral-900 font-medium hover:text-primary-600 transition-colors"
                          target={
                            item.label === "Address" ? "_blank" : undefined
                          }
                          rel={
                            item.label === "Address"
                              ? "noopener noreferrer"
                              : undefined
                          }
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-neutral-900 font-medium">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className="rounded-xl overflow-hidden border border-neutral-200 h-64 lg:h-80 bg-neutral-100">
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(`${BUSINESS.address.street}, ${BUSINESS.address.city}, ${BUSINESS.address.state} ${BUSINESS.address.zip}`)}&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="A-1 Weed Control location"
                />
              </div>
            </div>

            {/* Quote Form */}
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                Request a Free Quote
              </h2>
              <div className="bg-neutral-50 rounded-xl p-6 sm:p-8 border border-neutral-200">
                <QuoteForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
