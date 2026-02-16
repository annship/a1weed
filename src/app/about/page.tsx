import type { Metadata } from "next";
import { Award, Shield, Users } from "lucide-react";
import Hero from "@/components/sections/Hero";
import CTABanner from "@/components/sections/CTABanner";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about A-1 Weed Control — a family-owned weed removal and prevention company serving the East Valley for over ${BUSINESS.yearsInBusiness} years. Licensed, insured, and trusted.`,
};

const VALUES = [
  {
    icon: Award,
    title: "Reliability",
    description:
      "When we say we'll be there, we'll be there. Our customers count on us for punctual, consistent service every time.",
  },
  {
    icon: Shield,
    title: "Safety",
    description:
      "We carefully select environmentally safe herbicides that effectively eliminate weeds while protecting your family, pets, and the environment.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "As a local family business, we take pride in serving our neighbors. We treat every property as if it were our own.",
  },
];

const STATS = [
  { value: "20+", label: "Years in Business" },
  { value: "1,000s", label: "Properties Treated" },
  { value: "5-Star", label: "Google & Yelp Ratings" },
  { value: `#${BUSINESS.license}`, label: "AZ Licensed" },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About A-1 Weed Control"
        subtitle="Family-owned and operated in Gilbert, Arizona — keeping the East Valley weed-free for over two decades."
        size="short"
      />

      {/* Our Story */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl mx-auto">
            <SectionHeading title="Our Story" />
            <div className="prose prose-lg text-neutral-600 space-y-4">
              <p>
                A-1 Weed Control was founded with a simple mission: provide
                honest, reliable weed control services to our neighbors in the
                East Valley. What started as a small family operation in Gilbert
                has grown into one of the area&apos;s most trusted weed
                removal and prevention companies.
              </p>
              <p>
                For over {BUSINESS.yearsInBusiness} years, we&apos;ve been
                serving homeowners, HOAs, property managers, and businesses
                across Gilbert, Chandler, Mesa, Fountain Hills, Scottsdale, and
                surrounding communities. Our deep knowledge of Arizona&apos;s
                unique climate, soil conditions, and weed species means we
                deliver results that last.
              </p>
              <p>
                As a family-owned business, we understand the importance of
                trust. That&apos;s why every customer receives the same level of
                care and attention — whether it&apos;s a small residential yard
                or a large commercial property. We&apos;re licensed (AZ #
                {BUSINESS.license}), insured, and committed to doing the job
                right the first time.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Our Values */}
      <section className="py-16 sm:py-24 bg-neutral-50">
        <Container>
          <SectionHeading
            title="Our Values"
            subtitle="The principles that guide everything we do"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((value) => (
              <Card key={value.title} className="text-center">
                <div className="h-14 w-14 rounded-xl bg-primary-100 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-7 w-7 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-neutral-600">{value.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-16 sm:py-20 bg-primary-900 text-white">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-accent-400 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
