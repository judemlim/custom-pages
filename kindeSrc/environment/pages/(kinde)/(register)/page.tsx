"use server";

import { type KindePageEvent } from "@kinde/infrastructure";
import { renderAuthPage } from "../../../../lib/authPage";

// Page Component
export default async function Page(event: KindePageEvent): Promise<string> {
  return renderAuthPage(event, { eyebrow: "New Crew Registration", header: "register" });
}
