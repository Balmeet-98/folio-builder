"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { resendOtpAction, verifyOtpAction } from "@/lib/auth/actions";
import type { OtpFlowType } from "@/lib/auth/schemas";

interface VerifyOtpFormProps {
  email: string;
  type: OtpFlowType;
  nextPath?: string;
}

const FLOW_COPY: Record<
  OtpFlowType,
  {
    eyebrow: string;
    heading: string;
    description: string;
    submitLabel: string;
    backHref: string;
    backLabel: string;
  }
> = {
  signup: {
    eyebrow: "EMAIL VERIFICATION",
    heading: "Enter your 6-digit code.",
    description:
      "We sent a verification code to confirm your email and activate your handle.",
    submitLabel: "Verify & open workspace",
    backHref: "/signup",
    backLabel: "Use a different email",
  },
  email: {
    eyebrow: "ONE-TIME SIGN IN",
    heading: "Enter your sign-in code.",
    description:
      "Check your inbox for the 6-digit code to access your FolioPage workspace.",
    submitLabel: "Verify & sign in",
    backHref: "/login",
    backLabel: "Back to sign in",
  },
  recovery: {
    eyebrow: "PASSWORD RECOVERY",
    heading: "Verify your recovery code.",
    description:
      "Enter the 6-digit recovery code from your email to choose a new password.",
    submitLabel: "Verify & reset password",
    backHref: "/forgot-password",
    backLabel: "Change recovery email",
  },
};

export function VerifyOtpForm({ email, type, nextPath }: VerifyOtpFormProps) {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [cooldown, setCooldown] = useState(60);
  const [serverError, setServerError] = useState<string | null>(null);
  const [resendNotice, setResendNotice] = useState<string | null>(null);
  const [isVerifying, startVerifyTransition] = useTransition();
  const [isResending, startResendTransition] = useTransition();
  const lastAutoSubmittedRef = useRef<string>("");

  const copy = FLOW_COPY[type];

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  function submitVerification(tokenToVerify: string) {
    if (tokenToVerify.length !== 6 || isVerifying) return;
    setServerError(null);
    setResendNotice(null);

    startVerifyTransition(async () => {
      const result = await verifyOtpAction(
        {
          email,
          token: tokenToVerify,
          type,
        },
        nextPath
      );

      if (!result.success) {
        setServerError(
          result.error ?? "Invalid or expired code. Please try again."
        );
        return;
      }

      toast.success(
        type === "recovery"
          ? "Code verified. Choose your new password."
          : "Email verified."
      );
      router.replace(result.redirectTo ?? "/dashboard");
      router.refresh();
    });
  }

  function handleCodeChange(nextValue: string) {
    setCode(nextValue);
    if (serverError) {
      setServerError(null);
    }
    if (nextValue.length === 6 && lastAutoSubmittedRef.current !== nextValue) {
      lastAutoSubmittedRef.current = nextValue;
      submitVerification(nextValue);
    }
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (code.length !== 6) {
      setServerError("Enter all 6 digits from your email.");
      return;
    }
    lastAutoSubmittedRef.current = code;
    submitVerification(code);
  }

  function handleResend() {
    if (cooldown > 0 || isResending) return;
    setServerError(null);
    setResendNotice(null);

    startResendTransition(async () => {
      const result = await resendOtpAction({ email, type });
      if (!result.success) {
        setServerError(result.error ?? "Unable to resend verification code.");
        return;
      }

      setCode("");
      lastAutoSubmittedRef.current = "";
      setCooldown(60);
      const msg = result.message ?? "Sent a fresh 6-digit code.";
      setResendNotice(msg);
      toast.success(msg);
    });
  }

  if (!email) {
    return (
      <div className="space-y-5">
        <div>
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#5d686d]">
            VERIFICATION
          </p>
          <h1 className="mt-2 text-[28px] font-medium tracking-[-0.045em] text-[#1a2023]">
            Verification email missing.
          </h1>
          <p className="mt-2 text-sm text-[#5d686d]">
            Start from sign in or sign up so we can deliver your 6-digit code.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <Button
            asChild
            className="h-10.5 rounded-[8px] bg-[#1a2023] text-[#fefefb] flex-1 shadow-none"
          >
            <Link href="/login">Sign in</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-10.5 rounded-[8px] border-[#dde3e4] bg-[#fefefb] flex-1 shadow-none"
          >
            <Link href="/signup">Claim your page</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#e7ef95] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.07em] text-[#1a2023]">
          {copy.eyebrow}
        </span>
        <h1 className="mt-3 text-[30px] sm:text-[34px] font-medium tracking-[-0.045em] text-[#1a2023] leading-[1.08]">
          {copy.heading}
        </h1>
        <p className="mt-2 text-sm text-[#5d686d] leading-relaxed">
          {copy.description} Sent to{" "}
          <span className="font-medium text-[#1a2023] break-all">{email}</span>.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[10px] border border-[#a43636]/25 bg-[#a43636]/[0.06] px-3.5 py-3 text-[13px] text-[#a43636]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 stroke-[1.8]" />
          <span>{serverError}</span>
        </div>
      )}

      {resendNotice && !serverError && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-[10px] border border-[#c7d392] bg-[#e7ef95]/35 px-3.5 py-3 text-[13px] text-[#1a2023]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#315a41] stroke-[1.9]" />
          <span>{resendNotice}</span>
        </div>
      )}

      <form onSubmit={handleFormSubmit} className="space-y-5" noValidate>
        <div className="space-y-2.5">
          <label
            htmlFor="otp-code-input"
            className="block text-xs font-medium text-[#1a2023]"
          >
            6-digit code
          </label>
          <div className="flex justify-start">
            <InputOTP
              id="otp-code-input"
              maxLength={6}
              pattern={REGEXP_ONLY_DIGITS}
              value={code}
              onChange={handleCodeChange}
              disabled={isVerifying}
              autoFocus
              containerClassName="gap-2 sm:gap-2.5"
            >
              <InputOTPGroup className="gap-1.5 sm:gap-2">
                {[0, 1, 2].map((idx) => (
                  <InputOTPSlot
                    key={idx}
                    index={idx}
                    className="h-12 w-11 sm:h-12.5 sm:w-12 rounded-[8px]! border border-[#d6dedf] bg-[#fefefb] font-mono text-lg font-medium text-[#1a2023] tabular-nums shadow-none data-[active=true]:border-[#1a2023] data-[active=true]:ring-[#1a2023]/15"
                  />
                ))}
              </InputOTPGroup>
              <InputOTPSeparator className="text-[#5d686d]/50" />
              <InputOTPGroup className="gap-1.5 sm:gap-2">
                {[3, 4, 5].map((idx) => (
                  <InputOTPSlot
                    key={idx}
                    index={idx}
                    className="h-12 w-11 sm:h-12.5 sm:w-12 rounded-[8px]! border border-[#d6dedf] bg-[#fefefb] font-mono text-lg font-medium text-[#1a2023] tabular-nums shadow-none data-[active=true]:border-[#1a2023] data-[active=true]:ring-[#1a2023]/15"
                  />
                ))}
              </InputOTPGroup>
            </InputOTP>
          </div>
          <p className="text-xs text-[#5d686d]">
            Paste the full 6-digit code from your email to verify automatically.
          </p>
        </div>

        <Button
          type="submit"
          disabled={isVerifying || code.length !== 6}
          className="w-full h-10.5 rounded-[8px] bg-[#1a2023] hover:bg-[#273035] text-[#fefefb] font-medium text-[13.5px] shadow-none"
        >
          {isVerifying ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Verifying code...
            </>
          ) : (
            <>
              <span>{copy.submitLabel}</span>
              <ChevronRight className="ml-1.5 h-4 w-4" />
            </>
          )}
        </Button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#dde3e4] pt-4 text-xs">
        <Link
          href={copy.backHref}
          className="inline-flex items-center gap-1.5 font-medium text-[#5d686d] hover:text-[#1a2023] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5 stroke-[1.75]" />
          {copy.backLabel}
        </Link>

        <button
          type="button"
          onClick={handleResend}
          disabled={cooldown > 0 || isResending}
          className="inline-flex items-center gap-1.5 font-medium text-[#1a2023] disabled:text-[#5d686d] disabled:cursor-not-allowed hover:underline underline-offset-4"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 stroke-[1.75] ${
              isResending ? "animate-spin" : ""
            }`}
          />
          {isResending ? (
            <span>Sending new code...</span>
          ) : cooldown > 0 ? (
            <span className="tabular-nums">
              Resend in {Math.floor(cooldown / 60)}:
              {String(cooldown % 60).padStart(2, "0")}
            </span>
          ) : (
            <span>Resend 6-digit code</span>
          )}
        </button>
      </div>
    </div>
  );
}
