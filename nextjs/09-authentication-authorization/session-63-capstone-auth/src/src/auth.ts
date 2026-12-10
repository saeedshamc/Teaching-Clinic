import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        const users: Record<string, any> = {
          "admin@test.com": { id: "1", email: "admin@test.com", name: "Admin", role: "admin" },
          "user@test.com": { id: "2", email: "user@test.com", name: "User", role: "user" },
        };
        return users[credentials?.email as string] || null;
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) token.role = (user as any).role;
      return token;
    },
    session({ session, token }) {
      (session.user as any).role = token.role;
      return session;
    },
  },
  pages: { signIn: "/login" },
});
