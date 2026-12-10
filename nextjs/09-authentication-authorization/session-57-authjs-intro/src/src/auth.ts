import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        // در پروژه واقعی: user را از DB پیدا و password را verify کنید
        if (credentials?.email === "test@example.com" && credentials?.password === "password") {
          return { id: "1", email: credentials.email, name: "Test User" };
        }
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
});
