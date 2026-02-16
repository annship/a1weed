import { appendFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import type { QuoteFormValues } from "@/lib/validations";

const SUBMISSIONS_FILE_PATH = join(process.cwd(), "data", "submissions.jsonl");

interface SubmissionMetadata {
  ipAddress?: string;
  userAgent?: string;
}

export async function persistQuoteSubmission(
  data: QuoteFormValues,
  metadata: SubmissionMetadata = {}
) {
  const submissionRecord = {
    submittedAt: new Date().toISOString(),
    source: "website_quote_form",
    name: data.name,
    email: data.email,
    phone: data.phone,
    address: data.address,
    city: data.city,
    propertyType: data.propertyType,
    serviceNeeded: data.serviceNeeded,
    message: data.message || "",
    ipAddress: metadata.ipAddress,
    userAgent: metadata.userAgent,
  };

  await mkdir(dirname(SUBMISSIONS_FILE_PATH), { recursive: true });
  await appendFile(
    SUBMISSIONS_FILE_PATH,
    `${JSON.stringify(submissionRecord)}\n`,
    "utf8"
  );

  return submissionRecord;
}
