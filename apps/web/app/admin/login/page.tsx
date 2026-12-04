"use client";

import { Button, FieldError, Input, Label } from "@blsa/ui";
import type { ActionResult } from "@blsa/types";
import { useActionState } from "react";

import { loginAdmin } from "@/lib/actions/admin-auth";

const initial: ActionResult<null> | null = null;

export default function AdminLoginPage() {
  const [state, action, pending] = useActionState(loginAdmin, initial);

  return (
    <main className="mx-auto flex min-h-[calc(100svh-3rem)] w-full max-w-md flex-col justify-center px-6 py-16">
      <p className="eyebrow text-gold-deep">BLSA Platform</p>
      <h1 className="mt-3 font-display text-display-md text-purple-deep">Administrator sign-in</h1>
      <p className="mt-3 text-sm leading-relaxed text-stone-strong">
        Sign in with your administrator credentials. For local development, see{" "}
        <code className="rounded bg-white px-1.5 py-0.5 text-xs">.env</code>.
      </p>

      <form action={action} className="mt-10 space-y-5 rounded-md border border-line bg-white p-6 shadow-soft">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="username" required className="mt-2" defaultValue="admin@blsa.local" />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" autoComplete="current-password" required className="mt-2" />
        </div>
        {state && !state.ok ? <FieldError>{state.error}</FieldError> : null}
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </main>
  );
}
