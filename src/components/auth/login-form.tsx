"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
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
  signInPasswordSchema,
  type SignInPasswordInput,
} from "@/lib/auth/schemas";
import { signInWithPasswordAction } from "@/lib/auth/actions";

interface LoginFormProps {
  nextPath?: string;
  initialError?: string;
  initialEmail?: string;
}

export function LoginForm({
  nextPath,
  initialError,
  initialEmail = "",
}: LoginFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(
    initialError ?? null
  );

  const form = useForm<SignInPasswordInput>({
    resolver: zodResolver(signInPasswordSchema),
    defaultValues: {
      email: initialEmail,
      password: "",
    },
  });

  function onSubmit(values: SignInPasswordInput) {
    setServerError(null);
    startTransition(async () => {
      const result = await signInWithPasswordAction(values, nextPath);

      if (result.requiresVerification && result.redirectTo) {
        toast.info(
          result.error ??
            "Verify your email with the 6-digit code we just sent."
        );
        router.push(result.redirectTo);
        return;
      }

      if (!result.success) {
        setServerError(result.error ?? "Unable to sign in.");
        return;
      }

      toast.success("Signed in.");
      router.replace(result.redirectTo ?? "/dashboard");
      router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#5d686d]">
          WORKSPACE ACCESS
        </p>
        <h1 className="mt-2 text-[30px] sm:text-[34px] font-medium tracking-[-0.045em] text-[#1a2023] leading-[1.08]">
          Sign in to your page.
        </h1>
        <p className="mt-2 text-sm text-[#5d686d]">
          Update your sections, switch layouts, or edit business contact facts.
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
                  Email address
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

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel
                    htmlFor="login-password-input"
                    className="text-xs font-medium text-[#1a2023]"
                  >
                    Password
                  </FormLabel>
                  <Link
                    href="/forgot-password"
                    className="text-xs font-medium text-[#5d686d] hover:text-[#1a2023] transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <FormControl>
                  <div className="relative">
                    <Input
                      id="login-password-input"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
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

          <Button
            type="submit"
            disabled={isPending}
            className="w-full h-10.5 rounded-[8px] bg-[#1a2023] hover:bg-[#273035] text-[#fefefb] font-medium text-[13.5px] shadow-none"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                <span>Sign in</span>
                <ChevronRight className="ml-1.5 h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </Form>

      <p className="text-center text-[13px] text-[#5d686d] pt-1">
        New to FolioPage?{" "}
        <Link
          href="/signup"
          className="font-medium text-[#1a2023] underline decoration-[#dde3e4] underline-offset-4 hover:decoration-[#1a2023]"
        >
          Claim your page
        </Link>
      </p>
    </div>
  );
}
