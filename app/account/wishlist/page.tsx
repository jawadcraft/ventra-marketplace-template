import type { Metadata } from "next";
import { ListsPage } from "@/components/account/ListsPage";

export const metadata: Metadata = { title: "Wishlist" };

export default function WishlistRoute() {
  return <ListsPage variant="wishlist" />;
}
