import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

interface HeroProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  size?: "full" | "short";
}

export default function Hero({
  title,
  subtitle,
  ctaText,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
  size = "full",
}: HeroProps) {
  return (
    <section
      className={cn(
        "relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 text-white overflow-hidden",
        size === "full" ? "py-24 sm:py-32 lg:py-40" : "py-16 sm:py-20 lg:py-24"
      )}
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.15),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.1),transparent_50%)]" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl">
          <h1
            className={cn(
              "font-heading font-bold tracking-tight",
              size === "full"
                ? "text-4xl sm:text-5xl lg:text-6xl"
                : "text-3xl sm:text-4xl lg:text-5xl"
            )}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 text-lg sm:text-xl text-primary-100 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
          {(ctaText || secondaryCtaText) && (
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              {ctaText && ctaHref && (
                <Button href={ctaHref} variant="secondary" size="lg">
                  {ctaText}
                </Button>
              )}
              {secondaryCtaText && secondaryCtaHref && (
                <Button href={secondaryCtaHref} variant="outline" size="lg">
                  {secondaryCtaText}
                </Button>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
