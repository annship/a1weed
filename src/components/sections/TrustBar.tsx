import { Clock, Star, ShieldCheck, Heart } from "lucide-react";
import Container from "@/components/ui/Container";

const TRUST_ITEMS = [
  { icon: Clock, label: "20+ Years Experience" },
  { icon: Star, label: "5-Star Google Reviews" },
  { icon: ShieldCheck, label: "Licensed & Insured" },
  { icon: Heart, label: "Family-Owned & Operated" },
];

export default function TrustBar() {
  return (
    <section className="bg-neutral-50 border-y border-neutral-200 py-6">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_ITEMS.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-center gap-3 text-center"
            >
              <item.icon className="h-6 w-6 text-primary-600 shrink-0" />
              <span className="text-sm font-semibold text-neutral-700">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
