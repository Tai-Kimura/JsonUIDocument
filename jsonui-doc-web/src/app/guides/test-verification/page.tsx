"use client";

import { useRouter } from "next/navigation";
import TestVerification from "@/generated/components/guides/TestVerification";
import { useTestVerificationViewModel } from "@/hooks/guides/useTestVerificationViewModel";

export default function GuidesTestVerificationPage() {
  const router = useRouter();
  const { data } = useTestVerificationViewModel(router);
  return <TestVerification data={data} />;
}
