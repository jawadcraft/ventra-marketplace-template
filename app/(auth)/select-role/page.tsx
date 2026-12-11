import type { Metadata } from "next";
import { RoleSelect } from "@/components/auth/AuthForms";

export const metadata: Metadata = { title: "Choose your experience" };

export default function SelectRolePage() {
  return <RoleSelect />;
}
