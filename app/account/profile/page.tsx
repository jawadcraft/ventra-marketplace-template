import type { Metadata } from "next";
import { ProfilePage } from "@/components/account/ProfilePage";

export const metadata: Metadata = { title: "Personal information" };

export default function ProfileRoute() {
  return <ProfilePage />;
}
