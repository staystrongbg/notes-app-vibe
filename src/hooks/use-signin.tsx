import { authClient } from "@/lib/auth-client";

export const useSignIn = () => {
  const handleSignIn = async (provider: "github" | "google") => {
    await authClient.signIn.social({
      provider,
      callbackURL:
        "/https://ddamaja-vibe-notes.netlify.app/api/auth/callback/github",
    });
  };

  return handleSignIn;
};
