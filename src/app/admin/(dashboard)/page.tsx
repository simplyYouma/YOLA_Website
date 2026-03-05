import { prisma } from "@/lib/prisma";
import ClientDashboard from "./ClientDashboard";

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const applications = await prisma.application.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.8rem", color: "#1e293b", margin: "0 0 0.5rem 0" }}>Tableau de Bord</h1>
        <p style={{ color: "#64748b", margin: 0 }}>Gérez les candidatures et visualisez les statistiques YOLA.</p>
      </div>

      <ClientDashboard initialApplications={applications} />
    </div>
  );
}
