import { Phone, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import Container from "@/components/ui/Container";

export default function TopBar() {
  return (
    <div className="hidden lg:block bg-primary-950 text-primary-100 text-sm py-2">
      <Container className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4" />
          <span>Licensed &amp; Insured | AZ License #{BUSINESS.license}</span>
        </div>
        <span className="hidden xl:block">
          Family-Owned, Serving the East Valley {BUSINESS.yearsInBusiness} Years
        </span>
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="flex items-center gap-2 font-semibold hover:text-white transition-colors"
        >
          <Phone className="h-4 w-4" />
          Call Now: {BUSINESS.phone}
        </a>
      </Container>
    </div>
  );
}
