import type { Metadata } from "next";
import { CheckCircle, Calendar } from "lucide-react";
import Hero from "@/components/sections/Hero";
import CTABanner from "@/components/sections/CTABanner";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import QuoteForm from "@/components/forms/QuoteForm";

export const metadata: Metadata = {
  title: "Weed Prevention Services",
  description:
    "Pre-emergent weed prevention in Gilbert, Chandler, Mesa & the East Valley. Stop weeds before they grow with professional treatments. Free estimates.",
};

const BENEFITS = [
  "Prevents weed seeds from germinating in the first place",
  "Long-lasting protection — one application covers an entire growing season",
  "More cost-effective than repeated weed removal treatments",
  "Creates a barrier in the soil without harming existing plants",
  "Ideal for gravel, rock, and decomposed granite landscapes",
  "Significantly reduces ongoing maintenance needs",
];

const SEASONS = [
  {
    title: "Fall Application",
    timing: "September — October",
    description:
      "Targets winter annual weeds like London Rocket, Russian Thistle, and Filaree that germinate with fall rains. This is the most critical treatment for Arizona properties.",
  },
  {
    title: "Late Winter Application",
    timing: "February — March",
    description:
      "Prevents summer annual weeds like Spurge, Puncture Vine, and Pigweed from taking over during the hot months. Applied before soil temperatures rise.",
  },
];

const AFTER_TREATMENT_NOTES = [
  "Keep pets and children off treated areas until application has dried, usually 1-2 hours.",
  "Light watering after treatment may be recommended to activate the pre-emergent barrier if rain is not expected.",
  "Avoid disturbing the top layer of soil after treatment so the protective barrier stays effective.",
];

export default function WeedPreventionPage() {
  return (
    <>
      <Hero
        title="Weed Prevention Services"
        subtitle="Stop weeds before they start with professional pre-emergent herbicide treatments timed for Arizona's growing seasons."
        ctaText="Get Your Free Quote"
        ctaHref="/contact"
        size="short"
      />

      {/* What is Pre-Emergent */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl mx-auto">
            <SectionHeading title="What is Pre-Emergent Weed Control?" />
            <div className="space-y-4 text-neutral-600">
              <p>
                Pre-emergent herbicides work by creating an invisible barrier in
                the top layer of soil. When weed seeds attempt to germinate,
                the herbicide prevents their roots from developing — stopping
                weeds before they ever break the surface.
              </p>
              <p>
                This proactive approach is the most cost-effective way to
                manage weeds on your property. Instead of constantly battling
                weeds after they appear, pre-emergent treatments prevent the
                problem entirely. Most properties need just two applications
                per year for excellent results.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* When to Apply */}
      <section className="py-16 sm:py-24 bg-neutral-50">
        <Container>
          <SectionHeading
            title="When to Apply in Arizona"
            subtitle="Timing is critical for effective weed prevention in the desert"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {SEASONS.map((season) => (
              <Card key={season.title}>
                <div className="flex items-center gap-3 mb-3">
                  <Calendar className="h-5 w-5 text-primary-600" />
                  <h3 className="text-lg font-semibold text-neutral-900">
                    {season.title}
                  </h3>
                </div>
                <p className="text-sm font-medium text-accent-600 mb-3">
                  {season.timing}
                </p>
                <p className="text-sm text-neutral-600">{season.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title="Benefits of Weed Prevention"
            subtitle="Why prevention is smarter than cure"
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

      <section className="py-16 sm:py-24 bg-neutral-50">
        <Container>
          <div className="max-w-3xl mx-auto">
            <SectionHeading
              title="After Your Treatment"
              subtitle="Follow these best practices to keep the preventive barrier working"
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
              title="Schedule Your Pre-Emergent Treatment"
              subtitle="Don't wait for weeds to appear. Get ahead of the problem with a preventive treatment plan."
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
