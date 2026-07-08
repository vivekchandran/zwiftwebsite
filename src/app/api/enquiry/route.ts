import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { enquirySchema } from "@/lib/enquiry-schema";
import { storeEnquiry, forwardToCrm } from "@/lib/enquiry-store";
import { sendEnquiryEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  try {
    const enquiry = enquirySchema.parse(payload);
    const record = await storeEnquiry(enquiry);

    const [emailResult] = await Promise.all([
      sendEnquiryEmail(enquiry).catch((error) => {
        console.error("[api/enquiry] Email dispatch failed", error);
        return { sent: false };
      }),
      forwardToCrm(record),
    ]);

    return NextResponse.json({ success: true, id: record.id, emailSent: emailResult.sent });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: "Validation failed", issues: error.issues },
        { status: 422 }
      );
    }
    console.error("[api/enquiry] Unexpected error", error);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
