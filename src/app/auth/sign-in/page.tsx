'use client';

import { Field, FieldLabel } from "@/components/ui/field";
import GoogleIcon from "@/components/ui/google-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/ui/logo";

import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function page() {
  const supabase = createClient();

  return (
    <main className="flex min-h-[calc(100svh-45px)] flex-col items-center justify-center gap-8 px-4 py-12">
      <Link className="" href="/">
        <Logo />
      </Link>

      <div className="flex w-full max-w-md flex-col gap-6 rounded-lg border border-border bg-card p-6 sm:p-8">
        <div className="flex flex-col gap-1.5 items-center">
          <h1 className="text-xl font-semibold tracking-tight">
            Welcome back
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Sign in to your PFT account.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Button
            type="button"
            variant="outline"
            className="h-9"
            onClick={() => supabase.auth.signInWithOAuth({
              provider: 'google',
              options: {
                redirectTo: 'http://localhost:3000/auth/callback'
              }
            })}
          >
            {/* {googlePending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <GoogleIcon />} */}
            <GoogleIcon /> Continue with Google
          </Button>
          <div className="flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs uppercase tracking-wide text-muted-foreground">or</span>
            <span className="h-px flex-1 bg-border" />
          </div>
        </div>

        <form noValidate className="flex flex-col gap-4">
          <Field id="email">
            <FieldLabel htmlFor="name">Email</FieldLabel>
            <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className="h-9" />
          </Field>
          <Field id="password">
            <FieldLabel htmlFor="name">Password</FieldLabel>
            <Input id="password" name="password" type="password" autoComplete='current-password' placeholder="••••••••" className="h-9" />
          </Field>
          <Button type="submit" className="mt-2 h-9">
            Sign in
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          New to PFT? {" "}
          <Link className="font-medium text-foreground underline-offset-4 hover:underline" href="/auth/sign-up">
            Create one
          </Link>
        </p>
      </div>
    </main>
  )
}

