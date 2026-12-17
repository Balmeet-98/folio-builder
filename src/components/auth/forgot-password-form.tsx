"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowLeft, ChevronRight, Loader2 } from "lucide-react";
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
import { emailOnlySchema, type EmailOnlyInput } from "@/lib/auth/schemas";
import { sendPasswordResetOtpAction } from "@/lib/auth/actions";

export function ForgotPasswordForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<EmailOnlyInput>({
    resolver: zodResolver(emailOnlySchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(values: EmailOnlyInput) {
    setServerError(null);
    startTransition(async () => {
      const result = await sendPasswordResetOtpAction(values);

      if (!result.success) {
        setServerError(
          result.error ?? "Unable to send recovery code right now."
        );
        return;
      }

      toast.success(
        result.message ?? "Check your inbox for your 6-digit recovery code."
      );
      if (result.redirectTo) {
        router.push(result.redirectTo);
      }
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#5d686d]">
          ACCOUNT RECOVERY
        </p>
        <h1 className="mt-2 text-[30px] sm:text-[34px] font-medium tracking-[-0.045em] text-[#1a2023] leading-[1.08]">
          Reset your password.
        </h1>
        <p className="mt-2 text-sm text-[#5d686d] leading-relaxed">
          Enter your account email and we will send a 6-digit recovery code so
          you can choose a new password right away.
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
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-medium text-[#1a2023]">
                  Account email address
                </FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    autoComplete="email"
                    placeholder="you@studio.com"
                    disabled={isPending}
                    className="h-10.5 rounded-[8px] border-[#d6dedf] bg-[#fefefb] shadow-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={isPending}
            className="w-full h-10.5 rounded-[8px] bg-[#1a2023] hover:bg-[#273035] text-[#fefefb] font-medium text-[13.5px] shadow-none"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending recovery code...
              </>
            ) : (
              <>
                <span>Send 6-digit recovery code</span>
                <ChevronRight className="ml-1.5 h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </Form>

      <div className="pt-3 border-t border-[#dde3e4]">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5d686d] hover:text-[#1a2023] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5 stroke-[1.75]" />
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
