import type { Metadata } from "next";
import { VendorOnboarding } from "@/components/auth/VendorAuth";

export const metadata: Metadata = { title: "Vendor onboarding" };

export default function VendorOnboardingPage() {
  return <VendorOnboarding />;
}
