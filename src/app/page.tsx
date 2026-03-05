"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ChevronRight, BarChart3, Rocket, Code, Quote, Gift, X, Star } from "lucide-react";
import styles from "./page.module.css";
import Link from "next/link";
import React from "react";
import ParticlesBackground from "@/components/ui/ParticlesBackground";
import PyramidLogo from "@/components/ui/PyramidLogo";
import Image from "next/image";

const RegistrationCounter = () => {
  const [count, setCount] = React.useState(0);
  const target = 127; // Fake dynamic number

  React.useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      const step = Math.max(1, Math.floor((target - current) / 10));
      if (current < target) {
        current += step;
        setCount(current);
      } else {
        setCount(target);
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.countdownBox} style={{flexDirection: 'column', gap: '0', alignItems: 'center', justifyContent: 'center', padding: '1.5rem 1rem'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
         <span style={{display: 'inline-block', width: '12px', height: '12px', background: 'var(--highlight)', borderRadius: '50%', boxShadow: '0 0 10px var(--highlight)', animation: 'pulse 2s infinite'}} />
         <span className={styles.cdNumber} style={{fontSize: '3rem', fontWeight: 900, lineHeight: 1}}>{count}</span>
      </div>
      <span className={styles.cdLabel} style={{fontSize: '0.9rem', marginTop: '8px', letterSpacing: '1px', textTransform: 'uppercase', color: '#666', fontWeight: 700}}>
         Inscrits au Programme
      </span>
      <style>{`@keyframes pulse { 0% { transform: scale(0.95); opacity: 0.5; } 50% { transform: scale(1.1); opacity: 1; } 100% { transform: scale(0.95); opacity: 0.5; } }`}</style>
    </div>
  );
};

const InstallPWAButton = () => {
  const [deferredPrompt, setDeferredPrompt] = React.useState<any>(null);

  React.useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler as EventListener);
    return () => window.removeEventListener("beforeinstallprompt", handler as EventListener);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      alert("L'application YOLA Program est déjà installée sur votre appareil ou votre navigateur ne la prend pas en charge.");
      return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  return (
    <button onClick={handleInstallClick} className={styles.pwaInstallBtn}>
      <svg viewBox="0 0 384 512" width="16" height="16" fill="currentColor">
         <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.3 48.6-.7 90.4-84.3 103.5-115.3-46.8-23.8-63.5-57.8-62.6-95.3zM252.1 82.2c16.1-20.7 27.6-47.8 24.5-73.6-21.7 1-45.6 13.9-61.7 34.6-14.7 18.7-27.5 48.1-23.7 72.8 23.4 1.5 44.8-13.1 60.9-33.8z"/>
      </svg>
      Download App
    </button>
  );
};

const PhoneFrame = ({ children }: { children: React.ReactNode }) => (
  <div className={styles.phoneOuter}>
    {/* Dynamic Island */}
    <div className={styles.dynamicIsland}>
      <div className={styles.diCamera}></div>
      <div className={styles.diSensor}></div>
    </div>
    
    {/* Top Status Bar Elements */}
    <div className={styles.statusTime}>9:41</div>
    <div className={styles.statusIcons}>
       {/* Signal */}
       <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 8h2v1H1V8zm3-2h2v3H4V6zm3-2h2v5H7V4zm3-2h2v7h-2V2z" fill="currentColor"/></svg>
       {/* Wifi */}
       <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 8.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3zM6 4.5c-1.38 0-2.63.56-3.54 1.46l1.06 1.06A3.49 3.49 0 016 6a3.49 3.49 0 012.48 1.02l1.06-1.06A4.98 4.98 0 006 4.5zM6 .5C3.52.5 1.28 1.5 -.36 3.14l1.06 1.06C1.94 3.03 3.86 2 6 2s4.06 1.03 5.3 2.2l1.06-1.06A7.46 7.46 0 006 .5z" fill="currentColor"/></svg>
       {/* Battery */}
       <svg width="18" height="10" viewBox="0 0 18 10" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="14" height="9" rx="2.5" stroke="currentColor"/><rect x="2" y="2" width="11" height="6" rx="1" fill="currentColor"/><path d="M16 4v2a1 1 0 001-1v0a1 1 0 00-1-1z" fill="currentColor"/></svg>
    </div>

    {/* Phone Home Bar */}
    <div className={styles.homeBar}></div>

    <div className={styles.phoneInner}>
        {children}
    </div>
  </div>
);

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className={styles.main}>
      <ParticlesBackground />
      
      {/* Dynamic Navbar */}
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <PyramidLogo size={28} />
          YOLA Program
        </div>
        <div className={styles.navLinks}>
          <span>Fonctionnalités</span>
          <span>Comment ça marche</span>
          <span>Tarifs</span>
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <Link href="/apply?offer=starter" className="btn-primary" style={{ background: "var(--primary)", color: "white" }}>
            Profiter de la gratuité
          </Link>
        </div>
      </nav>

      {/* ProFinance Style Hero: Split Layout with Lime Green box */}
      <motion.main
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className={styles.heroLayout}
      >
        <div className={styles.heroLeftBox}>
          <motion.div variants={itemVariants} className={styles.giftBadge}>
            <Gift size={16} /> Accès Limité : Votre première vitrine offerte. (Par F. Youma Sokona)
          </motion.div>
          
          <motion.h1 variants={itemVariants} className={styles.heroTitle}>
            Bienvenue au <br />
            <span className={styles.glowText}>YOLA Program.</span><br />
            L'excellence <span style={{fontStyle: 'italic', fontWeight: 500}}>Accessible.</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className={styles.heroSubtitle}>
            Nous aidons les petites entreprises à décoller sur internet sans aucun frais et avec classe.<br/>
            Ne perdez plus de temps et de clients par messages.
            Obtenez instantanément une boutique en ligne design, centralisez toutes vos commandes, 
            et offrez l'expérience premium que votre marque mérite, gratuitement.
          </motion.p>
          
          <motion.div variants={itemVariants} className={styles.heroActions}>
            <Link href="/apply?offer=starter" style={{ textDecoration: 'none' }}>
              <button className={styles.glowButton}>
                Créer Ma Boutique <ChevronRight size={18} />
              </button>
            </Link>
            <InstallPWAButton />
          </motion.div>
          
          {/* Scribble Arrow SVG like ProFinance */}
          <div className={styles.scribbleArrow}>
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 50 Q 100 -20 180 150 M160 140 L180 150 L190 130" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        <div className={styles.heroRightBox}>
          {/* Floating Mockups preserved from original UI context */}
          <div className={styles.phoneStackContainer}>
            <motion.div 
              animate={{ y: [15, -5, 15] }} 
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className={`${styles.mockupSide} ${styles.mockupLeftPos}`}
            >
              <PhoneFrame>
                <Image src="/images/app_skincare_v2.png" alt="Skincare App" fill style={{ objectFit: "cover" }} />
              </PhoneFrame>
            </motion.div>

            <motion.div 
               className={`${styles.mockupCenter} ${styles.mockupCenterPos}`}
               animate={{ y: [0, -15, 0] }}
               transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
            >
              <PhoneFrame>
                <Image src="/images/app_sneakers.png" alt="Sneakers App" fill style={{ objectFit: "cover" }} />
              </PhoneFrame>
            </motion.div>

            <motion.div 
               animate={{ y: [10, 25, 10] }} 
               transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
               className={`${styles.mockupSide} ${styles.mockupRightPos}`}
            >
               <PhoneFrame>
                <Image src="/images/app_fashion.png" alt="Fashion App" fill style={{ objectFit: "cover" }} />
               </PhoneFrame>
            </motion.div>
          </div>
        </div>
      </motion.main>

      {/* Scrolling Ticker Line */}
      <div className={styles.tickerContainer}>
        <div className={styles.tickerTrack}>
          <span>Boutique de Vêtements</span>
          <Star size={18} fill="currentColor" />
          <span>Beauté & Cosmétiques</span>
          <Star size={18} fill="currentColor" />
          <span>Fast Food & Restauration</span>
          <Star size={18} fill="currentColor" />
          <span>Agence de Services</span>
          <Star size={18} fill="currentColor" />
          <span>Vente de Gros</span>
          <Star size={18} fill="currentColor" />
          <span>Électronique</span>
          <Star size={18} fill="currentColor" />
          <span>Prêt-à-porter</span>
          <Star size={18} fill="currentColor" />
          <span>Boutique de Vêtements</span>
        </div>
      </div>

      {/* Why YOLA Section */}
      <section className={styles.whySectionContainer}>
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className={styles.whyHeader}
        >
          <h2 className={styles.hugeTitle}>L'aubaine pour se lancer</h2>
          <p className={styles.hugeSubtitle}>Automatisez votre boutique en ligne à 0 FCFA. Fini les journées débordées par les messages WhatsApp incompréhensibles. Vendez plus, sans effort.</p>
        </motion.div>

        {/* Clean White/Lime Bento Grid matching ProFinance UI */}
        <div className={styles.bentoGridAlt}>
          <motion.div className={styles.bentoLargeAlt} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
             <Quote size={80} className={styles.bentoQuoteIcon} />
             <div className={styles.bentoIconWrapper}><Rocket size={24} /></div>
             <h3>Professionnalisation Radicale</h3>
             <p>Les messages aléatoires sur WhatsApp, c'est utile pour discuter. C'est terrible pour bâtir un empire pérenne. Nous concevons un hub digital où vos clients naviguent avec la fluidité d'une application de classe mondiale.</p>
          </motion.div>
          
          <div className={styles.bentoColumnRight}>
            <motion.div className={styles.bentoSmallAlt} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
               <div className={styles.bentoIconWrapper}><BarChart3 size={24} /></div>
               <h3>Analytics Dédiés</h3>
               <p>Prenez des décisions sur vos ventes basées sur la donnée, pas sur des hypothèses.</p>
            </motion.div>
            <motion.div className={styles.bentoSmallAlt} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
               <div className={styles.bentoIconWrapper}><Code size={24} /></div>
               <h3>Aucun Code Requis</h3>
               <p>Concentrez-vous sur vos ventes, l'équipe YOLA Program s'occupe de l'intégration technique.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Modules mimicking thick massive blocks */}
      <section className={styles.pricingSection}>
        <h2 className={styles.hugeTitleCenter}>Des Offres Pensées <br/>pour votre Croissance</h2>
        <div className={styles.pricingGridAlt}>
           
           {/* MarketHub */}
           <div className={styles.pricingCardMinimal}>
              <div className={styles.pricingTagBlack} style={{background: '#111', color: '#fff'}}>Vendeurs Actifs</div>
              <h3>MarketHub Mali <br/>(Abonnement)</h3>
              <p className={styles.priceNumberLime} style={{color: '#111'}}>15k <span style={{color: '#666'}}>FCFA / mois</span></p>
              <p className={styles.priceDesc}>Boutique complète pour augmenter vos ventes récurrentes.</p>
              <ul className={styles.pricingList}>
                 <li>Catalogue très large (100+ articles)</li>
                 <li>Statistiques de ventes détaillées</li>
                 <li>Paiements Mobile Money intégrés</li>
                 <li>Gestion automatique des stocks</li>
                 <li style={{color: '#CCC'}}>Accompagnement VIP non inclus</li>
              </ul>
              <Link href="/apply?offer=markethub"><button className={styles.pricingBtnOutline}>S'inscrire</button></Link>
           </div>

           {/* Starter Pack (MAIN CENTER) */}
           <div className={`${styles.pricingCardLime} ${styles.glowCard}`}>
              <div className={styles.pricingTagBlack} style={{background: '#000', color: 'var(--highlight)'}}>Limité : Sélection sur dossier</div>
              <h3>Pack Lancement <br/>(Starter)</h3>
              <p className={styles.priceNumberLime}>0 <span>FCFA /ancement</span></p>
              <p className={styles.priceDescLime}>Pour tester votre idée. 100% financé par F. Youma Sokona. (1ère année d'hébergement offerte).</p>
              
              <RegistrationCounter />

              <ul className={styles.pricingListLime}>
                 <li>Design Premium & Ultra-Rapide</li>
                 <li>Catalogue limité pour démarrer vite</li>
                 <li>Prise de commande intelligente</li>
                 <li style={{color: 'rgba(0,0,0,0.5)', textDecoration: 'line-through'}}>Outils d'analyse de vente</li>
                 <li style={{color: 'rgba(0,0,0,0.5)', textDecoration: 'line-through'}}>Paiements par Mobile Money</li>
              </ul>
              <Link href="/apply?offer=starter"><button className={styles.pricingBtnBlack} style={{marginTop: '1rem', position: "relative", zIndex: 20}}>Déposer Ma Candidature Libre</button></Link>
           </div>
           
           {/* Premium */}
           <div className={styles.pricingCardMinimal}>
              <div className={styles.pricingTag}>Sur Devis</div>
              <h3>Solution Signature <br/>(Premium)</h3>
              <p className={styles.priceNumber}>Sur Devis</p>
              <p className={styles.priceDesc}>Pour les grandes marques nécessitant une plateforme unique et complexe.</p>
              <ul className={styles.pricingList}>
                 <li>Boutique codée 100% sur-mesure</li>
                 <li>Espace administrateur complet</li>
                 <li>Serveurs Haute Vitesse Dédiés</li>
                 <li>Intégrations complexes (API, Livraisons)</li>
                 <li>Assistance VIP 24h/7j</li>
              </ul>
              <Link href="/apply?offer=premium"><button className={styles.pricingBtnFilled} style={{background: '#F4F5F0', color: '#111', border: '1px solid #E5E7EB'}}>Demander Un Devis</button></Link>
           </div>

        </div>
      </section>

      {/* Massive Dark Footer */}
      <footer className={styles.footerMassive}>
        <div className={styles.footerTop}>
           <h2 className={styles.footerMegaText}>Get the App <br/>for Free and Start Now</h2>
           <Link href="/apply?offer=starter">
              <button className={styles.footerActionBtn}>Commencer le Design</button>
           </Link>
        </div>
        <div className={styles.footerBottomGrid}>
          <div className={styles.footerBrand}>
            YOLA Program <span className={styles.dotLime}></span>
          </div>
          <div className={styles.footerList}>
            <h4>Ressources</h4>
            <p>Boutiques</p>
            <p>Formations</p>
          </div>
          <div className={styles.footerList}>
            <h4>Entreprise</h4>
            <p>À propos</p>
            <p>Équipe (Youma Sokona)</p>
          </div>
          <div className={styles.footerSubscribe}>
            <h4>Restez Informé</h4>
            <div className={styles.subsInputBox}>
               <input type="email" placeholder="Votre E-mail" />
               <button><ChevronRight size={20}/></button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
