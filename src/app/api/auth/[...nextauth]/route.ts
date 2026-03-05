import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Admin Login",
            credentials: {
                email: { label: "Email", type: "email", placeholder: "admin@yola.com" },
                password: { label: "Mot de passe", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Email et mot de passe requis");
                }

                const user = await (prisma as any).user.findUnique({
                    where: { email: credentials.email }
                });

                if (!user) {
                    // Si aucun admin n'existe, on crée le premier automatiquement (Secured by Environment in Real App)
                    if (credentials.email === process.env.ADMIN_EMAIL) {
                        const hashedPassword = await bcrypt.hash(credentials.password, 10);
                        const newUser = await (prisma as any).user.create({
                            data: {
                                email: credentials.email,
                                password: hashedPassword,
                                role: 'ADMIN'
                            }
                        });
                        return { id: newUser.id, email: newUser.email, role: newUser.role };
                    }
                    throw new Error("Identifiants incorrects");
                }

                const isPasswordValid = await bcrypt.compare(credentials.password, user.password);

                if (!isPasswordValid) {
                    throw new Error("Identifiants incorrects");
                }

                return { id: user.id, email: user.email, role: user.role };
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = (user as any).role;
                token.id = user.id;
            }
            return token;
        },
        async session({ session, token }) {
            if (token && session.user) {
                (session.user as any).role = token.role;
                (session.user as any).id = token.id;
            }
            return session;
        }
    },
    session: {
        strategy: "jwt",
    },
    pages: {
        signIn: '/admin/login',
    },
    secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
