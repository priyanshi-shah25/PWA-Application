"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";

import { UserRole } from "@/interface";
import { useLogin } from "@/features/(auth)/services/use-login.services";
import { AppFormField } from "@/components/shared/app-form";

const FormSchema = z.object({
  email: z.string().min(1, { message: "Email is required" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
  remember: z.boolean().default(false),
});

export function LoginForm({ role }: { role: UserRole }) {
  const router = useRouter();
  const { user: performLogin, isPending } = useLogin();

  type LoginFormValues = z.infer<typeof FormSchema>;

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(FormSchema) as any,
    defaultValues: {
      email: "admin@devstree.in",
      password: "Test@123",
      remember: false,
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    const credentials = {
      email: data.email,
      password: data.password,
      role,
    };

    performLogin(credentials, () => {
      if (role === UserRole.ADMIN) {
        router.push("/dashboard");
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {/* Email */}
        <AppFormField
          control={form.control}
          name="email"
          label={role === UserRole.ADMIN ? "Email" : "Email or WhatsApp"}
          placeholder={
            role === UserRole.ADMIN
              ? "email@example.com"
              : "email@example.com or +264 81 123 4567"
          }
          type="email"
          disabled={isPending}
          required
        />

        {/* Password */}
        <AppFormField
          control={form.control}
          name="password"
          label="Password"
          placeholder="Enter password"
          type="password"
          disabled={isPending}
          required
        />

        {/* Remember me */}
        <AppFormField
          control={form.control}
          name="remember"
          label="Remember me"
          type="checkbox"
          disabled={isPending}
        />

        <Button className="w-full" type="submit" disabled={isPending}>
          {isPending && <Loader className="mr-2 h-4 w-4 animate-spin" />}
          {isPending ? "Logging in..." : "Log In"}
        </Button>
      </form>
    </Form>
  );
}
