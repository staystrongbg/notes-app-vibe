import { authClient } from "@/lib/auth-client";

export const useSignIn = () => {
  const handleSignIn = async (provider: "github" | "google") => {
    console.log(provider);
    await authClient.signIn.social({
      provider,
      callbackURL:
        provider === "github"
          ? "http://localhost:3000/api/auth/callback/github"
          : "http://localhost:3000/api/auth/callback/google",
    });
  };

  return handleSignIn;
};
