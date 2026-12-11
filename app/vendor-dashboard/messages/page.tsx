import type { Metadata } from "next";
import { MessagesPage } from "@/components/account/MessagesPage";

export const metadata: Metadata = { title: "Messages · Vendor" };

export default function VendorMessagesRoute() {
  return <MessagesPage />;
}
