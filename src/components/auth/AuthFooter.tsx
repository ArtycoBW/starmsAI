import Link from "next/link";

interface AuthFooterProps {
  mode: "login" | "register" | "forgot";
}

export function AuthFooter({ mode }: AuthFooterProps) {
  if (mode === "login") {
    return (
      <p className="text-sm text-center text-neutral-500 mt-4">
        Don’t have an account?{" "}
        <Link href="/register" className="text-indigo-500 font-semibold hover:underline">
          Sign up
        </Link>
      </p>
    );
  }

  if (mode === "register") {
    return (
      <p className="text-sm text-center text-neutral-500 mt-4">
        Already have an account?{" "}
        <Link href="/login" className="text-indigo-500 font-semibold hover:underline">
          Log in
        </Link>
      </p>
    );
  }

  if (mode === "forgot") {
    return (
      <p className="text-sm text-center text-neutral-500 mt-4">
        Remembered your password?{" "}
        <Link href="/login" className="text-indigo-500 font-semibold hover:underline">
          Log in
        </Link>
      </p>
    );
  }

  return null;
}
