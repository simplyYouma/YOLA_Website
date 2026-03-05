import { Html, Head, Body, Container, Text, Section, Hr, Preview, Button } from '@react-email/components';
import * as React from 'react';

interface AcceptedEmailProps {
  businessName: string;
}

export const AcceptedEmail = ({
  businessName,
}: AcceptedEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>Excellente nouvelle ! Votre dossier YOLA est accepté 🎉</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Text style={logoText}>YOLA Hub</Text>
          </Section>
          <Section style={content}>
            <Text style={heading}>Félicitations pour {businessName} ! 🚀</Text>
            <Text style={paragraph}>
              Nous avons le plaisir de vous annoncer que votre candidature a été <strong style={{color: '#111'}}>officiellement acceptée</strong> par notre équipe d'analyse.
            </Text>
            <Text style={paragraph}>
              Votre profil correspond parfaitement à notre vision d'un écosystème e-commerce d'excellence au Mali. Nos équipes techniques vont maintenant procéder à la dernière étape : la création et le déploiement de votre plateforme sur mesure.
            </Text>
            
            <Section style={infoBox}>
              <Text style={infoText}>
                <strong>Prochaine étape :</strong> Le déploiement de votre vitrine. Vous recevrez très bientôt un second email avec le lien vers votre plateforme YOLA et vos accès administrateurs.
              </Text>
            </Section>

            <Text style={paragraph}>
              Préparez-vous à digitaliser vos ventes avec puissance et élégance.
            </Text>
            <Hr style={hr} />
            <Text style={footerText}>
              Digitaliser le Mali, une plateforme à la fois.
            </Text>
            <Text style={footerText}>
              L'Équipe YOLA Program
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

const main = {
  backgroundColor: '#F4F5F0',
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: '#ffffff',
  margin: '40px auto',
  padding: '40px 30px',
  borderRadius: '24px',
  border: '1px solid #E5E7EB',
  boxShadow: '0 20px 50px -10px rgba(0,0,0,0.05)',
  maxWidth: '600px',
};

const header = {
  textAlign: 'center' as const,
  marginBottom: '30px',
};

const logoText = {
  fontSize: '28px',
  fontWeight: '800',
  color: '#111111',
  letterSpacing: '-1px',
};

const heading = {
  fontSize: '22px',
  fontWeight: '700',
  color: '#111111',
  marginBottom: '20px',
  letterSpacing: '-0.5px',
};

const content = {
  padding: '0 10px',
};

const paragraph = {
  fontSize: '16px',
  lineHeight: '26px',
  color: '#555555',
  marginBottom: '20px',
};

const infoBox = {
  backgroundColor: '#f8fafc',
  borderLeft: '4px solid #D4F64D',
  padding: '16px 20px',
  borderRadius: '0 12px 12px 0',
  margin: '30px 0',
};

const infoText = {
  fontSize: '15px',
  lineHeight: '24px',
  color: '#333',
  margin: 0,
};

const hr = {
  borderColor: '#E5E7EB',
  margin: '40px 0 30px',
};

const footerText = {
  fontSize: '14px',
  color: '#8898aa',
  lineHeight: '22px',
  fontStyle: 'italic',
};
