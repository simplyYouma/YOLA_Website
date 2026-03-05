import { withAuth } from "next-auth/middleware";

export default withAuth({
    callbacks: {
        authorized: ({ req, token }) => {
            // Vérifier si le chemin commence par /admin
            // Sauf /admin/login qui est géré différemment (non protégé par ce middleware)
            if (req.nextUrl.pathname.startsWith("/admin") && !req.nextUrl.pathname.startsWith("/admin/login")) {
                return token?.role === "ADMIN";
            }
            return true; // Les autres routes sont libres (si non /admin)
        },
    },
    pages: {
        signIn: "/admin/login",
    },
});

export const config = {
    matcher: ["/admin/:path*"],
};
