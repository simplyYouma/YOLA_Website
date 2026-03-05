import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import styles from "../admin.module.css";
import Link from "next/link";
import { Copyleft, LayoutDashboard, Settings, User } from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className={styles.adminContainer}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h3>YOLA Hub Center</h3>
          <span className={styles.badge}>Admin</span>
        </div>
        <nav className={styles.sidebarNav}>
          <Link href="/admin" className={styles.navLink}>
            <LayoutDashboard size={20} />
            Tableau de Bord
          </Link>
          <Link href="/admin/settings" className={styles.navLink}>
            <Settings size={20} />
            Configurations
          </Link>
        </nav>
        <div className={styles.sidebarFooter}>
          <div className={styles.adminProfile}>
            <User size={18} />
            <span>{session.user?.email}</span>
          </div>
        </div>
      </aside>
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  );
}
