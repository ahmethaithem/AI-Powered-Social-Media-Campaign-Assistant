"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams, useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Loader2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { demoUser } from "@/lib/demo-data";
import { loginSchema } from "@/lib/validation/auth";

type LoginValues = z.infer<typeof loginSchema>;

function getSafeCallbackUrl(value: string | null) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/dashboard";
  }

  return value;
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const autoDemoStarted = useRef(false);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: demoUser.email,
      password: demoUser.password,
    },
  });

  const submit = useCallback(
    async (values: LoginValues, mode: "login" | "demo" = "login") => {
      const callbackUrl = getSafeCallbackUrl(searchParams.get("callbackUrl"));
      const errorMessage =
        mode === "demo"
          ? "Unable to open demo workspace."
          : "Invalid email or password.";

      setAuthError(null);
      setLoading(true);

      try {
        const result = await signIn("credentials", {
          email: values.email,
          password: values.password,
          callbackUrl,
          redirect: false,
        });

        if (!result?.ok || result.error) {
          setAuthError(errorMessage);
          toast.error(errorMessage);
          return;
        }

        toast.success("Welcome to CampaignPilot AI.");
        router.replace(callbackUrl);
        router.refresh();
      } catch {
        setAuthError(errorMessage);
        toast.error(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [router, searchParams],
  );

  useEffect(() => {
    if (searchParams.get("demo") === "1" && !autoDemoStarted.current) {
      autoDemoStarted.current = true;
      void submit({ email: demoUser.email, password: demoUser.password }, "demo");
    }
  }, [searchParams, submit]);

  const submitLogin = useCallback(
    (values: LoginValues) => submit(values, "login"),
    [submit],
  );

  return (
    <form className="space-y-5" onSubmit={handleSubmit(submitLogin)}>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" {...register("email")} />
        {errors.email ? (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          {...register("password")}
        />
        {errors.password ? (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        ) : null}
      </div>
      {authError ? (
        <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {authError}
        </p>
      ) : null}
      <Button className="w-full" type="submit" disabled={loading}>
        {loading ? <Loader2 className="size-4 animate-spin" /> : null}
        Login
      </Button>
      <Button
        className="w-full"
        type="button"
        variant="outline"
        disabled={loading}
        onClick={() =>
          void submit({ email: demoUser.email, password: demoUser.password }, "demo")
        }
      >
        Continue with demo workspace
      </Button>
    </form>
  );
}
