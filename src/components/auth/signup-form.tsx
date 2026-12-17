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
import { signUpSchema, type SignUpInput } from "@/lib/auth/schemas";
import { signUpAction } from "@/lib/auth/actions";
import { cn } from "@/lib/utils";

interface SignUpFormProps {
  initialSlug?: string;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 36);
}

export function SignUpForm({ initialSlug = "" }: SignUpFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(
    Boolean(initialSlug)
  );
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      preferredSlug: slugify(initialSlug),
      email: "",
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

  function handleNameChange(
    value: string,
    onChange: (nextValue: string) => void
  ) {
    onChange(value);
    if (!slugManuallyEdited) {
      form.setValue("preferredSlug", slugify(value), {
        shouldValidate: form.formState.isSubmitted,
      });
    }
  }

  function onSubmit(values: SignUpInput) {
    setServerError(null);
    startTransition(async () => {
      const result = await signUpAction(values);

      if (!result.success) {
        setServerError(result.error ?? "Could not create your account.");
        return;
      }

      toast.success(
        result.message ?? "Check your email for the 6-digit verification code."
      );

      if (result.redirectTo) {
        if (result.requiresVerification) {
          router.push(result.redirectTo);
        } else {
          router.replace(result.redirectTo);
          router.refresh();
        }
      }
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#5d686d]">
          CREATE ACCOUNT
        </p>
        <h1 className="mt-2 text-[30px] sm:text-[34px] font-medium tracking-[-0.045em] text-[#1a2023] leading-[1.08]">
          Claim your business page.
        </h1>
        <p className="mt-2 text-sm text-[#5d686d]">
          Reserve your clean handle and confirm ownership with a 6-digit code.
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
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-medium text-[#1a2023]">
                  Business or practice name
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    autoComplete="organization"
                    placeholder="Atelier Kanso"
                    disabled={isPending}
                    className="h-10.5 rounded-[8px] border-[#d6dedf] bg-[#fefefb] shadow-none"
                    value={field.value}
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                    onChange={(e) =>
                      handleNameChange(e.target.value, field.onChange)
                    }
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="preferredSlug"
            render={({ field }) => (
              <FormItem>
                <FormLabel
                  htmlFor="preferred-slug-input"
                  className="text-xs font-medium text-[#1a2023]"
                >
                  Your page URL
                </FormLabel>
                <FormControl>
                  <div className="flex h-10.5 items-center rounded-[8px] border border-[#d6dedf] bg-[#fefefb] focus-within:border-[#1a2023] transition-colors overflow-hidden">
                    <span className="select-none border-r border-[#dde3e4] bg-[#eff3f1] px-3 py-2.5 text-xs font-medium text-[#5d686d]">
                      foliopage.co/
                    </span>
                    <input
                      id="preferred-slug-input"
                      type="text"
                      autoComplete="off"
                      spellCheck={false}
                      placeholder="atelier-kanso"
                      disabled={isPending}
                      className="h-full w-full bg-transparent px-3 text-[13.5px] font-medium text-[#1a2023] placeholder:text-[#5d686d]/55 focus:outline-none disabled:opacity-50"
                      value={field.value}
                      onBlur={field.onBlur}
                      name={field.name}
                      ref={field.ref}
                      onChange={(e) => {
                        setSlugManuallyEdited(true);
                        field.onChange(
                          e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9-]/g, "")
                        );
                      }}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-medium text-[#1a2023]">
                  Work email
                </FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    autoComplete="email"
                    placeholder="hello@atelierkanso.com"
                    disabled={isPending}
                    className="h-10.5 rounded-[8px] border-[#d6dedf] bg-[#fefefb] shadow-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <div className="grid gap-3.5 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel
                    htmlFor="signup-password-input"
                    className="text-xs font-medium text-[#1a2023]"
                  >
                    Password
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        id="signup-password-input"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Create password"
                        disabled={isPending}
                        className="h-10.5 rounded-[8px] border-[#d6dedf] bg-[#fefefb] pr-9 shadow-none"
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
                    Confirm password
                  </FormLabel>
                  <FormControl>
                    <Input
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Repeat password"
                      disabled={isPending}
                      className="h-10.5 rounded-[8px] border-[#d6dedf] bg-[#fefefb] shadow-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />
          </div>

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
            className="w-full h-10.5 rounded-[8px] bg-[#1a2023] hover:bg-[#273035] text-[#fefefb] font-medium text-[13.5px] shadow-none mt-1"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending 6-digit code...
              </>
            ) : (
              <>
                <span>Claim your page</span>
                <span className="ml-2 inline-flex h-4.5 w-4.5 items-center justify-center rounded-[4px] bg-[#e7ef95] text-[#1a2023]">
                  <ChevronRight className="h-3 w-3 stroke-[2.5]" />
                </span>
              </>
            )}
          </Button>
        </form>
      </Form>

      <p className="text-center text-[13px] text-[#5d686d] pt-1">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-[#1a2023] underline decoration-[#dde3e4] underline-offset-4 hover:decoration-[#1a2023]"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
