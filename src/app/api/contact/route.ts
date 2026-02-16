import { NextResponse } from "next/server";
import { quoteFormSchema } from "@/lib/validations";
import { sendNotificationEmail, sendConfirmationEmail } from "@/lib/email";
import { persistQuoteSubmission } from "@/lib/submissions";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { BUSINESS } from "@/lib/constants";

function getClientIpAddress(request: Request): string | undefined {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const [firstIp] = forwardedFor.split(",");
    return firstIp?.trim();
  }

  return request.headers.get("x-real-ip") || undefined;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = quoteFormSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: "Invalid form data" },
        { status: 400 }
      );
    }

    const data = result.data;
    const ipAddress = getClientIpAddress(request);
    const userAgent = request.headers.get("user-agent") || undefined;

    // Honeypot check — bots fill this hidden field
    if (data.honeypot) {
      // Return 200 to not tip off the bot
      return NextResponse.json({ success: true });
    }

    const isTurnstileValid = await verifyTurnstileToken(
      data.turnstileToken || "",
      ipAddress
    );

    if (!isTurnstileValid) {
      return NextResponse.json(
        {
          success: false,
          error: "Captcha verification failed. Please try again.",
        },
        { status: 400 }
      );
    }

    try {
      await persistQuoteSubmission(data, { ipAddress, userAgent });
    } catch (persistenceError) {
      console.error("Failed to persist submission:", persistenceError);
      return NextResponse.json(
        {
          success: false,
          error: `We couldn't save your request right now. Please call ${BUSINESS.phone}.`,
        },
        { status: 500 }
      );
    }

    try {
      await sendNotificationEmail(data);
    } catch (emailError) {
      console.error("Notification email failed:", emailError);
      return NextResponse.json(
        {
          success: false,
          error: `We couldn't confirm delivery. Please call ${BUSINESS.phone}.`,
        },
        { status: 502 }
      );
    }

    sendConfirmationEmail(data).catch((confirmationError) => {
      console.error("Confirmation email failed:", confirmationError);
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
