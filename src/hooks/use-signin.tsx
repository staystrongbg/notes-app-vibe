import { authClient } from "@/lib/auth-client";

export const useSignIn = () => {
  const handleSignIn = async (provider: "github" | "google") => {
    const baseURL =
      process.env.NODE_ENV === "production"
        ? process.env.NEXT_PUBLIC_BETTER_AUTH_URL
        : "http://localhost:3000";

    await authClient.signIn.social({
      provider,
      callbackURL: `${baseURL}/api/auth/callback/${provider}`,
    });
  };

  return handleSignIn;
};
