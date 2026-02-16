import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CheckCircle, ArrowRight } from "lucide-react";
import Hero from "@/components/sections/Hero";
import CTABanner from "@/components/sections/CTABanner";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import QuoteForm from "@/components/forms/QuoteForm";
import { BUSINESS } from "@/lib/constants";
import {
  getServiceArea,
  getNearbyAreas,
  getAllServiceAreaSlugs,
} from "@/lib/service-areas";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllServiceAreaSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getServiceArea(slug);
  if (!area) return {};
  return {
    title: `Weed Control in ${area.city}, AZ`,
    description: `Professional weed removal and prevention in ${area.city}, Arizona. ${BUSINESS.yearsInBusiness}+ years of experience. Licensed & insured. Free estimates. Call ${BUSINESS.phone}.`,
  };
}

const SERVICES_OFFERED = [
  "Pre-Emergent Weed Prevention",
  "Post-Emergent Weed Removal",
  "Residential Weed Control",
  "Commercial Weed Control",
  "Vacant Lot Maintenance",
  "HOA Common Area Treatment",
];

export default async function ServiceAreaCityPage({ params }: PageProps) {
  const { slug } = await params;
  const area = getServiceArea(slug);
  if (!area) notFound();

  const nearby = getNearbyAreas(slug);

  return (
    <>
      <Hero
        title={`Weed Control in ${area.city}, AZ`}
        subtitle={area.description}
        ctaText="Get Your Free Quote"
        ctaHref="#quote"
        secondaryCtaText={`Call ${BUSINESS.phone}`}
        secondaryCtaHref={`tel:${BUSINESS.phoneTel}`}
        size="short"
      />

      {/* About service in this city */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl mx-auto">
            <SectionHeading
              title={`Professional Weed Control in ${area.city}`}
            />
            <div className="space-y-4 text-neutral-600">
              <p>
                A-1 Weed Control has been serving {area.city} homeowners and
                businesses for over {BUSINESS.yearsInBusiness} years. As a
                family-owned company based right here in the East Valley, we
                understand the unique challenges that {area.city} properties
                face — from the extreme heat to the specific weed species that
                thrive in our desert climate.
              </p>
              <p>
                Whether you need to eliminate existing weeds or prevent new ones
                from taking over, our licensed technicians deliver reliable,
                professional results. We treat residential homes, vacant lots,
                HOA common areas, apartment complexes, and commercial properties
                throughout {area.city}.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Services available */}
      <section className="py-16 sm:py-24 bg-neutral-50">
        <Container>
          <SectionHeading
            title={`Services Available in ${area.city}`}
            subtitle="Complete weed control solutions for every property type"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {SERVICES_OFFERED.map((service) => (
              <div
                key={service}
                className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 border border-neutral-200"
              >
                <CheckCircle className="h-5 w-5 text-primary-500 shrink-0" />
                <span className="text-sm font-medium text-neutral-700">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Quote Form */}
      <section id="quote" className="py-16 sm:py-24">
        <Container>
          <div className="max-w-2xl mx-auto">
            <SectionHeading
              title={`Get a Free Quote in ${area.city}`}
              subtitle="Fill out the form below and we'll get back to you within 1 business day."
            />
            <div className="bg-neutral-50 rounded-xl p-6 sm:p-8 border border-neutral-200">
              <QuoteForm defaultCity={area.city} />
            </div>
          </div>
        </Container>
      </section>

      {/* Nearby Areas */}
      {nearby.length > 0 && (
        <section className="py-16 sm:py-20 bg-neutral-50">
          <Container>
            <SectionHeading
              title="Nearby Service Areas"
              subtitle="We also serve these neighboring communities"
            />
            <div className="flex flex-wrap justify-center gap-4">
              {nearby.map((nearbyArea) =>
                nearbyArea ? (
                  <Link
                    key={nearbyArea.slug}
                    href={`/service-areas/${nearbyArea.slug}`}
                    className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-neutral-200 hover:border-primary-300 hover:shadow-sm transition-all group"
                  >
                    <MapPin className="h-4 w-4 text-primary-600" />
                    <span className="font-medium text-neutral-700 group-hover:text-primary-600 transition-colors">
                      {nearbyArea.city}, AZ
                    </span>
                    <ArrowRight className="h-4 w-4 text-neutral-400 group-hover:text-primary-600 transition-colors" />
                  </Link>
                ) : null
              )}
            </div>
          </Container>
        </section>
      )}

      <CTABanner />
    </>
  );
}
