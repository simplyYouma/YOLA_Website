import { NextResponse } from 'next/server';

// Placeholder Resend.com Logic
// In production: import { Resend } from 'resend';
// const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
    try {
        const { to, subject, type, data } = await req.json();

        if (!to || !type) {
            return NextResponse.json({ error: "Destinataire ou Type d'email manquant" }, { status: 400 });
        }

        console.log(`[RESEND MOCK] Sending ${type} email to ${to} with subject: ${subject}`);

        // Switch between email types here: (NEW_APP, ACCEPTED, REJECTED, DEPLOYED)
        let emailHtml = `<p>Bonjour,</p><p>Votre demande a été traitée.</p>`;

        if (type === 'ACCEPTED') {
            emailHtml = `
          <h1>Félicitations !</h1>
          <p>Le programme YOLA a accepté votre candidature pour digitaliser <b>${data.businessName || 'votre boutique'}</b>.</p>
          <a href="#" style="padding:10px;background:#111;color:#fff;">Découvrir les prochaines étapes</a>
       `;
        }

        /*
        await resend.emails.send({
          from: 'Youma Sokona <hello@yola.com>',
          to,
          subject: subject || 'Mise à jour YOLA Program',
          html: emailHtml
        });
        */

        return NextResponse.json({ success: true, mocked: true });

    } catch (error) {
        console.error("Email Sending Error:", error);
        return NextResponse.json({ error: "Erreur serveur email" }, { status: 500 });
    }
}
