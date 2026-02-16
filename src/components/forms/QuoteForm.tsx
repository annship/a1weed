"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { Turnstile } from "@marsidev/react-turnstile";
import { quoteFormSchema, type QuoteFormValues } from "@/lib/validations";
import Input, { Select } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";

const CITY_OPTIONS = [
  { value: "Gilbert", label: "Gilbert" },
  { value: "Chandler", label: "Chandler" },
  { value: "Mesa", label: "Mesa" },
  { value: "Fountain Hills", label: "Fountain Hills" },
  { value: "Scottsdale", label: "Scottsdale" },
  { value: "Other", label: "Other" },
];

const PROPERTY_OPTIONS = [
  { value: "Residential Home", label: "Residential Home" },
  { value: "Vacant Lot", label: "Vacant Lot" },
  { value: "HOA Common Area", label: "HOA Common Area" },
  { value: "Apartment Complex", label: "Apartment Complex" },
  { value: "Commercial", label: "Commercial" },
  { value: "Storage Yard", label: "Storage Yard" },
  { value: "Other", label: "Other" },
];

const SERVICE_OPTIONS = [
  { value: "Weed Removal", label: "Weed Removal" },
  { value: "Weed Prevention", label: "Weed Prevention" },
  { value: "Both", label: "Both" },
  { value: "Not Sure", label: "Not Sure" },
];

interface QuoteFormProps {
  defaultCity?: string;
}

export default function QuoteForm({ defaultCity }: QuoteFormProps) {
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState(
    "Something went wrong. Please try again."
  );

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      city: (defaultCity as QuoteFormValues["city"]) || undefined,
    },
  });

  const onSubmit = async (data: QuoteFormValues) => {
    setStatus("submitting");
    setErrorMessage("Something went wrong. Please try again.");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const payload = (await res.json().catch(() => null)) as
        | { success?: boolean; error?: string }
        | null;

      if (!res.ok) {
        throw new Error(payload?.error || "Failed to submit");
      }

      setStatus("success");
      reset();
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      }
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-12 px-6">
        <CheckCircle className="h-16 w-16 text-primary-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-neutral-900 mb-2">
          Thank You!
        </h3>
        <p className="text-neutral-600 mb-6">
          We&apos;ve received your quote request and will be in touch within 1
          business day.
        </p>
        <p className="text-sm text-neutral-500">
          Need immediate assistance? Call us at{" "}
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="text-primary-600 font-semibold"
          >
            {BUSINESS.phone}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Honeypot — hidden from real users */}
      <div className="absolute -left-[9999px]" aria-hidden="true" tabIndex={-1}>
        <input type="text" {...register("honeypot")} tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" {...register("turnstileToken")} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          placeholder="John Smith"
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          label="Email"
          type="email"
          placeholder="john@example.com"
          error={errors.email?.message}
          {...register("email")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Phone"
          type="tel"
          placeholder="(480) 555-1234"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <Input
          label="Street Address"
          placeholder="123 Main St"
          error={errors.address?.message}
          {...register("address")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Select
          label="City"
          options={CITY_OPTIONS}
          placeholder="Select city"
          error={errors.city?.message}
          {...register("city")}
        />
        <Select
          label="Property Type"
          options={PROPERTY_OPTIONS}
          placeholder="Select type"
          error={errors.propertyType?.message}
          {...register("propertyType")}
        />
        <Select
          label="Service Needed"
          options={SERVICE_OPTIONS}
          placeholder="Select service"
          error={errors.serviceNeeded?.message}
          {...register("serviceNeeded")}
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Message (Optional)
        </label>
        <textarea
          id="message"
          rows={3}
          placeholder="Tell us about your property or any special requirements..."
          className="w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-base text-neutral-900 placeholder:text-neutral-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-colors resize-none"
          {...register("message")}
        />
      </div>

      {turnstileSiteKey ? (
        <div className="rounded-lg border border-neutral-200 bg-white p-3">
          <Turnstile
            siteKey={turnstileSiteKey}
            onSuccess={(token) =>
              setValue("turnstileToken", token, { shouldValidate: true })
            }
            onExpire={() =>
              setValue("turnstileToken", "", { shouldValidate: true })
            }
            onError={() =>
              setValue("turnstileToken", "", { shouldValidate: true })
            }
            options={{ theme: "light", size: "normal" }}
          />
          {errors.turnstileToken?.message && (
            <p className="mt-2 text-sm text-red-600">
              {errors.turnstileToken.message}
            </p>
          )}
        </div>
      ) : null}

      {status === "error" && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-lg">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <p className="text-sm">
            {errorMessage}{" "}
            <span className="inline">If this continues, call us at </span>
            <a href={`tel:${BUSINESS.phoneTel}`} className="font-semibold underline">
              {BUSINESS.phone}
            </a>
          </p>
        </div>
      )}

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full"
        size="lg"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin mr-2" />
            Sending...
          </>
        ) : (
          "Get Your Free Quote"
        )}
      </Button>

      <p className="text-xs text-neutral-500 text-center">
        We respect your privacy. Your information will never be shared.
      </p>
    </form>
  );
}
