import { oauthProviderClient } from "@better-auth/oauth-provider/client";
import { createAuthClient } from "better-auth/react";
import { adminClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  // `oauthProviderClient` carries an OAuth sign-in's signed query through /login and /oauth/consent (M2).
  plugins: [adminClient(), oauthProviderClient()],
});
