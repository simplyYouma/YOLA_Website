import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { AppStatus } from '@prisma/client';
import { render } from '@react-email/render';
import { sendEmail } from '@/lib/mailer';
import { AcceptedEmail } from '@/emails/AcceptedEmail';

export async function GET() {
    try {
        const applications = await prisma.application.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json({ applications });
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch applications" }, { status: 500 });
    }
}


export async function PATCH(req: Request) {
    try {
        const { id, status } = await req.json();

        if (!id || !status) {
            return NextResponse.json({ error: "ID and Status required" }, { status: 400 });
        }

        const application = await prisma.application.findUnique({ where: { id } });
        if (!application) return NextResponse.json({ error: "Introuvable" }, { status: 404 });

        const updatedApp = await prisma.application.update({
            where: { id },
            data: { status: status as AppStatus }
        });

        // Trigger Accept email when status === 'ACCEPTED'
        if (status === 'ACCEPTED') {
            const businessName = (application.formData as any)?.businessName || "votre entreprise";
            const emailHtml = await render(
                AcceptedEmail({ businessName })
            );
            await sendEmail(application.email, "Excellente nouvelle : Votre dossier YOLA est accepté ! 🎉", emailHtml);
        }

        // Netlify Deployment Logic should be triggered via `/api/admin/deploy`
        // so we don't automatically deploy just on status change unless wanted.
        // The ClientDashboard handles it explicitly.

        return NextResponse.json({ success: true, application: updatedApp });

    } catch (error) {
        console.error("Failed to update status:", error);
        return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
    }
}
