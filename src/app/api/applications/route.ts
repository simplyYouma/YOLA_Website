import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { render } from '@react-email/render';
import { sendEmail } from '@/lib/mailer';
import { LeadConfirmationEmail } from '@/emails/LeadConfirmationEmail';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { offerType, email, name, phone, ...restData } = body;

        if (!offerType || !email) {
            return NextResponse.json({ error: "Champs requis manquants" }, { status: 400 });
        }

        // Map internal keys to Prisma Enums
        const validOfferType = offerType === 'starter' ? 'STARTER' :
            offerType === 'markethub' ? 'MARKETHUB' :
                offerType === 'premium' ? 'PREMIUM' : 'STARTER';

        // Combine remaining fields into the dynamic formData JSON
        const formData = {
            name,
            phone,
            ...restData
        };

        const application = await prisma.application.create({
            data: {
                offerType: validOfferType,
                email: email,
                formData: formData,
                status: 'NEW'
            }
        });

        // Render the email content as raw HTML
        const emailHtml = await render(
            LeadConfirmationEmail({
                name: name,
                businessName: formData.businessName as string || "votre entreprise",
            })
        );

        // Send Email via Nodemailer
        await sendEmail(email, "Candidature YOLA Program reçue 🚀", emailHtml);

        return NextResponse.json({ success: true, application }, { status: 201 });

    } catch (error) {
        console.error("Error submitting application:", error);
        return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
    }
}
