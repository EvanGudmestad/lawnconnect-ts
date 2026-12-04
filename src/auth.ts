import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { connectToDatabase } from "./db.js";
import { ac, roles } from "./permissions.js";
import { admin } from "better-auth/plugins";
import { roleForNewUser, type SelfServeRole } from "./accountTypes.js";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set - add it to your .env file`);
  return value;
}

const db = await connectToDatabase();

export const auth = betterAuth({
  baseURL: requireEnv("BETTER_AUTH_URL"),
  secret: requireEnv("BETTER_AUTH_SECRET"),
  trustedOrigins: [requireEnv("CLIENT_ORIGIN")],
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true },
  socialProviders: {
    google: {
      clientId: requireEnv("GOOGLE_CLIENT_ID"),
      clientSecret: requireEnv("GOOGLE_CLIENT_SECRET"),
    },
  },

  // The email sign-up form says which kind of account to make, so the new
  // person starts with the right role instead of "no role yet".
  databaseHooks: {
    user: {
      create: {
        before: async (user, ctx) => {
          const role = roleForNewUser(ctx?.path, ctx?.body);
          if (role) return { data: { ...user, role } };
        },
      },
    },
  },

  plugins: [
    admin({
      ac,
      roles,
      adminRoles: ["admin"],
    }),
  ],
});

// For the "Which are you?" step after Google sign-in. The caller must check
// that the person has no role yet; this only writes it.
export async function setOwnRole(
  userId: string,
  role: SelfServeRole,
): Promise<void> {
  const ctx = await auth.$context;
  await ctx.internalAdapter.updateUser(userId, { role });
}
