"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSignIn } from "@/hooks/use-signin";
import { useSession } from "@/hooks/use-session";

export const SignInButton = () => {
  const router = useRouter();
  const session = useSession();
  const handleSignIn = useSignIn();

  useEffect(() => {
    if (session?.data) {
      router.push("/notes");
    }
  }, [session, router]);

  return (
    <div className="space-y-4">
      <Button
        onClick={() => handleSignIn("github")}
        className="w-full cursor-pointer"
        variant="outline"
      >
        Sign in with GitHub
      </Button>
      <Button
        disabled={true}
        onClick={() => handleSignIn("google")}
        className="w-full cursor-pointer"
        variant="outline"
      >
        Sign in with Google(Not available)
      </Button>
    </div>
  );
};
