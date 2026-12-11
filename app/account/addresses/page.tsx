import type { Metadata } from "next";
import { AddressesPage } from "@/components/account/AddressesPage";

export const metadata: Metadata = { title: "Addresses" };

export default function AddressesRoute() {
  return <AddressesPage />;
}
