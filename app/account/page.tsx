import type { Metadata } from "next";
import { AccountOverview } from "@/components/account/AccountOverview";

export const metadata: Metadata = {
  title: "Your account",
  description: "Your VÉNTRA account: orders, wishlist, addresses, rewards and settings.",
};

export default function AccountPage() {
  return <AccountOverview />;
}
