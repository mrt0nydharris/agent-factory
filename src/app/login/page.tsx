import Link from "next/link";
import { LoginForm } from "@/components/login-form";

export const metadata = {
  title: "Sign in · Agent Factory",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          className="mb-8 inline-block text-sm text-foreground/60 transition hover:text-foreground"
        >
          ← Agent Factory
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight">
          Sign in to your factory
        </h1>
        <p className="mt-2 text-sm text-foreground/60">
          Create your assistant or pick up where you left off.
        </p>

        {error && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-950/40 dark:text-red-300">
            {decodeURIComponent(error)}
          </div>
        )}

        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
