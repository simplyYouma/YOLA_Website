import { Html, Head, Body, Container, Text, Link, Section, Hr, Img, Preview } from '@react-email/components';
import * as React from 'react';

interface LeadConfirmationEmailProps {
  name: string;
  businessName: string;
}

export const LeadConfirmationEmail = ({
  name,
  businessName,
}: LeadConfirmationEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>Votre dossier YOLA Program est en cours d'analyse</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Text style={logoText}>YOLA Program</Text>
          </Section>
          <Section style={content}>
            <Text style={heading}>Félicitations, {name} 🎉</Text>
            <Text style={paragraph}>
              Nous avons bien reçu votre candidature pour <b>{businessName}</b> au sein du YOLA Program.
            </Text>
            <Text style={paragraph}>
              L'excellence digitale de l'Afrique de l'Ouest se construit maintenant. Notre équipe analyse actuellement votre profil et vos besoins spécifiques pour vous préparer la meilleure solution technique.
            </Text>
            <Text style={paragraph}>
              Nous reviendrons vers vous d'ici <b>24h à 48h ouvrées</b> avec une réponse détaillée et vos prochains accès.
            </Text>
            <Hr style={hr} />
            <Text style={footerText}>
              Ne perdez plus aucune vente. Préparez-vous à entrer dans l'élite du e-commerce malien.
            </Text>
            <Text style={footerText}>
              L'Équipe YOLA Program par F. Youma Sokona.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

const main = {
  backgroundColor: '#f6f9fc',
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '40px 20px',
  borderRadius: '16px',
  boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
  maxWidth: '600px',
};

const header = {
  textAlign: 'center' as const,
  marginBottom: '20px',
};

const logoText = {
  fontSize: '24px',
  fontWeight: 'bold',
  color: '#1E3A8A', // Electric Night Blue
  letterSpacing: '-0.5px',
};

const heading = {
  fontSize: '22px',
  fontWeight: '600',
  color: '#0A0A0A',
  marginBottom: '20px',
};

const content = {
  padding: '20px',
};

const paragraph = {
  fontSize: '16px',
  lineHeight: '26px',
  color: '#333333',
  marginBottom: '16px',
};

const hr = {
  borderColor: '#e6ebf1',
  margin: '30px 0',
};

const footerText = {
  fontSize: '14px',
  color: '#8898aa',
  lineHeight: '22px',
  fontStyle: 'italic',
};
