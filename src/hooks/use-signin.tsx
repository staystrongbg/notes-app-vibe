import { authClient } from "@/lib/auth-client";
import { BASE_URL } from "@/lib/constants";

export const useSignIn = () => {
  const handleSignIn = async (provider: "github" | "google") => {
    await authClient.signIn.social({
      provider,
      callbackURL: `${BASE_URL}/api/auth/callback/${provider}`,
    });
  };

  return handleSignIn;
};
