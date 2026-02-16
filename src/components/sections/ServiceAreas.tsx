import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICE_AREAS } from "@/lib/constants";

export default function ServiceAreas() {
  return (
    <section className="py-16 sm:py-24 bg-neutral-50">
      <Container>
        <SectionHeading
          title="Serving the East Valley"
          subtitle="Professional weed control across the greater Phoenix metro area"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {SERVICE_AREAS.map((area) => (
            <Link
              key={area.slug}
              href={`/service-areas/${area.slug}`}
              className="flex items-center gap-2 px-4 py-3 rounded-lg bg-white border border-neutral-200 hover:border-primary-300 hover:shadow-sm transition-all group"
            >
              <MapPin className="h-4 w-4 text-primary-600 shrink-0" />
              <span className="text-sm font-medium text-neutral-700 group-hover:text-primary-600 transition-colors">
                {area.city}, AZ
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
          >
            View All Service Areas
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
