import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route';
import { render } from '@react-email/render';
import { sendEmail } from '@/lib/mailer';
import { DeliveryEmail } from '@/emails/DeliveryEmail';

export async function POST(req: Request) {
    // Protéger l'API
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ error: "Non Autorisé" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { applicationId } = body;

        if (!applicationId) {
            return NextResponse.json({ error: "ID de candidature manquant" }, { status: 400 });
        }

        // 1. Récupérer le dossier
        const application = await prisma.application.findUnique({
            where: { id: applicationId }
        });

        if (!application) {
            return NextResponse.json({ error: "Candidature introuvable" }, { status: 404 });
        }

        // 2. Mettre à jour le statut
        const updatedApp = await prisma.application.update({
            where: { id: applicationId },
            data: { status: 'DEPLOYED' }
        });

        const businessName = (application.formData as any)?.businessName || "votre entreprise";

        // --- 🔴 LOGIQUE DE DEPLOIEMENT REELLE (API NETLIFY) A INSERER ICI PLUS TARD ---
        // Ex: Clonage de repo, creation du site sur Netlify et generation du domaine YOLA unique.
        const mockSiteUrl = `https://${businessName.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()}.yola.app`;

        // Appel optionnel à un webhook de déploiement Netlify
        if (process.env.NETLIFY_DEPLOY_HOOK) {
            try {
                await fetch(process.env.NETLIFY_DEPLOY_HOOK, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ trigger_title: `Deploy for ${businessName}` })
                });
            } catch (err) {
                console.error("Netlify Hook Trigger Failed", err);
            }
        }
        // -----------------------------------------------------------------------------

        // 3. Générer et Envoyer l'Email Final de Déploiement
        const emailHtml = await render(
            DeliveryEmail({
                businessName,
                siteUrl: mockSiteUrl,
            })
        );

        await sendEmail(application.email, "Votre plateforme YOLA est en ligne ! 🚀", emailHtml);

        return NextResponse.json({ success: true, application: updatedApp }, { status: 200 });

    } catch (error) {
        console.error("Error during deployment:", error);
        return NextResponse.json({ error: "Erreur lors du déploiement" }, { status: 500 });
    }
}
