import type { Metadata } from "next";
import { CheckCircle } from "lucide-react";
import Hero from "@/components/sections/Hero";
import CTABanner from "@/components/sections/CTABanner";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import QuoteForm from "@/components/forms/QuoteForm";

export const metadata: Metadata = {
  title: "Weed Removal Services",
  description:
    "Professional post-emergent weed removal in Gilbert, Chandler, Mesa & the East Valley. Eliminate existing weeds quickly and effectively. Free estimates.",
};

const BENEFITS = [
  "Fast-acting treatments that eliminate weeds within days",
  "Effective on all common Arizona weed species",
  "Safe for surrounding landscape and hardscape",
  "Works on gravel, rock, dirt, and decomposed granite areas",
  "Available for properties of any size",
  "Environmentally responsible herbicide selection",
];

const WEED_TYPES = [
  "Bermuda Grass",
  "Spurge",
  "Puncture Vine (Goathead)",
  "London Rocket",
  "Russian Thistle (Tumbleweed)",
  "Foxtail",
  "Pigweed",
  "Purslane",
];

const AFTER_TREATMENT_NOTES = [
  "Keep pets and children off treated areas until the spray has dried (typically 1-2 hours).",
  "Avoid watering treated weeds for at least 24 hours so the herbicide can absorb effectively.",
  "Most weeds begin to yellow and decline within 3-7 days depending on species and weather.",
];

export default function WeedRemovalPage() {
  return (
    <>
      <Hero
        title="Weed Removal Services"
        subtitle="Professional post-emergent herbicide treatments that eliminate existing weeds quickly and restore your property."
        ctaText="Get Your Free Quote"
        ctaHref="/contact"
        size="short"
      />

      {/* What is Post-Emergent */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl mx-auto">
            <SectionHeading title="What is Post-Emergent Weed Control?" />
            <div className="space-y-4 text-neutral-600">
              <p>
                Post-emergent herbicides are designed to eliminate weeds that are
                already growing and visible on your property. Unlike preventive
                treatments, these target active weeds — killing them at the root
                so they don&apos;t grow back.
              </p>
              <p>
                Our licensed technicians identify the weed species on your
                property and select the most effective herbicide for the job. We
                use professional-grade products that are far more effective than
                over-the-counter solutions, while still being safe for your
                family and pets after the application dries.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="py-16 sm:py-24 bg-neutral-50">
        <Container>
          <SectionHeading
            title="Benefits of Professional Weed Removal"
            subtitle="Why choose A-1 Weed Control for your weed removal needs"
          />
          <div className="max-w-2xl mx-auto">
            <ul className="space-y-4">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
                  <span className="text-neutral-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Common Weeds */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title="Common Arizona Weeds We Treat"
            subtitle="Our treatments are effective against all common desert weeds"
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {WEED_TYPES.map((weed) => (
              <div
                key={weed}
                className="bg-neutral-50 rounded-lg px-4 py-3 text-center text-sm font-medium text-neutral-700 border border-neutral-200"
              >
                {weed}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-neutral-50">
        <Container>
          <div className="max-w-3xl mx-auto">
            <SectionHeading
              title="After Your Treatment"
              subtitle="Simple steps to maximize results and keep your family and pets safe"
            />
            <Card>
              <ul className="space-y-3">
                {AFTER_TREATMENT_NOTES.map((note) => (
                  <li key={note} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
                    <span className="text-neutral-700">{note}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Container>
      </section>

      {/* Quote Form */}
      <section className="py-16 sm:py-24 bg-neutral-50">
        <Container>
          <div className="max-w-2xl mx-auto">
            <SectionHeading
              title="Get a Free Weed Removal Quote"
              subtitle="Tell us about your weed problem and we'll provide a fast, free estimate."
            />
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-neutral-200">
              <QuoteForm />
            </div>
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
