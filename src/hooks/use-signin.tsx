import { authClient } from "@/lib/auth-client";

export const useSignIn = () => {
  const handleSignIn = async (provider: "github" | "google") => {
    console.log(provider);
    await authClient.signIn.social({
      provider,
      callbackURL:
        provider === "github"
          ? "https://notes-app-vibe.netlify.app/api/auth/callback/github"
          : "https://notes-app-vibe.netlify.app/api/auth/callback/google",
    });
  };

  return handleSignIn;
};
