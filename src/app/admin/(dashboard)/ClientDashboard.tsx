"use client";

import React, { useState } from 'react';
import styles from '../admin.module.css';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Calendar, CheckCircle2, Clock, Mail, MoreHorizontal, PackageOpen } from 'lucide-react';

export default function ClientDashboard({ initialApplications }: { initialApplications: any[] }) {
  const [apps, setApps] = useState(initialApplications);

  const stats = {
    total: apps.length,
    pending: apps.filter(a => a.status === 'NEW').length,
    accepted: apps.filter(a => a.status === 'ACCEPTED').length,
  };

  // Recharts Data Prep
  const offerData = [
    { name: 'Starter', value: apps.filter(a => a.offerType === 'STARTER').length },
    { name: 'MarketHub', value: apps.filter(a => a.offerType === 'MARKETHUB').length },
    { name: 'Premium', value: apps.filter(a => a.offerType === 'PREMIUM').length },
  ];
  const COLORS = ['#D4F64D', '#A3E635', '#4D7C0F']; // YOLA Greens

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'NEW': return <span style={{ background: '#FEF3C7', color: '#B45309', padding: '6px 12px', borderRadius: '99px', fontSize: '11px', fontWeight: '700' }}>NOUVEAU</span>;
      case 'ANALYSIS': return <span style={{ background: '#E0E7FF', color: '#4338CA', padding: '6px 12px', borderRadius: '99px', fontSize: '11px', fontWeight: '700' }}>EN ANALYSE</span>;
      case 'ACCEPTED': return <span style={{ background: '#DCFCE7', color: '#15803D', padding: '6px 12px', borderRadius: '99px', fontSize: '11px', fontWeight: '700' }}>ACCEPTÉ</span>;
      case 'DEPLOYED': return <span style={{ background: '#D1FAE5', color: '#047857', padding: '6px 12px', borderRadius: '99px', fontSize: '11px', fontWeight: '700' }}>DÉPLOYÉ</span>;
      default: return <span style={{ background: '#F1F5F9', color: '#475569', padding: '6px 12px', borderRadius: '99px', fontSize: '11px', fontWeight: '700' }}>REFUSÉ</span>;
    }
  };

  const handleDeploy = async (appId: string) => {
    try {
      if (!confirm("Voulez-vous générer et déployer la vitrine pour ce client ?")) return;

      const res = await fetch('/api/admin/deploy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationId: appId })
      });

      if (res.ok) {
        alert("Plateforme générée et e-mail envoyé avec succès !");
        setApps(apps.map(a => a.id === appId ? { ...a, status: 'DEPLOYED' } : a));
      } else {
        alert("Une erreur est survenue lors du déploiement.");
      }
    } catch (e) {
      console.error(e);
      alert("Erreur de connexion serveur.");
    }
  };

  return (
    <>
      <div className={styles.topMetrics}>
        <div className={`${styles.metricCard} ${styles.metricTotal}`}>
          <div className={styles.metricHeader}>
            <PackageOpen size={22} /> <span>Total Dossiers</span>
          </div>
          <div className={styles.metricValue}>{stats.total}</div>
        </div>
        <div className={`${styles.metricCard} ${styles.metricPending}`}>
          <div className={styles.metricHeader}>
            <Clock size={22} /> <span>En Attente</span>
          </div>
          <div className={styles.metricValue}>{stats.pending}</div>
        </div>
        <div className={`${styles.metricCard} ${styles.metricAccepted}`}>
          <div className={styles.metricHeader}>
            <CheckCircle2 size={22} /> <span>Validés</span>
          </div>
          <div className={styles.metricValue}>{stats.accepted}</div>
        </div>
      </div>

      <div className={styles.dashboardGrid}>
        
        {/* Kanban / Liste des Leads */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>Dernières candidatures</h2>
          
          <div className={styles.leadList}>
            {apps.length === 0 ? (
              <div className={styles.emptyState}>Aucun dossier reçu.</div>
            ) : (
              apps.map((app) => (
                <div key={app.id} className={styles.leadCard}>
                  <div className={styles.leadInfo}>
                    <div className={styles.leadNameRow}>
                      <strong className={styles.leadName}>{app.formData.businessName || app.formData.name}</strong>
                      {getStatusBadge(app.status)}
                    </div>
                    <div className={styles.leadMeta}>
                      <span className={styles.metaItem}><Calendar size={14} /> {new Date(app.createdAt).toLocaleDateString()}</span>
                      <span className={styles.metaDivider}>|</span>
                      <span className={styles.metaItem}><Mail size={14} /> {app.email}</span>
                      <span className={styles.metaDivider}>|</span>
                      <span className={styles.offerBadge}>{app.offerType}</span>
                    </div>
                  </div>
                  <div className={styles.actions}>
                    {app.status !== 'DEPLOYED' && app.status !== 'REJECTED' && (
                      <button 
                        onClick={() => handleDeploy(app.id)}
                        className={styles.btnDeploy}
                      >
                        Déployer
                      </button>
                    )}
                     <button className={styles.btnMore}><MoreHorizontal size={20} /></button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Analytics Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className={styles.panel}>
            <h2 className={styles.panelTitle}>Répartition par Offre</h2>
            <div style={{ height: '220px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={offerData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {offerData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Légende Custom */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '15px' }}>
              {offerData.map((entry, index) => (
                <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 500 }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: COLORS[index] }} />
                  {entry.name}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
