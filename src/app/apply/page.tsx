"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Loader2, ChevronRight, Target, Globe, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import styles from './page.module.css';
import PyramidLogo from '@/components/ui/PyramidLogo';

const variants = {
  enter: (direction: number) => ({ x: direction > 0 ? 30 : -30, opacity: 0 }),
  center: { zIndex: 1, x: 0, opacity: 1 },
  exit: (direction: number) => ({ zIndex: 0, x: direction < 0 ? 30 : -30, opacity: 0 })
};

/* CUSTOM TOAST INTERCEPTOR */
const Toast = ({ message, onClose, type = "error" }: { message: string, onClose: () => void, type?: "error" | "success" }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: -50 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -50 }}
      style={{ position: 'fixed', top: 20, left: '50%', transform: 'translateX(-50%)', background: type === 'error' ? '#EF4444' : '#10B981', color: '#FFF', padding: '12px 24px', borderRadius: '12px', zIndex: 99999, fontWeight: 600, boxShadow: '0 10px 30px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', gap: '10px' }}
    >
      <AlertCircle size={20} />
      {message}
    </motion.div>
  );
};

/* CUSTOM SELECT */
const CustomSelect = ({ name, options, value, onChange, placeholder }: { name: string, options: {label: string, value: string}[], value: string, onChange: (e: any) => void, placeholder: string }) => {
  const [open, setOpen] = useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => { if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedLabel = options.find(o => o.value === value)?.label;

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <div onClick={() => setOpen(!open)} className={styles.select} style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: open ? "#FFF" : "#FCFCFD", borderColor: open ? "#000" : "#E5E7EB", backgroundImage: "none" }}>
        <span style={{ color: value ? "#000" : "#666" }}>{selectedLabel || placeholder}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.2s', width: "16px", color: open ? "#000" : "#999" }}><polyline points="6 9 12 15 18 9"></polyline></svg>
      </div>
      <AnimatePresence>
        {open && (
           <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.15 }} style={{ position: "absolute", top: "100%", left: 0, right: 0, backgroundColor: "#FFF", border: "2px solid #000", borderRadius: "16px", marginTop: "8px", zIndex: 99999, overflow: "hidden", padding: "8px", boxShadow: "0 10px 30px rgba(0,0,0,0.15)", display: "flex", flexDirection: "column", gap: "2px", maxHeight: "250px", overflowY: "auto" }}>
             {options.map(opt => (
               <div key={opt.value} onClick={() => { onChange({ target: { name, value: opt.value } }); setOpen(false); }} style={{ padding: "12px 16px", cursor: "pointer", borderRadius: "10px", backgroundColor: value === opt.value ? "var(--highlight)" : "transparent", color: value === opt.value ? "#000" : "#444", fontWeight: value === opt.value ? "700" : "500", transition: "0.2s", fontSize: "0.95rem" }} onMouseEnter={(e) => { if (value !== opt.value) e.currentTarget.style.backgroundColor = "#F4F5F0" }} onMouseLeave={(e) => { if (value !== opt.value) e.currentTarget.style.backgroundColor = "transparent" }}>{opt.label}</div>
             ))}
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
};

/* SEARCHABLE SELECT FOR COUNTRY */
const SearchableSelect = ({ name, options, value, onChange, placeholder }: { name: string, options: {label: string, value: string}[], value: string, onChange: (e: any) => void, placeholder: string }) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => { if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedLabel = options.find(o => o.value === value)?.label;
  const filteredOptions = options.filter(o => o.label.toLowerCase().includes(search.toLowerCase()));

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <div onClick={() => setOpen(!open)} className={styles.select} style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: open ? "#FFF" : "#FCFCFD", borderColor: open ? "#000" : "#E5E7EB", backgroundImage: "none" }}>
        <span style={{ color: value ? "#000" : "#666", display: "flex", alignItems: "center", gap: "8px" }}><Globe size={18} /> {selectedLabel || placeholder}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.2s', width: "16px", color: open ? "#000" : "#999" }}><polyline points="6 9 12 15 18 9"></polyline></svg>
      </div>
      <AnimatePresence>
        {open && (
           <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.15 }} style={{ position: "absolute", top: "100%", left: 0, right: 0, backgroundColor: "#FFF", border: "2px solid #000", borderRadius: "16px", marginTop: "8px", zIndex: 99999, overflow: "hidden", padding: "8px", boxShadow: "0 10px 30px rgba(0,0,0,0.15)", display: "flex", flexDirection: "column", gap: "2px" }}>
             <input type="text" placeholder="Rechercher..." autoFocus value={search} onChange={(e) => setSearch(e.target.value)} style={{ padding: "10px", borderRadius: "8px", border: "1px solid #E5E7EB", marginBottom: "5px", outline: "none", width: "100%", fontFamily: "inherit" }} />
             <div style={{ maxHeight: "200px", overflowY: "auto" }}>
               {filteredOptions.length === 0 ? <div style={{ padding: "12px", color: "#999", fontSize: "0.9rem", textAlign: "center" }}>Aucun résultat</div> : filteredOptions.map(opt => (
                 <div key={opt.value} onClick={() => { onChange({ target: { name, value: opt.value } }); setOpen(false); setSearch(""); }} style={{ padding: "12px 16px", cursor: "pointer", borderRadius: "10px", backgroundColor: value === opt.value ? "var(--highlight)" : "transparent", color: value === opt.value ? "#000" : "#444", fontWeight: value === opt.value ? "700" : "500", transition: "0.2s", fontSize: "0.95rem" }} onMouseEnter={(e) => { if (value !== opt.value) e.currentTarget.style.backgroundColor = "#F4F5F0" }} onMouseLeave={(e) => { if (value !== opt.value) e.currentTarget.style.backgroundColor = "transparent" }}>{opt.label}</div>
               ))}
             </div>
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
};

/* CUSTOM ELEGANT SLIDER */
const ElegantSlider = ({ value, min, max, step, formatter, onChange }: { value: number, min: number, max: number, step: number, formatter: (val: number) => string, onChange: (val: number) => void }) => {
  const percentage = ((value - min) / (max - min)) * 100;
  return (
    <div style={{ padding: "10px 0", position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", fontWeight: "bold", fontSize: "1.1rem", color: "#111" }}>
        <span>{formatter(value)}</span>
      </div>
      <input 
        type="range" min={min} max={max} step={step} value={value} 
        onChange={(e) => onChange(Number(e.target.value))} 
        style={{ width: "100%", appearance: "none", background: `linear-gradient(to right, #000 0%, #000 ${percentage}%, #E5E7EB ${percentage}%, #E5E7EB 100%)`, height: "8px", borderRadius: "4px", outline: "none", cursor: "pointer" }} 
      />
      <style>{`input[type=range]::-webkit-slider-thumb { appearance: none; width: 24px; height: 24px; background: var(--highlight); border: 4px solid #000; border-radius: 50%; cursor: pointer; transition: 0.2s;} input[type=range]::-webkit-slider-thumb:hover { transform: scale(1.1); }`}</style>
    </div>
  );
};


function ApplicationFormContent() {
  const searchParams = useSearchParams();
  const initOffer = searchParams.get('offer') || 'starter';
  
  const [offerType, setOfferType] = useState(initOffer);
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', businessName: '', socialLinks: '', category: '', country: '',
    challenges: '', businessStatus: '', prevWebsiteAttempt: '', prevWebsiteBlocker: '',
    monthlyCustomersVal: 50, budgetVal: 500000, desiredFeatures: [] as string[]
  });

  const handleChange = (e: any) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleCheckboxChange = (feature: string) => {
    setFormData(prev => ({ ...prev, desiredFeatures: prev.desiredFeatures.includes(feature) ? prev.desiredFeatures.filter(f => f !== feature) : [...prev.desiredFeatures, feature] }));
  };

  const nextStep = () => {
    if (step === 1 && (!formData.name || !formData.email || !formData.phone || !formData.businessName || !formData.category || !formData.country)) {
      setToastMessage("Veuillez remplir tous les champs personnels, sélectionner un pays et une catégorie.");
      return;
    }
    setDirection(1);
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setDirection(-1);
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.desiredFeatures.length === 0) {
      setToastMessage("Veuillez sélectionner au moins une fonctionnalité souhaitée.");
      return;
    }

    setLoading(true);
    try {
      const payload = { ...formData, offerType };
      const response = await fetch('/api/applications', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (response.ok) setSuccess(true);
      else setToastMessage("Erreur lors de la soumission. Vérifiez vos informations.");
    } catch (error) {
      setToastMessage("Une erreur technique est survenue.");
    } finally {
      setLoading(false);
    }
  };

  const showToast = (msg: string) => setToastMessage(msg);

  if (success) {
    return (
      <div className={styles.container}>
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={styles.formCard} style={{ textAlign: "center" }}>
          <CheckCircle2 size={80} style={{ color: "var(--highlight)", margin: "0 auto 1.5rem" }} />
          <h1 className={styles.title}>Candidature Transmise avec Succès !</h1>
          <p className={styles.subtitle} style={{ marginBottom: "2rem", fontSize: "1.1rem" }}>L'excellence n'attend pas. Nous allons analyser le profil de <b>{formData.businessName}</b>. Vous recevrez un retour très prochainement sur <b>{formData.email}</b>.</p>
          <Link href="/"><button className={styles.btnNext} style={{ margin: "0 auto" }}>Retourner à l'accueil</button></Link>
        </motion.div>
      </div>
    );
  }

  const countries = [ "Mali", "Sénégal", "Côte d'Ivoire", "Guinée", "Burkina Faso", "Togo", "Bénin", "Niger", "Cameroun", "Gabon", "Congo", "RDC", "Madagascar", "Maroc", "Algérie", "Tunisie", "France", "Canada", "États-Unis", "Autre" ].map(c => ({label: c, value: c}));
  const categoryOptions = [ { label: "Mode & Vêtements", value: "Mode & Vêtements" }, { label: "Beauté & Cosmétiques", value: "Beauté & Cosmétiques" }, { label: "Électronique & Gadgets", value: "Électronique & Gadgets" }, { label: "Restauration & Alimentation", value: "Restauration & Alimentation" }, { label: "Services (Agence, Coach...)", value: "Services" }, { label: "Tech & Logiciel", value: "Tech & Logiciel" }, { label: "Autre", value: "Autre" } ];
  const statusOptions = [ { label: "En projet actif / Lancement imminent", value: "En projet / Lancement" }, { label: "Activité récente (moins de 1 an)", value: "Activité récente (< 1 an)" }, { label: "Business bien établi et rentable", value: "Bien établi (> 1 an)" } ];
  const websiteAttemptOptions = [ { label: "Non, jamais", value: "Non" }, { label: "Oui, mais abandonné (Budget)", value: "Oui (Budget)" }, { label: "Oui, mais abandonné (Complexité technique)", value: "Oui (Complexité)" }, { label: "Oui, j'ai déjà un site mais je veux mieux", value: "Oui (Refonte)" }, { label: "Oui, autre raison", value: "Autre" } ];
  
  const allFeatures = ["Paiement Mobile Money", "Tableau de Bord Analytics", "Gestion de Stock", "Bouton WhatsApp", "Design Sur Mesure", "Système de Réservation", "Suivi de Livraison / Tracking", "Automatisation (IA & Emails)", "Programme de Fidélité"];

  return (
    <div className={styles.container}>
      <AnimatePresence>{toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}</AnimatePresence>

      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={styles.formCard}>
        <Link href="/" className={styles.backLink}><ArrowLeft size={16} /> Retour</Link>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "1rem" }}><PyramidLogo size={40} /></div>
        <h1 className={styles.title}>Rejoindre l'Élite Digitale</h1>
        <p className={styles.subtitle}>{step === 1 && "Étape 1 : Le cœur de votre activité"}{step === 2 && "Étape 2 : Vos objectifs & Stratégie"}{step === 3 && "Étape 3 : Vérification finale"}</p>

        <div className={styles.progressContainer}>
           <div className={styles.progressLine} /><div className={styles.progressLineActive} style={{ width: `${((step - 1) / 2) * 100}%` }} />
           <div className={`${styles.stepNode} ${step >= 1 ? styles.stepNodeCompleted : ''} ${step === 1 ? styles.stepNodeActive : ''}`}>1</div>
           <div className={`${styles.stepNode} ${step >= 2 ? styles.stepNodeCompleted : ''} ${step === 2 ? styles.stepNodeActive : ''}`}>2</div>
           <div className={`${styles.stepNode} ${step >= 3 ? styles.stepNodeCompleted : ''} ${step === 3 ? styles.stepNodeActive : ''}`}>3</div>
        </div>
        
        <AnimatePresence mode="wait" custom={direction}>
          {step === 1 && (
            <motion.div key="step1" custom={direction} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.2 }}>
                <label className={styles.label}>Sélectionnez l'offre convoitée</label>
                <div className={styles.offerPicker}>
                    <div onClick={() => setOfferType('starter')} className={`${styles.offerCard} ${offerType === 'starter' ? styles.offerCardActive : ''}`}>
                      <div className={styles.offerName}>Pack Starter <br/><span style={{fontSize: '0.7rem', color: offerType === 'starter' ? '#000' : 'var(--highlight)', background: offerType === 'starter' ? 'var(--highlight)' : '#000', padding: '2px 6px', borderRadius: '4px'}}>Gratuit (Sur Dossier)</span></div>
                    </div>
                    <div onClick={() => setOfferType('markethub')} className={`${styles.offerCard} ${offerType === 'markethub' ? styles.offerCardActive : ''}`}>
                      <div className={styles.offerName}>MarketHub</div><div className={styles.offerDesc}>15k FCFA / mois</div>
                    </div>
                    <div onClick={() => setOfferType('premium')} className={`${styles.offerCard} ${offerType === 'premium' ? styles.offerCardActive : ''}`}>
                      <div className={styles.offerName}>Premium VIP</div><div className={styles.offerDesc}>Sur Devis</div>
                    </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div className={styles.formGroup}><label className={styles.label}>Votre Nom Complet *</label><input type="text" name="name" onChange={handleChange} value={formData.name} className={styles.input} placeholder="Votre Nom et Prénom" required /></div>
                  <div className={styles.formGroup}><label className={styles.label}>Téléphone / WhatsApp *</label><input type="tel" name="phone" onChange={handleChange} value={formData.phone} className={styles.input} placeholder="+223 00 00 00 00" required /></div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                   <div className={styles.formGroup}><label className={styles.label}>Adresse Email Professionnelle *</label><input type="email" name="email" onChange={handleChange} value={formData.email} className={styles.input} placeholder="contact@mondomaine.com" required /></div>
                   <div className={styles.formGroup}><label className={styles.label}>Pays de résidence *</label><SearchableSelect name="country" options={countries} value={formData.country} onChange={handleChange} placeholder="Sélectionner un pays" /></div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div className={styles.formGroup}><label className={styles.label}>Nom de la Boutique / Entreprise *</label><input type="text" name="businessName" onChange={handleChange} value={formData.businessName} className={styles.input} placeholder="Le nom de votre marque" required /></div>
                  <div className={styles.formGroup}><label className={styles.label}>Catégorie de vente *</label><CustomSelect name="category" options={categoryOptions} value={formData.category} onChange={handleChange} placeholder="Sélectionner" /></div>
                </div>
                
                <div className={styles.formGroup}><label className={styles.label}>Liens Sociaux (Instagram, Facebook, Site Actuel)</label><input type="text" name="socialLinks" onChange={handleChange} value={formData.socialLinks} className={styles.input} placeholder="https://instagram.com/..." /></div>

                <div className={styles.navButtons}><div /><button type="button" className={styles.btnNext} onClick={nextStep}>Continuer vers Stratégie <ChevronRight size={18} /></button></div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" custom={direction} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.2 }}>
                <div className={styles.formGroup}><label className={styles.label}>Où en êtes-vous avec votre activité ? *</label><CustomSelect name="businessStatus" options={statusOptions} value={formData.businessStatus} onChange={handleChange} placeholder="Sélectionner votre statut" /></div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>{offerType === 'starter' ? "Nombre de clients touchés (ou espérés) par mois *" : "Volume de clientèle mensuel actuel *"}</label>
                  <ElegantSlider 
                    value={formData.monthlyCustomersVal} min={10} max={1000} step={10} 
                    onChange={(v) => setFormData({...formData, monthlyCustomersVal: v})}
                    formatter={(val) => val >= 1000 ? "1000+ Clients/mois (Gros volume)" : `Environ ${val} Clients/mois`} 
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>{offerType === 'starter' ? "Combien étiez-vous prêt(e) à investir pour lancer votre plateforme ?" : "Quel est le budget technique alloué pour votre projet ?"}</label>
                  <ElegantSlider 
                    value={formData.budgetVal} min={50000} max={5000000} step={50000} 
                    onChange={(v) => setFormData({...formData, budgetVal: v})}
                    formatter={(val) => val >= 5000000 ? "+ 5.000.000 FCFA (Premium VIP)" : `${val.toLocaleString('fr-FR')} FCFA`} 
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label className={styles.label}>Avez-vous déjà essayé de créer un site ?</label>
                  <CustomSelect name="prevWebsiteAttempt" options={websiteAttemptOptions} value={formData.prevWebsiteAttempt} onChange={handleChange} placeholder="Sélectionner" />
                </div>
                {formData.prevWebsiteAttempt === "Autre" && (
                  <div className={styles.formGroup}><input type="text" name="prevWebsiteBlocker" onChange={handleChange} value={formData.prevWebsiteBlocker} className={styles.input} placeholder="Qu'est-ce qui a bloqué ? Précisez..." /></div>
                )}

                <div className={styles.formGroup} style={{zIndex: 0}}>
                  <label className={styles.label}>Cochez les fonctionnalités dont vous rêvez pour la plateforme *</label>
                  <div className={styles.checkboxGrid} style={{ marginTop: "10px" }}>
                    {allFeatures.map((feature) => (
                      <label key={feature} className={styles.checkboxItem} style={{ background: formData.desiredFeatures.includes(feature) ? "#000" : "#F4F5F0", borderColor: formData.desiredFeatures.includes(feature) ? "#000" : "transparent" }}>
                          <input type="checkbox" checked={formData.desiredFeatures.includes(feature)} onChange={() => handleCheckboxChange(feature)} />
                          <span style={{ color: formData.desiredFeatures.includes(feature) ? "var(--highlight)" : "#111" }}>{feature}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className={styles.formGroup}><label className={styles.label}>Quels sont vos plus gros défis aujourd'hui ? *</label><textarea name="challenges" onChange={handleChange} value={formData.challenges} className={styles.textarea} placeholder="Ex: Garder l'historique de mes ventes, suivre les livraisons, envoyer les prix en DM à répétition..." required /></div>

                <div className={styles.navButtons}><button type="button" className={styles.btnBack} onClick={prevStep}>Retour</button><button type="button" className={styles.btnNext} onClick={nextStep}>Dernière Étape <ChevronRight size={18} /></button></div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" custom={direction} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <div style={{ background: "#000", color: "#FFF", padding: "2rem", borderRadius: "24px", border: "1px solid #E5E7EB", marginBottom: "2rem" }}>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: "1.5rem", color: "var(--highlight)" }}>Récapitulatif de votre demande :</h3>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "1.05rem", color: "#F4F5F0", lineHeight: 1.8 }}>
                    <li><b style={{color: '#FFF'}}>Nom :</b> {formData.name}</li>
                    <li><b style={{color: '#FFF'}}>Boutique :</b> {formData.businessName} ({formData.country})</li>
                    <li><b style={{color: '#FFF'}}>Contact :</b> {formData.email} | {formData.phone}</li>
                    <li><b style={{color: '#FFF'}}>Offre Choisie :</b> <span style={{ padding: "0.4rem 0.8rem", background: "var(--highlight)", color: "#000", borderRadius: "8px", fontSize: "0.85rem", fontWeight: 800 }}>{offerType.toUpperCase()}</span></li>
                  </ul>
                </div>
                <p style={{ fontSize: "0.95rem", color: "#666", marginBottom: "2rem", textAlign: "center" }}>En soumettant cette candidature, vous certifiez l'exactitude des informations fournies. Notre procédure de sélection est stricte afin de garantir la qualité du programme.</p>
                <div className={styles.navButtons}><button type="button" className={styles.btnBack} disabled={loading} onClick={prevStep}>Modifier</button><button type="button" className={styles.btnNext} disabled={loading} onClick={handleSubmit}>{loading ? <Loader2 size={18} className="animate-spin" /> : "Soumettre ma candidature"}</button></div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default function ApplicationForm() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}><Loader2 className="animate-spin" size={32} /></div>}>
      <ApplicationFormContent />
    </Suspense>
  );
}
