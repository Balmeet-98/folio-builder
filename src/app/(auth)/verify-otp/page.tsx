import type { Metadata } from "next";
import { VerifyOtpForm } from "@/components/auth/verify-otp-form";
import { otpFlowTypeSchema, type OtpFlowType } from "@/lib/auth/schemas";

export const metadata: Metadata = {
  title: "Verify 6-digit code",
  description: "Verify your one-time 6-digit email code.",
};

interface VerifyOtpPageProps {
  searchParams: Promise<{
    email?: string;
    type?: string;
    next?: string;
  }>;
}

export default async function VerifyOtpPage({
  searchParams,
}: VerifyOtpPageProps) {
  const params = await searchParams;
  const parsedType = otpFlowTypeSchema.safeParse(params.type);
  const flowType: OtpFlowType = parsedType.success
    ? parsedType.data
    : "signup";

  return (
    <VerifyOtpForm
      email={params.email?.trim() ?? ""}
      type={flowType}
      nextPath={params.next}
    />
  );
}
