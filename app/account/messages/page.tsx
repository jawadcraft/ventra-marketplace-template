import type { Metadata } from "next";
import { MessagesPage } from "@/components/account/MessagesPage";

export const metadata: Metadata = { title: "Messages" };

export default function MessagesRoute() {
  return <MessagesPage />;
}
