import type { Metadata } from "next";
import { ListsPage } from "@/components/account/ListsPage";

export const metadata: Metadata = { title: "Saved items" };

export default function SavedRoute() {
  return <ListsPage variant="saved" />;
}
