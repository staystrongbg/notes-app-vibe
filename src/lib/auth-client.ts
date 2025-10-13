import { createAuthClient } from "better-auth/client";
import { BASE_URL } from "./constants";

export const authClient = createAuthClient({
  baseURL: BASE_URL,
});
