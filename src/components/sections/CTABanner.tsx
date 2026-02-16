import { Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";

export default function CTABanner() {
  return (
    <section className="bg-primary-600 py-12 sm:py-16">
      <Container className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
          Ready for a Weed-Free Property?
        </h2>
        <p className="text-primary-100 mb-8 max-w-xl mx-auto">
          Get your free estimate today. We serve residential and commercial
          properties across the East Valley.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/contact" variant="secondary" size="lg">
            Get Your Free Quote
          </Button>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border-2 border-white text-white font-semibold text-lg hover:bg-white hover:text-primary-700 transition-colors"
          >
            <Phone className="h-5 w-5" />
            Call {BUSINESS.phone}
          </a>
        </div>
      </Container>
    </section>
  );
}
