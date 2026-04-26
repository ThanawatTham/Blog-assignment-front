import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authService } from '../api/auth/auth.service';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      async authorize(credentials) {
        const result = await authService.login(credentials);
        if (!result) return null;
        const { user, accessToken } = result;
        return { ...user, accessToken };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.username = user.username;
        token.accessToken = user.accessToken;
      }
      return token;
    },
    session({ session, token }) {
      session.user.username = token.username;
      session.user.accessToken = token.accessToken;
      return session;
    },
  },
});
