import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminForm, TextInput } from "@/components/admin/forms";
import { Logo } from "@/components/layout/Logo";
import { getAdmin } from "@/lib/auth";
import { loginAction } from "../actions";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin");
  return (
    <main id="main-content" className="grid min-h-dvh place-items-center bg-mist px-5 py-12">
      <div className="w-full max-w-md rounded-2xl border border-line bg-paper p-7 sm:p-10">
        <Logo />
        <h1 className="mb-6 mt-8 text-3xl">Admin sign in</h1>
        <AdminForm action={loginAction} submitLabel="Sign in">
          <TextInput label="Email" name="email" type="email" autoComplete="username" required />
          <TextInput label="Password" name="password" type="password" autoComplete="current-password" required />
        </AdminForm>
      </div>
    </main>
  );
}
