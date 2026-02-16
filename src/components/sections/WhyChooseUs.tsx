import {
  Clock,
  Leaf,
  ShieldCheck,
  PhoneCall,
  Timer,
  Maximize,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const REASONS = [
  {
    icon: Clock,
    title: "20+ Years of Local Experience",
    description:
      "Deep knowledge of Arizona's unique climate, soil, and weed species means better results for your property.",
  },
  {
    icon: Leaf,
    title: "Environmentally Safe Chemicals",
    description:
      "We carefully select herbicides that are effective on weeds while being safe for the environment, pets, and families.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    description:
      "Fully licensed by the State of Arizona (License #8193) and insured for your peace of mind.",
  },
  {
    icon: PhoneCall,
    title: "Free Phone Estimates",
    description:
      "Get a no-obligation estimate over the phone. No surprise charges — just honest, transparent pricing.",
  },
  {
    icon: Timer,
    title: "Reliable & Punctual Service",
    description:
      "When we say we'll be there, we'll be there. Our reputation is built on showing up and doing the job right.",
  },
  {
    icon: Maximize,
    title: "Any Size Property",
    description:
      "From small residential yards to large commercial lots, we have the equipment and expertise to handle it all.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24 bg-neutral-50">
      <Container>
        <SectionHeading
          title="Why East Valley Trusts A-1 Weed Control"
          subtitle="Reliable, professional weed control backed by two decades of experience"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {REASONS.map((reason) => (
            <div key={reason.title} className="flex gap-4">
              <div className="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center shrink-0">
                <reason.icon className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900 mb-1">
                  {reason.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
