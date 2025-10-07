"use client";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function SignInButtons() {
  const router = useRouter();
  const { data: session } = useQuery({
    queryKey: ["session"],
    queryFn: () => authClient.getSession(),
  });

  useEffect(() => {
    if (session?.data) {
      router.push("/notes");
    }
  }, [session, router]);

  const handleSignIn = async (provider: "github" | "google") => {
    await authClient.signIn.social({
      provider,
      callbackURL: "/notes",
    });
  };

  return (
    <div className="space-y-4">
      <Button
        onClick={() => handleSignIn("github")}
        className="w-full"
        variant="outline"
      >
        Sign in with GitHub
      </Button>
      <Button
        onClick={() => handleSignIn("google")}
        className="w-full"
        variant="outline"
      >
        Sign in with Google
      </Button>
    </div>
  );
}