import type { Metadata } from "next";
import Link from "next/link";
import {
  Sprout,
  Shield,
  Home,
  Building2,
  ArrowRight,
  PhoneCall,
  Truck,
  CheckCircle,
} from "lucide-react";
import Hero from "@/components/sections/Hero";
import CTABanner from "@/components/sections/CTABanner";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import QuoteForm from "@/components/forms/QuoteForm";

export const metadata: Metadata = {
  title: "Weed Control Services",
  description:
    "Comprehensive weed removal and prevention services for residential and commercial properties in Gilbert, Chandler, Mesa, and the East Valley. Free estimates.",
};

const SERVICE_DETAILS = [
  {
    icon: Shield,
    title: "Weed Prevention (Pre-Emergent)",
    description:
      "Stop weeds before they start. Our pre-emergent herbicide applications create a barrier in the soil that prevents weed seeds from germinating, saving you time and money in the long run.",
    features: [
      "Prevents weeds from germinating",
      "Best applied in fall and late winter",
      "Long-lasting protection",
      "Cost-effective approach",
    ],
    href: "/services/weed-prevention",
  },
  {
    icon: Sprout,
    title: "Weed Removal (Post-Emergent)",
    description:
      "Already have weeds? Our post-emergent treatments eliminate existing weeds quickly and effectively, restoring your property to a clean, professional appearance.",
    features: [
      "Eliminates active weeds",
      "Fast-acting treatments",
      "Works on all common AZ weeds",
      "Safe for surrounding landscape",
    ],
    href: "/services/weed-removal",
  },
  {
    icon: Home,
    title: "Residential Services",
    description:
      "From single-family homes to vacant lots, HOA common areas, and apartment complexes — we keep residential properties of all sizes weed-free.",
    features: [
      "Homes & yards",
      "Vacant lots",
      "HOA common areas",
      "Apartment complexes",
    ],
    href: "/services/weed-removal",
  },
  {
    icon: Building2,
    title: "Commercial Services",
    description:
      "Keep your business property looking professional. We service commercial complexes, storage yards, and large lots with reliable, scheduled treatments.",
    features: [
      "Business complexes",
      "Storage yards",
      "Commercial lots",
      "Scheduled maintenance plans",
    ],
    href: "/services/weed-removal",
  },
];

const STEPS = [
  {
    icon: PhoneCall,
    step: "1",
    title: "Call for Free Estimate",
    description:
      "Contact us by phone or submit a quote request. We'll provide a no-obligation estimate for your property.",
  },
  {
    icon: Truck,
    step: "2",
    title: "We Treat Your Property",
    description:
      "Our licensed technicians arrive on time and apply the right treatment for your specific weed situation.",
  },
  {
    icon: CheckCircle,
    step: "3",
    title: "Enjoy a Weed-Free Space",
    description:
      "Sit back and enjoy a clean, weed-free property. We'll schedule follow-up treatments to keep it that way.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Hero
        title="Weed Control Services"
        subtitle="Comprehensive weed removal and prevention for residential and commercial properties across the East Valley."
        ctaText="Get Your Free Quote"
        ctaHref="/contact"
        size="short"
      />

      {/* Service Details */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title="What We Offer"
            subtitle="Professional weed control solutions tailored to your property"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICE_DETAILS.map((service) => (
              <Card key={service.title} hover className="flex flex-col">
                <div className="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-neutral-600 mb-4">{service.description}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-neutral-700"
                    >
                      <CheckCircle className="h-4 w-4 text-primary-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                >
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-24 bg-neutral-50">
        <Container>
          <SectionHeading
            title="How It Works"
            subtitle="Getting started is easy — three simple steps to a weed-free property"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STEPS.map((step) => (
              <div key={step.step} className="text-center">
                <div className="h-16 w-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-600">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-600">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Inline Quote Form */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="max-w-2xl mx-auto">
            <SectionHeading
              title="Request a Free Quote"
              subtitle="Tell us about your property and we'll provide a no-obligation estimate."
            />
            <div className="bg-neutral-50 rounded-xl p-6 sm:p-8 border border-neutral-200">
              <QuoteForm />
            </div>
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
