"use server";

import { type KindePageEvent } from "@kinde/infrastructure";
import { renderAuthPage } from "../../../../lib/authPage";

// Fallback for any Kinde auth screen without a dedicated route folder.
// Page Component
export default async function Page(event: KindePageEvent): Promise<string> {
  return renderAuthPage(event, { eyebrow: "Mission Control" });
}
