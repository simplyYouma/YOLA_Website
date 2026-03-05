import { NextResponse } from 'next/server';
import { SignJWT } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'yola_super_secret_dev_key');
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'yolaadmin2026'; // Placeholder secure fallback

export async function POST(req: Request) {
    try {
        const { password } = await req.json();

        if (password !== ADMIN_PASSWORD) {
            return NextResponse.json({ error: "Mot de passe incorrect" }, { status: 401 });
        }

        // Create token
        const token = await new SignJWT({ role: 'admin' })
            .setProtectedHeader({ alg: 'HS256' })
            .setIssuedAt()
            .setExpirationTime('24h') // 1 day expiry
            .sign(JWT_SECRET);

        const response = NextResponse.json({ success: true });

        // Set HTTP-only Cookie
        response.cookies.set({
            name: 'yola_admin_token',
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24, // 1 day
            path: '/',
        });

        return response;

    } catch (error) {
        console.error("Login Error:", error);
        return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
    }
}
