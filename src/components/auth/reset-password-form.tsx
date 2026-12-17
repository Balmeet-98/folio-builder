"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Check,
  ChevronRight,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  resetPasswordSchema,
  type ResetPasswordInput,
} from "@/lib/auth/schemas";
import { updatePasswordAction } from "@/lib/auth/actions";
import { cn } from "@/lib/utils";

interface ResetPasswordFormProps {
  hasSession: boolean;
  userEmail?: string;
}

export function ResetPasswordForm({
  hasSession,
  userEmail,
}: ResetPasswordFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const watchedPassword = form.watch("password") ?? "";
  const passwordChecks = [
    { label: "8+ characters", met: watchedPassword.length >= 8 },
    { label: "1+ letter", met: /[A-Za-z]/.test(watchedPassword) },
    { label: "1+ number", met: /[0-9]/.test(watchedPassword) },
  ];

  function onSubmit(values: ResetPasswordInput) {
    setServerError(null);
    startTransition(async () => {
      const result = await updatePasswordAction(values);

      if (!result.success) {
        setServerError(result.error ?? "Unable to update password.");
        if (result.redirectTo) {
          toast.error(result.error ?? "Recovery session expired.");
          router.push(result.redirectTo);
        }
        return;
      }

      toast.success(result.message ?? "Password updated.");
      router.replace(result.redirectTo ?? "/dashboard");
      router.refresh();
    });
  }

  if (!hasSession) {
    return (
      <div className="space-y-5">
        <div>
          <span className="inline-flex items-center rounded-[5px] bg-[#eff3f1] border border-[#dde3e4] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
            VERIFICATION REQUIRED
          </span>
          <h1 className="mt-3 text-[28px] sm:text-[32px] font-medium tracking-[-0.045em] text-[#1a2023] leading-[1.08]">
            Verify a recovery code first.
          </h1>
          <p className="mt-2 text-sm text-[#5d686d] leading-relaxed">
            Setting a new password requires confirming a fresh 6-digit recovery
            code sent to your email address.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <Button
            asChild
            className="h-10.5 rounded-[8px] bg-[#1a2023] hover:bg-[#273035] text-[#fefefb] flex-1 shadow-none"
          >
            <Link href="/forgot-password">
              Request 6-digit code
              <ChevronRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-10.5 rounded-[8px] border-[#dde3e4] bg-[#fefefb] flex-1 shadow-none"
          >
            <Link href="/login">Sign in</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center rounded-[5px] bg-[#e7ef95] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.07em] text-[#1a2023]">
          RECOVERY VERIFIED
        </span>
        <h1 className="mt-3 text-[30px] sm:text-[34px] font-medium tracking-[-0.045em] text-[#1a2023] leading-[1.08]">
          Choose a new password.
        </h1>
        <p className="mt-2 text-sm text-[#5d686d]">
          {userEmail ? (
            <>
              Updating password for{" "}
              <span className="font-medium text-[#1a2023]">{userEmail}</span>.
            </>
          ) : (
            "Enter a strong new password for your FolioPage account."
          )}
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

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4"
          noValidate
        >
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel
                  htmlFor="reset-new-password-input"
                  className="text-xs font-medium text-[#1a2023]"
                >
                  New password
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      id="reset-new-password-input"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Enter new password"
                      disabled={isPending}
                      className="h-10.5 rounded-[8px] border-[#d6dedf] bg-[#fefefb] pr-10 shadow-none"
                      {...field}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5d686d] hover:text-[#1a2023] transition-colors p-1 rounded-[6px]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 stroke-[1.75]" />
                      ) : (
                        <Eye className="h-4 w-4 stroke-[1.75]" />
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-medium text-[#1a2023]">
                  Confirm new password
                </FormLabel>
                <FormControl>
                  <Input
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Repeat new password"
                    disabled={isPending}
                    className="h-10.5 rounded-[8px] border-[#d6dedf] bg-[#fefefb] shadow-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {passwordChecks.map((rule) => (
              <span
                key={rule.label}
                className={cn(
                  "inline-flex items-center gap-1 rounded-[5px] border px-2 py-0.5 text-[11px] font-medium transition-colors",
                  rule.met
                    ? "border-[#c7d392] bg-[#e7ef95]/55 text-[#1a2023]"
                    : "border-[#dde3e4] bg-[#eff3f1] text-[#5d686d]"
                )}
              >
                <Check
                  className={cn(
                    "h-3 w-3 stroke-[2.2]",
                    rule.met ? "text-[#315a41]" : "text-[#5d686d]/50"
                  )}
                />
                {rule.label}
              </span>
            ))}
          </div>

          <Button
            type="submit"
            disabled={isPending}
            className="w-full h-10.5 rounded-[8px] bg-[#1a2023] hover:bg-[#273035] text-[#fefefb] font-medium text-[13.5px] shadow-none"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Updating password...
              </>
            ) : (
              <>
                <span>Save new password</span>
                <ChevronRight className="ml-1.5 h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
