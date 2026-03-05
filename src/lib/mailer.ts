import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    service: 'gmail', // Standard configuration for Free Gmail SMTP / Google Workspace
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS, // App password here
    },
});

export const sendEmail = async (to: string, subject: string, html: string) => {
    try {
        const info = await transporter.sendMail({
            from: `"YOLA Program" <${process.env.SMTP_USER}>`,
            to,
            subject,
            html,
        });
        console.log('Email sent: %s', info.messageId);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('Error sending email:', error);
        return { success: false, error };
    }
};
