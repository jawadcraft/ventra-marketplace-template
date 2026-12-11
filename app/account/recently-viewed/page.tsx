import type { Metadata } from "next";
import { ListsPage } from "@/components/account/ListsPage";

export const metadata: Metadata = { title: "Recently viewed" };

export default function RecentlyViewedRoute() {
  return <ListsPage variant="recently-viewed" />;
}
