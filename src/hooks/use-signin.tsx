import { authClient } from "@/lib/auth-client";

export const useSignIn = () => {
  const handleSignIn = async (provider: "github" | "google") => {
    console.log(provider);
    await authClient.signIn.social({
      provider,
      callbackURL:
        provider === "github"
          ? "https://ddamaja-vibe-notes.netlify.app/api/auth/callback/github"
          : "https://ddamaja-vibe-notes.netlify.app/api/auth/callback/google",
    });
  };

  return handleSignIn;
};
