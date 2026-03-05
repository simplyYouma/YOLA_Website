# CAHIER DES CHARGES : PLATEFORME YOLA PROGRAM
*(Your Online Launch Ally)*

---

## 1. Vision et Genèse du Projet
Le programme **YOLA** est une initiative ambitieuse conçue et développée par **Fatoumata Youma Sokona**, Développeuse Full-Stack, Data Scientist et Graphic Designer. 

**Le constat :** Aujourd'hui, au Mali, d'innombrables commerçants et créateurs dépendent exclusivement de processus manuels sur WhatsApp et Instagram pour vendre. Cette dépendance entraîne un chaos organisationnel : pertes de messages, gestion de stock archaïque, fatigue mentale, et une image de marque freinée dans son expansion.

**La mission :** Transformer ce paysage commercial. YOLA Program n'est pas juste un outil informatique, c'est un partenaire de lancement. L'objectif est d'offrir une structure digitale professionnelle automatisée, esthétique et performante, pour professionnaliser, structurer et faire exploser la croissance des commerces maliens.

---

## 2. Les Offres du Programme
Pour s'adapter à la réalité de chaque marchand, la plateforme propose trois niveaux d'accompagnement :

### A. Pack Lancement (Starter)
* **Cible :** Les petits vendeurs qui démarrent.
* **Prix :** Gratuit (avec hébergement Netlify offert pendant 6 mois).
* **Produit final :** Une mini-boutique "One-Page" générée automatiquement (clonage d'un Template Master) avec intégration WhatsApp directe pour les commandes.

### B. MarketHub Mali (Intermédiaire)
* **Cible :** Les commerces réguliers ayant besoin d'organisation.
* **Prix :** Abonnement mensuel (15 000 - 25 000 FCFA).
* **Produit final :** Intégration dans des Marketplaces thématiques (les "Silos" par type de produit). Le marchand obtient une URL unique, un tableau de bord analytique et un système de commande structuré.

### C. Solution Signature (Premium VIP)
* **Cible :** Les marques ambitieuses voulant une empreinte digitale forte.
* **Prix :** Sur devis (300 000 - 800 000 FCFA).
* **Produit final :** Un site web indépendant, sur mesure. Stratégie de marque complète, design unique, automatisation poussée (gestion de stock, paiements par carte/mobile money), et des "Wow effects" (comme la génération de vidéos d'onboarding personnalisées avec Remotion).

---

## 3. Le YOLA Hub Center (Espace Administrateur)
Pour piloter tout ce système, Youma Sokona bénéficie d'un portail de contrôle central (l'écosystème Admin) :
* **Vue Kanban Dynamique :** Gestion des candidatures reçues via le site vitrine. Colonnes : *Nouvelle Candidature > En Analyse > Acceptée > Refusée > Déployée*.
* **Automatisations Intégrées :** 
  * Envois d'e-mails automatiques (via Resend) pour accuser réception, accepter avec template premium, ou refuser poliment.
  * Génération automatique d'architectures et de sites web.
* **Analytique & Conversions :** Suivi granulaire des performances de chaque site marchand et des taux de conversion de la vitrine YOLA.

---

## 4. Esthétique et "Vibe" Visuelle (UI/UX)
L'identité visuelle est non négociable pour asseoir la légitimité "Premium" du programme :
* **Style Architectural :** Modernisme abstrait, "Dark Mode / Linear Style" fortement inspiré des maquettes Dribbble premiums et de l'esthétique Calmnia.
* **Palette de Couleurs :** Strictement Noir & Blanc, avec des nuances de gris chirurgicales (`#111111`, `#F8F9FA`, `#E5E7EB`). 
* **Structure :** Grilles "Bento" (Bento Grids), cartes arrondies (12-24px), bordures fines (`1px solid`).
* **Micro-interactions :** Animations fluides (via Framer Motion), effets de brillance, typographie ultra-lisible (Geometric Sans-Serif / Inter).
* Francophone avec des devises affichées en **FCFA**.

---

## 5. Exigences Techniques & Écosystème (Senior Level)
* **Infrastructure :** Architecture Dockerisée complète, isolée via un Reverse Proxy (Traefik). Zéro conflit de ports, zéro dépendance hybride.
* **Frontend :** Next.js (App Router), Vanilla CSS Modules (pour une parfaite flexibilité du design B&W sans pollution de classes), PWA implémentée.
* **Backend & Données :** Next.js API Routes, Base de données PostgreSQL centralisée (Cloud Supabase/Neon), ORM Prisma.
* **Intégrations à prévoir :** 
  * *Paiements :* CinetPay / Bizao (Mobile Money : Orange, Moov).
  * *Notifications :* Resend (Emails).
  * *Génération Média :* Remotion (Vidéos).
* **Principes :** No Mock Integrity, System Engineering Discipline, Architecture before Code.

---
*Document rédigé avec l'obsession de la qualité et l'ambition de transformer l'économie numérique malienne.*
