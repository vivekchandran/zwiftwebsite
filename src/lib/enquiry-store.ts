import { appendFile, mkdir } from "fs/promises";
import path from "path";
import type { EnquiryInput } from "./enquiry-schema";

const DATA_DIR = path.join(process.cwd(), ".data");
const STORE_FILE = path.join(DATA_DIR, "enquiries.jsonl");

export interface StoredEnquiry extends EnquiryInput {
  id: string;
  receivedAt: string;
}

export async function storeEnquiry(enquiry: EnquiryInput): Promise<StoredEnquiry> {
  const record: StoredEnquiry = {
    ...enquiry,
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
  };

  try {
    await mkdir(DATA_DIR, { recursive: true });
    await appendFile(STORE_FILE, `${JSON.stringify(record)}\n`, "utf8");
  } catch (error) {
    console.error("[enquiry-store] Failed to persist enquiry to disk", error);
  }

  return record;
}

export async function forwardToCrm(enquiry: StoredEnquiry) {
  const webhook = process.env.CRM_WEBHOOK_URL;
  if (!webhook) return { forwarded: false };

  try {
    await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CRM_API_KEY ? { Authorization: `Bearer ${process.env.CRM_API_KEY}` } : {}),
      },
      body: JSON.stringify(enquiry),
    });
    return { forwarded: true };
  } catch (error) {
    console.error("[enquiry-store] Failed to forward enquiry to CRM", error);
    return { forwarded: false };
  }
}
