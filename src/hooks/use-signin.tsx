import { authClient } from "@/lib/auth-client";
import { BASE_URL } from "@/lib/constants";

export const useSignIn = () => {
  const handleSignIn = async (provider: "github" | "google") => {
    try {
      await authClient.signIn.social({
        provider,
        callbackURL: `${BASE_URL}/api/auth/callback/${provider}`,
      });
    } catch (error) {
      console.error("Error signing in:", error);
    }
  };

  return handleSignIn;
};
