import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                // Mock authentication
                if (credentials?.email && credentials?.password) {
                    if (credentials.password.length < 6) {
                        return null;
                    }

                    return {
                        id: "1",
                        name: "John Doe",
                        email: credentials.email,
                    };
                }
                return null;
            }
        })
    ],
    pages: {
        signIn: "/login",
    },
    session: {
        strategy: "jwt",
    },
    callbacks: {
        async session({ session, token }) {
            if (session.user) {
                // session.user.id = token.sub;
            }
            return session;
        },
    },
};
