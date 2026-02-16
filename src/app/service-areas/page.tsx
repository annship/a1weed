import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import Hero from "@/components/sections/Hero";
import CTABanner from "@/components/sections/CTABanner";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import { SERVICE_AREAS, BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "A-1 Weed Control serves Gilbert, Chandler, Mesa, Fountain Hills, Scottsdale, and surrounding East Valley communities. Licensed & insured. Free estimates.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <Hero
        title="Areas We Serve"
        subtitle="Professional weed control across the East Valley — from Gilbert to Scottsdale and everywhere in between."
        ctaText="Get Your Free Quote"
        ctaHref="/contact"
        size="short"
      />

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title="East Valley Service Areas"
            subtitle="We provide residential and commercial weed control across these communities"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_AREAS.map((area) => (
              <Card key={area.slug} hover>
                <div className="flex items-start gap-3 mb-3">
                  <MapPin className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />
                  <h3 className="text-lg font-semibold text-neutral-900">
                    {area.city}, {area.state}
                  </h3>
                </div>
                <p className="text-sm text-neutral-600 mb-4">
                  {area.description}
                </p>
                <Link
                  href={`/service-areas/${area.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                >
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 bg-neutral-50">
        <Container className="text-center">
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">
            Don&apos;t See Your Area?
          </h2>
          <p className="text-neutral-600 mb-6 max-w-lg mx-auto">
            We may still be able to help. Give us a call to check service
            availability in your area.
          </p>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="inline-flex items-center gap-2 text-lg font-semibold text-primary-600 hover:text-primary-700 transition-colors"
          >
            Call {BUSINESS.phone}
          </a>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
