import { Html, Head, Body, Container, Text, Section, Hr, Preview, Button } from '@react-email/components';
import * as React from 'react';

interface DeliveryEmailProps {
  businessName: string;
  siteUrl: string;
}

export const DeliveryEmail = ({
  businessName,
  siteUrl,
}: DeliveryEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>Votre Plateforme YOLA est En Ligne ! 🎉</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Text style={logoText}>YOLA Program</Text>
          </Section>
          <Section style={content}>
            <Text style={heading}>Incroyable Nouvelle pour {businessName} 🚀</Text>
            <Text style={paragraph}>
              L'excellence n'attend pas. C'est avec une immense fierté que nous vous annonçons que votre e-commerce est officiellement en ligne, configuré, et prêt à générer vos premières ventes automatiques.
            </Text>
            
            <Section style={btnContainer}>
              <Button style={button} href={siteUrl}>
                Accéder à Ma Boutique
              </Button>
            </Section>

            <Text style={paragraph}>
              Vos accès administrateurs vous seront envoyés dans un second e-mail sécurisé d'ici quelques minutes.
            </Text>
            <Hr style={hr} />
            <Text style={footerText}>
              Digitaliser le Mali, une plateforme à la fois.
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
  color: '#1E3A8A',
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

const btnContainer = {
  textAlign: 'center' as const,
  margin: '30px 0',
};

const button = {
  backgroundColor: '#1E3A8A',
  borderRadius: '8px',
  color: '#fff',
  fontSize: '16px',
  fontWeight: '600',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'inline-block',
  padding: '14px 24px',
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
