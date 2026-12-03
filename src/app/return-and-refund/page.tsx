import { redirect } from "next/navigation";

export default function ReturnAndRefundRedirectPage() {
  redirect("/refund-policy");
}
