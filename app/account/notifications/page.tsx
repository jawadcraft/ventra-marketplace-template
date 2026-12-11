import type { Metadata } from "next";
import { NotificationsPage } from "@/components/account/NotificationsPage";

export const metadata: Metadata = { title: "Notifications" };

export default function NotificationsRoute() {
  return <NotificationsPage />;
}
