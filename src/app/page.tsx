import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ServicesOverview from "@/components/sections/ServicesOverview";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import ServiceAreas from "@/components/sections/ServiceAreas";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import QuoteForm from "@/components/forms/QuoteForm";
import { CheckCircle } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import JsonLd from "@/components/seo/JsonLd";
import { generateFAQSchema } from "@/components/seo/schemas";

export default function Home() {
  return (
    <>
      <JsonLd data={generateFAQSchema()} />
      <Hero
        title="Professional Weed Control for the East Valley"
        subtitle={`Family-owned and trusted by Gilbert homeowners and businesses for over ${BUSINESS.yearsInBusiness} years. Licensed, insured, and committed to keeping your property weed-free.`}
        ctaText="Get Your Free Quote"
        ctaHref="/contact"
        secondaryCtaText={`Call ${BUSINESS.phone}`}
        secondaryCtaHref={`tel:${BUSINESS.phoneTel}`}
      />
      <TrustBar />
      <ServicesOverview />
      <WhyChooseUs />
      <Testimonials />
      <ServiceAreas />

      {/* Inline Quote Form Section */}
      <section className="py-16 sm:py-24 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                title="Get Your Free Quote Today"
                subtitle="Fill out the form and we'll get back to you within 1 business day."
                centered={false}
              />
              <ul className="space-y-4 mt-8">
                {[
                  "Free phone and online estimates",
                  "No-obligation quotes",
                  "Same-week service available",
                  "Residential & commercial properties",
                  "Environmentally safe treatments",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary-500 shrink-0" />
                    <span className="text-neutral-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-neutral-50 rounded-xl p-6 sm:p-8 border border-neutral-200">
              <QuoteForm />
            </div>
          </div>
        </Container>
      </section>

      <FAQ />
      <CTABanner />
    </>
  );
}
