import type { Metadata } from "next";
import { SettingsPage } from "@/components/account/SettingsPage";

export const metadata: Metadata = { title: "Account settings" };

export default function SettingsRoute() {
  return <SettingsPage />;
}
