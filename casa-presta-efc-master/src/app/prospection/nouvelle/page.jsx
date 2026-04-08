'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Plus, ChevronDown, CalendarDays, Clock3, ChevronLeft, Trash2, X, Upload, Check, Pencil, Search, Clock, RefreshCcw, CheckCircle2, Send, ThumbsUp, XCircle, Download, FileText, Calculator, Mail, MessageCircle, Users } from 'lucide-react';
import styles from './nouvelle.module.css';
import SearchableSelect from '@/components/SearchableSelect';

/* ─── Data: Grille Tarifaire EFC ─── */
const GRILLE_TARIFAIRE = [
  { famille: 'Manutention', code: 'M.1', label: 'Entrée en stock', unite: 'Palette/Palox', tarif: 35, tarif2: null, periode: null, periode2: null, color: '#00B4D8' },
  { famille: 'Manutention', code: 'M.3', label: 'Préparation et chargement cross dock', unite: 'Palette', tarif: 50, tarif2: null, periode: null, periode2: null, color: '#00B4D8' },
  { famille: 'Manutention', code: 'M.4', label: 'Préparation et chargement colis', unite: 'Palette/Palox pickée', tarif: 20, tarif2: null, periode: null, periode2: null, color: '#00B4D8' },
  { famille: 'Congélation', code: 'C.1', label: 'Congélation -35°C', unite: 'Tonne brute', tarif: 450, tarif2: null, periode: 'Forfait/op.', periode2: null, color: '#A855F7' },
  { famille: 'Stockage positif', code: 'EP.1', label: 'Entreposage frais >= 1T/palette', unite: 'Tonne brute', tarif: 200, tarif2: 50, periode: '28 jours', periode2: '7 jours', color: '#22C55E' },
  { famille: 'Stockage positif', code: 'EP.2', label: 'Entreposage frais < 1T/palette', unite: 'Palette/Palox', tarif: 200, tarif2: 50, periode: '28 jours', periode2: '7 jours', color: '#22C55E' },
  { famille: 'Stockage positif', code: 'EP.3', label: 'Entreposage fruits importés', unite: 'Tonne brute', tarif: 100, tarif2: 50, periode: '14 jours', periode2: '7 jours', color: '#22C55E' },
  { famille: 'Stockage positif', code: 'EP.4.1', label: 'Campagne pomme de terre (caisse EFC)', unite: 'Caisse', tarif: 22.5, tarif2: 3.75, periode: '4,5 mois', periode2: '15 jours', color: '#F59E0B' },
  { famille: 'Stockage positif', code: 'EP.4.2', label: 'Campagne pomme de terre (caisse client)', unite: 'Caisse', tarif: 17.5, tarif2: 3, periode: '4,5 mois', periode2: '15 jours', color: '#F59E0B' },
  { famille: 'Stockage positif', code: 'EP.5.1', label: 'Campagne pomme de saison (caisse EFC)', unite: 'Caisse', tarif: 25, tarif2: 3.75, periode: '5 mois', periode2: '15 jours', color: '#F59E0B' },
  { famille: 'Stockage positif', code: 'EP.5.2', label: 'Campagne pomme de saison (caisse client)', unite: 'Caisse', tarif: 18.75, tarif2: 3, periode: '5 mois', periode2: '15 jours', color: '#F59E0B' },
  { famille: 'Stockage positif', code: 'EP.6.1', label: 'Fruits locaux frais (caisse EFC)', unite: 'Caisse', tarif: 7.5, tarif2: 1.75, periode: '28 jours', periode2: '7 jours', color: '#F59E0B' },
  { famille: 'Stockage positif', code: 'EP.6.2', label: 'Fruits locaux frais (caisse client)', unite: 'Caisse', tarif: 6, tarif2: 1.5, periode: '28 jours', periode2: '7 jours', color: '#F59E0B' },
  { famille: 'Stockage négatif', code: 'EN.1', label: 'Entreposage congelé >= 1T/palette', unite: 'Tonne brute', tarif: 250, tarif2: 65, periode: '28 jours', periode2: '7 jours', color: '#3B82F6' },
  { famille: 'Stockage négatif', code: 'EN.2', label: 'Entreposage congelé < 1T/palette', unite: 'Palette/Palox', tarif: 250, tarif2: 65, periode: '28 jours', periode2: '7 jours', color: '#3B82F6' },
  { famille: 'Stockage négatif', code: 'EN.3', label: 'Entreposage beurre congelé', unite: 'Tonne brute', tarif: 200, tarif2: 50, periode: '28 jours', periode2: '7 jours', color: '#3B82F6' },
  { famille: 'Location chambre', code: 'L.1.P', label: 'Chambre petit module (Positif)', unite: 'Forfait/mois', tarif: 23500, tarif2: null, periode: '30 jours', periode2: null, color: '#F97316' },
  { famille: 'Location chambre', code: 'L.1.N', label: 'Chambre petit module (Négatif)', unite: 'Forfait/mois', tarif: 30000, tarif2: null, periode: '30 jours', periode2: null, color: '#F97316' },
  { famille: 'Location chambre', code: 'L.2.P', label: 'Chambre grand module (Positif)', unite: 'Forfait/mois', tarif: 72000, tarif2: null, periode: '30 jours', periode2: null, color: '#F97316' },
  { famille: 'Location chambre', code: 'L.2.N', label: 'Chambre grand module (Négatif)', unite: 'Forfait/mois', tarif: 92500, tarif2: null, periode: '30 jours', periode2: null, color: '#F97316' },
  { famille: 'Location chambre', code: 'L.3.P', label: 'Chambre polyvalente CP28 (Positif)', unite: 'Forfait/mois', tarif: 105000, tarif2: null, periode: '30 jours', periode2: null, color: '#F97316' },
  { famille: 'Location chambre', code: 'L.3.N', label: 'Chambre polyvalente CP28 (Négatif)', unite: 'Forfait/mois', tarif: 135000, tarif2: null, periode: '30 jours', periode2: null, color: '#F97316' },
  { famille: 'Assurance', code: 'A.1', label: 'Assurance congélation', unite: '% valeur déclarée/op.', tarif: 0.2, tarif2: null, periode: '/opération', periode2: null, color: '#EF4444', note: '0,20% de la valeur déclarée' },
  { famille: 'Assurance', code: 'A.2', label: 'Assurance entreposage', unite: '% valeur déclarée', tarif: 0.2, tarif2: null, periode: '/28 jours', periode2: null, color: '#EF4444', note: '0,20% de la valeur déclarée' },
  { famille: 'Assurance', code: 'A.3', label: 'Assurance chambre dédiée', unite: '% valeur déclarée', tarif: 0.2, tarif2: null, periode: '/30 jours', periode2: null, color: '#EF4444', note: '0,20% de la valeur déclarée' },
];

const FAMILLES = ['Congélation', 'Stockage positif', 'Stockage négatif', 'Location chambre'];
const FAMILLES_COLORS = Object.fromEntries(GRILLE_TARIFAIRE.map(p => [p.famille, p.color]));
const getPrestationsByFamille = (famille) => famille ? GRILLE_TARIFAIRE.filter(p => p.famille === famille) : [];
const getPrestationByCode = (code) => GRILLE_TARIFAIRE.find(p => p.code === code) ?? null;

function getQuantiteFields(unite) {
  if (!unite) return [];
  if (unite === 'Tonne brute') return [
    { key: 'tonnage', label: 'Tonnage brut (T)', placeholder: '0.000' },
    { key: 'palettes', label: 'Nb. palettes', placeholder: '0' }
  ];
  if (unite.startsWith('Palette')) return [
    { key: 'poidsKg', label: 'Poids (T)', placeholder: '0.000' },
    { key: 'palettes', label: 'Nb. palettes', placeholder: '0' },
  ];
  if (unite === 'Caisse') return [{ key: 'caisses', label: 'Nb. caisses', placeholder: '0' }];
  if (unite === 'Forfait/mois') return [{ key: 'mois', label: 'Nb. mois', placeholder: '1' }];
  if (unite.startsWith('%')) return [{ key: 'valeur', label: 'Valeur déclarée (MAD)', placeholder: '0' }];
  return [{ key: 'qte', label: 'Quantité', placeholder: '0' }];
}

const REFERENTIEL_PRODUITS = {
  'Fruits & légumes': {
    Frais: ['Pomme de terre', 'Tomate', 'Oignon', 'Carotte', 'Courgette', 'Poivron', 'Concombre', 'Laitue', 'Chou-fleur', 'Brocoli', 'Ail', 'Haricot vert', 'Piment', 'Céleri', 'Autre'],
    Surgelé: ['Petits pois', 'Épinards', 'Maïs', 'Haricots verts', 'Mélange légumes', 'Frites', 'Autre'],
    Sec: ['Lentilles', 'Pois chiches', 'Haricots secs', 'Fèves', 'Figues', 'Dattes', 'Autre'],
    Conditionné: ['Tomate pelée', 'Concentré tomate', 'Conserve légumes', 'Autre'],
    Vrac: ['Pomme de terre vrac', 'Oignon vrac', 'Agrumes vrac', 'Autre'],
  },
  Viande: {
    Bovine: ['Carcasse bœuf', 'Demi-carcasse', 'Quartier avant', 'Quartier arrière', 'Viande hachée', 'Abats', 'Autre'],
    Ovine: ['Carcasse agneau', 'Gigot', 'Épaule', 'Abats ovins', 'Autre'],
    Volaille: ['Poulet entier', 'Poulet découpé', 'Dinde', 'Canard', 'Abats', 'Autre'],
    Transformée: ['Merguez', 'Kefta', 'Brochettes', 'Charcuterie halal', 'Saucisse', 'Autre'],
  },
  Poisson: {
    Blanc: ['Sole', 'Merlu', 'Dorade', 'Bar', 'Cabillaud', 'Autre'],
    Gras: ['Sardine', 'Maquereau', 'Thon', 'Saumon', 'Anchois', 'Autre'],
    'Fruits de mer': ['Crevette', 'Seiche', 'Calmar', 'Poulpe', 'Moule', 'Crabe', 'Autre'],
    Surgelé: ['Filet surgelé', 'Crevettes surgelées', 'Mélange surgelé', 'Autre'],
    Transformé: ['Conserve sardine', 'Conserve thon', 'Autre'],
  },
  'Produits laitiers': {
    Lait: ['Lait frais pasteurisé', 'Lait UHT', 'Lait écrémé', 'Lait concentré', 'Lait en poudre'],
    Fromage: ['Fromage frais', 'Fromage fondu', 'Fromage râpé', 'Autre'],
    Beurre: ['Beurre doux', 'Beurre demi-sel', 'Beurre pâtisserie', 'Margarine'],
    Yaourt: ['Yaourt nature', 'Yaourt aromatisé', 'Yaourt à boire', 'Lben', 'Crème fraîche'],
  },
  Glaces: {
    Artisanale: ['Glace crème', 'Sorbet fruit', 'Granité', 'Autre'],
    Industrielle: ['Bac 5L', 'Bac 10L', 'Cônes', 'Bâtonnets', 'Sandwichs glacé', 'Autre'],
    MP: ['Mix à glace', 'Stabilisants', 'Arômes', 'Pâte pralinée', 'Autre'],
  },
  Pharmaceutique: {
    Médicaments: ['Médicaments réfrigérés', 'Vaccins', 'Insuline', 'Antibiotiques', 'Autre'],
    'MP pharma': ['API', 'Excipients', 'Autre'],
    Dispositifs: ['Dispositifs médicaux', 'Consommables', 'Autre'],
  },
  Autre: { Autre: ['Produit non listé'] },
};
const CATEGORIES_PRODUIT = Object.keys(REFERENTIEL_PRODUITS);
const getSousCategories = (cat) => cat ? Object.keys(REFERENTIEL_PRODUITS[cat] ?? {}) : [];
const getProduits = (cat, sousCat) => cat && sousCat ? (REFERENTIEL_PRODUITS[cat]?.[sousCat] ?? []) : [];

function getRemiseBareme(taux) {
  if (taux === null || taux === undefined) return null;
  if (taux > 70) return { min: 5, max: 10, label: 'Taux > 70%', color: 'var(--accent)' };
  if (taux > 50) return { min: 10, max: 15, label: '50% < Taux ≤ 70%', color: '#f2994a' };
  return { min: 15, max: 20, label: 'Taux ≤ 50%', color: 'var(--danger)' };
}

const TAUX_OCCUPATION = {
  'Stockage positif': 78,
  'Stockage négatif': 63,
  'Congélation': 45,
  'Manutention': 82,
  'Location chambre': 55,
  'Assurance': null,
};

function getCalculatedMontant(l, p) {
  if (!p) return 0;
  let qte = 0;
  if (p.unite === 'Tonne brute') qte = parseFloat(l.qtValues?.tonnage) || 0;
  else if (p.unite.startsWith('Palette')) {
    const isStockage = p.famille === 'Stockage positif' || p.famille === 'Stockage négatif' || p.famille === 'Stockage negatif';
    qte = isStockage ? ((parseFloat(l.qtValues?.poidsKg) || 0) * 1000) : (parseFloat(l.qtValues?.palettes) || 0);
  }
  else if (p.unite === 'Caisse') qte = parseFloat(l.qtValues?.caisses) || 0;
  else if (p.unite === 'Forfait/mois') qte = parseFloat(l.qtValues?.mois) || 0;
  else if (p.unite.startsWith('%')) qte = parseFloat(l.valProduit) || 0;
  else qte = parseFloat(l.qtValues?.qte) || 0;

  if (p.code.startsWith('A.')) return (qte * p.tarif) / 100;
  return qte * p.tarif;
}






/* ─── RemiseEngine Component ─── */
function RemiseEngine({ codePresta, data, onChange }) {
  const prestation = getPrestationByCode(codePresta);
  const famille = prestation?.famille ?? null;
  const taux = famille ? (TAUX_OCCUPATION[famille] ?? null) : null;
  const bareme = getRemiseBareme(taux);
  const jaugeColor = taux === null ? 'var(--muted)' : taux > 70 ? 'var(--accent)' : taux > 50 ? '#f2994a' : 'var(--danger)';

  const [modeRemise, setModeRemise] = useState('taux');
  const [remiseSaisie, setRemiseSaisie] = useState('');
  const [remiseDevis, setRemiseDevis] = useState('');
  const [dateDebutDevis, setDateDebutDevis] = useState('');
  const [dateFinDevis, setDateFinDevis] = useState('');
  const [motifDevis, setMotifDevis] = useState('');
  const [fichierDevis, setFichierDevis] = useState(null);
  const [modeManifest, setModeManifest] = useState(false);
  const fichierRef = useRef(null);

  if (!codePresta) return (
    <div className={styles.ligneEmpty}>
      Sélectionner une prestation pour afficher les options de remise
    </div>
  );

  const remiseNum = parseFloat(remiseSaisie);
  const remiseValide = !!(bareme && remiseSaisie !== '' && remiseNum >= bareme.min && remiseNum <= bareme.max);
  const remiseHorsBorne = !!(bareme && remiseSaisie !== '' && !remiseValide);
  const remiseDevisNum = parseFloat(remiseDevis);
  const devisComplet = remiseDevisNum > 0 && !!motifDevis && !!fichierDevis && !!dateDebutDevis && !!dateFinDevis;

  return (
    <div className={styles.remiseEngine}>
      {/* Tabs */}
      <div className={styles.remiseTabs}>
        <div
          className={`${styles.remiseTab} ${modeRemise === 'taux' ? styles.remiseTabActive : ''}`}
          style={modeRemise === 'taux' ? { background: 'rgba(242,153,74,0.08)', borderColor: '#f2994a', color: '#f2994a' } : {}}
          onClick={() => setModeRemise('taux')}
        >Remise taux d&apos;occupation</div>
        <div
          className={`${styles.remiseTab} ${modeRemise === 'devis' ? styles.remiseTabActive : ''}`}
          onClick={() => setModeRemise('devis')}
        >Remise sur devis contradictoire</div>
      </div>

      {/* TAUX MODE */}
      {modeRemise === 'taux' && (
        <>
          <div className={styles.occupationHeader}>
            <div className={styles.occupationBadges}>
              <span className={styles.ligneCardLabel}>Taux d&apos;occupation secteur</span>
              <span className={styles.badge} style={{ background: `${jaugeColor}22`, color: jaugeColor }}>{famille ?? codePresta}</span>
              <span className={styles.badge} style={{ background: 'var(--accent-soft)', color: 'var(--muted)' }}>{codePresta}</span>
            </div>
            <span className={styles.occupationValue} style={{ color: jaugeColor }}>
              {taux !== null ? `${taux}%` : 'N/A'}
            </span>
          </div>

          {/* Gauge */}
          <div className={styles.gaugeTrack}>
            <div className={styles.gaugeFill} style={{ width: `${taux ?? 0}%`, background: jaugeColor }} />
            <div className={styles.gaugeMark} style={{ left: '50%' }} />
            <div className={styles.gaugeMark} style={{ left: '70%' }} />
          </div>
          <div className={styles.gaugeLabels}>
            <span>0%</span><span>50%</span><span>70%</span><span>100%</span>
          </div>

          {/* Bareme cards */}
          <div className={styles.baremeGrid}>
            {[
              { label: 'Taux > 70%', plage: '5% - 10%', color: 'var(--accent)', active: taux !== null && taux > 70 },
              { label: '50% < Taux ≤ 70%', plage: '10% - 15%', color: '#f2994a', active: taux !== null && taux > 50 && taux <= 70 },
              { label: 'Taux ≤ 50%', plage: '15% - 20%', color: 'var(--danger)', active: taux !== null && taux <= 50 },
            ].map((row) => (
              <div key={row.label} className={`${styles.baremeCard} ${row.active ? styles.baremeCardActive : ''}`}
                style={row.active ? { background: `${row.color}12`, borderColor: row.color } : {}}>
                <div className={styles.baremeLabel} style={{ color: row.color }}>{row.label}</div>
                <div className={styles.baremeValue} style={{ color: row.active ? row.color : 'var(--muted)' }}>{row.plage}</div>
                <div className={styles.baremeSub}>sur tarif stockage</div>
                {row.active && <div className={styles.baremeApplicable} style={{ color: row.color }}>✓ Applicable</div>}
              </div>
            ))}
          </div>

          {/* Remise input */}
          <div className={styles.gridTwo}>
            <div className={styles.field}>
              <label>Remise demandée (%)</label>
              <div className={styles.remiseInputWrap}>
                <input
                  type="number"
                  min={bareme?.min} max={bareme?.max}
                  placeholder={bareme ? `Entre ${bareme.min}% et ${bareme.max}%` : '0'}
                  value={remiseSaisie}
                  onChange={e => setRemiseSaisie(e.target.value)}
                  style={{ borderColor: remiseHorsBorne ? 'var(--danger)' : remiseValide ? 'var(--accent)' : undefined }}
                />
                <span className={styles.remisePercent}>%</span>
              </div>
              {remiseHorsBorne && <div className={styles.remiseValid} style={{ color: 'var(--danger)' }}>Hors barème — accord Direction Générale requis</div>}
              {remiseValide && <div className={styles.remiseValid} style={{ color: 'var(--accent)' }}>Dans le barème — soumis à accord Direction BU</div>}
            </div>
          </div>
        </>
      )}

      {/* DEVIS MODE */}
      {modeRemise === 'devis' && (
        <div>
          <div className={styles.devisInfoBanner}>
            <div className={styles.devisInfoTitle}>REMISE SUR DEVIS CONTRADICTOIRE / DOCUMENT JUSTIFICATIF</div>
            <div className={styles.devisInfoText}>
              Une remise motivée peut être accordée sur la base d&apos;un devis contradictoire ou tout autre document probant. Elle est soumise à l&apos;accord du Directeur de la BU avant toute application.
            </div>
          </div>
          <div className={styles.gridTwo} style={{ marginBottom: '12px' }}>
            <div className={styles.field}>
              <label>Remise demandée (%)</label>
              <div className={styles.remiseInputWrap}>
                <input type="number" min="0" max="100" placeholder="Ex : 12" value={remiseDevis} onChange={e => setRemiseDevis(e.target.value)}
                  style={{ borderColor: remiseDevisNum > 0 ? 'var(--accent)' : undefined }} />
                <span className={styles.remisePercent}>%</span>
              </div>
            </div>
          </div>
          <div className={styles.gridTwo} style={{ marginBottom: '12px' }}>
            <div className={styles.field}>
              <label>Du</label>
              <div className={styles.inputShell}>
                <input type="date" value={dateDebutDevis} onChange={e => setDateDebutDevis(e.target.value)} />
              </div>
            </div>
            <div className={styles.field}>
              <label>Au</label>
              <div className={styles.inputShell}>
                <input type="date" value={dateFinDevis} onChange={e => setDateFinDevis(e.target.value)} />
              </div>
            </div>
          </div>
          <div className={styles.field} style={{ marginBottom: '12px' }}>
            <label>Motif / contexte justificatif</label>
            <div className={styles.textareaShell}>
              <textarea placeholder="Décrire le contexte qui justifie cette remise : offre concurrente reçue, situation commerciale particulière, volume stratégique, partenariat long terme..." rows={3} value={motifDevis} onChange={e => setMotifDevis(e.target.value)} />
            </div>
          </div>

          {/* Upload zone */}
          <div className={styles.field} style={{ marginBottom: '12px' }}>
            <label>Document justificatif (devis contradictoire, offre concurrente, note...)</label>
            <div className={`${styles.uploadZone} ${fichierDevis ? styles.uploadZoneActive : ''}`} onClick={() => fichierRef.current?.click()}>
              <span className={styles.uploadIcon}>{fichierDevis ? '✓' : '📎'}</span>
              <div className={styles.uploadInfo}>
                <div className={styles.uploadInfoLabel} style={fichierDevis ? { color: 'var(--success)' } : {}}>
                  {fichierDevis ? fichierDevis.name : 'Joindre un document justificatif'}
                </div>
                <div className={styles.uploadInfoSub}>
                  {fichierDevis ? `${(fichierDevis.size / 1024).toFixed(0)} Ko` : 'Devis contradictoire, offre concurrente, note de contexte — PDF, DOC, JPG'}
                </div>
              </div>
              {fichierDevis && (
                <button className={styles.uploadRemoveBtn} onClick={e => { e.stopPropagation(); setFichierDevis(null); }}>×</button>
              )}
            </div>
            <input ref={fichierRef} type="file" accept=".pdf,.doc,.docx,.jpg,.png" style={{ display: 'none' }} onChange={e => setFichierDevis(e.target.files?.[0] ?? null)} />
          </div>

          {/* Completeness check */}
          <div className={styles.devisStatus} style={{ background: devisComplet ? 'rgba(0,154,115,0.06)' : '#fbfbfb', borderColor: devisComplet ? 'var(--success)' : undefined }}>
            <div className={styles.devisStatusRow}>
              <span className={styles.devisStatusIcon}>{devisComplet ? '✓' : '…'}</span>
              <div>
                <div className={styles.devisStatusLabel} style={{ color: devisComplet ? 'var(--success)' : 'var(--muted)' }}>
                  {devisComplet ? 'Dossier complet — prêt pour soumission à la Direction BU' : 'Dossier incomplet'}
                </div>
                {!devisComplet && (
                  <div className={styles.devisStatusMissing}>
                    {!remiseDevisNum && 'Remise manquante  '}
                    {!motifDevis && 'Motif manquant  '}
                    {!fichierDevis && 'Document justificatif manquant'}
                  </div>
                )}
              </div>
            </div>
          </div>

          {devisComplet && (
            <div className={styles.progressSteps}>
              {[
                { label: 'Saisie commercial', color: 'var(--accent)', done: true },
                { label: 'Soumission Direction', color: '#f2994a', done: false },
                { label: 'Accord / Refus', color: 'var(--muted)', done: false },
              ].map((s, i) => (
                <div key={s.label} className={styles.progressStep}>
                  <div className={styles.progressDot} style={{ background: s.done ? s.color : 'var(--line)' }} />
                  <span className={styles.progressLabel} style={{ color: s.done ? s.color : 'var(--muted)' }}>{s.label}</span>
                  {i < 2 && <span className={styles.progressSep}>›</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}



      {/* Global note */}
      <div className={styles.remiseGlobalNote}>
        <div className={styles.remiseGlobalDot} />
        <span className={styles.remiseGlobalText}>
          Toute remise est soumise à accord du Directeur de la BU — valable par client, par période et tonnage définis.
        </span>
      </div>
    </div>
  );
}

/* ─── LignePrestation Component ─── */
function LignePrestation({ idx, data, onChange, onUpdateQt, onRemove }) {
  const { famille, codePresta, categorie, sousCat, produit, produitManual, qtValues, valProduit, temperature, showDetails, startingDate, endingDate, duration, hasRemise, hasManifest, produitsChambre } = data;

  const currentProduitsChambre = produitsChambre && produitsChambre.length > 0
    ? produitsChambre
    : [{ categorie: '', sousCat: '', produit: '', palettes: '', poidsKg: '', prix: '', congelation: false, valeur: '' }];

  const updateProdChambre = (pIdx, field, val) => {
    const newList = [...currentProduitsChambre];
    newList[pIdx] = { ...newList[pIdx], [field]: val };
    if (field === 'categorie') { newList[pIdx].sousCat = ''; newList[pIdx].produit = ''; }
    if (field === 'sousCat') { newList[pIdx].produit = ''; }
    onChange('produitsChambre', newList);
  };

  const addProdChambre = () => {
    onChange('produitsChambre', [...currentProduitsChambre, { categorie: '', sousCat: '', produit: '', palettes: '', poidsKg: '', prix: '', congelation: false, valeur: '' }]);
  };

  const removeProdChambre = (pIdx) => {
    if (currentProduitsChambre.length <= 1) {
      onChange('produitsChambre', [{ categorie: '', sousCat: '', produit: '', palettes: '', poidsKg: '', prix: '', congelation: false, valeur: '' }]);
      return;
    }
    const newList = currentProduitsChambre.filter((_, i) => i !== pIdx);
    onChange('produitsChambre', newList);
  };

  useEffect(() => {
    if (startingDate && endingDate) {
      const start = new Date(startingDate);
      const end = new Date(endingDate);
      if (!isNaN(start) && !isNaN(end) && end >= start) {
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (duration !== `${diffDays} jours`) {
          onChange('duration', `${diffDays} jours`);
        }
      } else if (duration !== '') {
        onChange('duration', '');
      }
    } else if (duration !== '') {
      onChange('duration', '');
    }
  }, [startingDate, endingDate, duration, onChange]);

  const prestation = getPrestationByCode(codePresta);
  const prestations = getPrestationsByFamille(famille);
  const quantiteFields = getQuantiteFields(prestation?.unite ?? '');
  const familleColor = famille ? (FAMILLES_COLORS[famille] ?? 'var(--line)') : 'var(--line)';

  const getDisplayUnit = (unit) => {
    if (!unit) return 'U.O.';
    const u = unit.toLowerCase();
    if (u.includes('tonne')) return 'T';
    if (u.includes('palette')) return 'Pal.';
    if (u.includes('caisse')) return 'Caisse';
    if (u.includes('colis')) return 'Colis';
    return unit.split(' ')[0] || 'U.O.';
  };

  const unitLabel = getDisplayUnit(prestation?.unite);

  const handleFamille = (v) => { onChange('famille', v); onChange('codePresta', ''); };
  const handleCode = (v) => { onChange('codePresta', v); };
  const handleCategorie = (v) => { onChange('categorie', v); onChange('sousCat', ''); onChange('produit', ''); onChange('produitManual', ''); };
  const handleSousCat = (v) => { onChange('sousCat', v); onChange('produit', ''); onChange('produitManual', ''); };
  const hasOtherManualEntered = (
    (produit === 'AUTRE' && (produitManual || '').trim()) ||
    currentProduitsChambre.some((p) => p.produit === 'AUTRE' && (p.produitManual || '').trim())
  );
  const shouldShowTechniqueValidation = (() => {
    if (!prestation) return false;
    const temp = (temperature ?? '').toString().trim();
    if (!temp) return false;

    const isStockage = famille === 'Stockage positif' || famille === 'Stockage négatif' || famille === 'Stockage negatif';
    const isCongelation = famille === 'Congélation' || codePresta === 'C.1';
    const isLocationChambre = famille === 'Location chambre';
    const showRange = isStockage || isCongelation || isLocationChambre;

    if (!showRange) return true;

    const isNeg = famille === 'Stockage négatif' || famille === 'Stockage negatif' || isCongelation || (isLocationChambre && codePresta?.includes('.N'));
    const defaultVal = isNeg ? '-18' : '4';
    return !!data.isTempManual || temp !== defaultVal;
  })();

  return (
    <div className={styles.ligneCard} style={{ borderColor: `${familleColor}55`, borderLeftColor: familleColor }}>
      {/* Header */}
      <div className={styles.ligneCardHeader}>
        <span className={styles.ligneCardLabel}>Ligne {idx + 1}</span>
        <button type="button" className={styles.ligneDeleteBtn} onClick={onRemove}>
          <Trash2 size={14} />
        </button>
      </div>

      {/* Famille + Code */}
      <div className={styles.gridTwo} style={{ marginBottom: '12px' }}>
        <div className={styles.field}>
          <label>Type de prestation</label>
          <div className={styles.inputShell}>
            <select value={famille} onChange={e => handleFamille(e.target.value)}>
              <option value="" disabled>Sélectionner...</option>
              {FAMILLES.map(f => <option key={f}>{f}</option>)}
            </select>
            <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
          </div>
        </div>
        <div className={styles.field}>
          <label>Sous-type de prestation</label>
          <div className={styles.inputShell} style={{ opacity: famille ? 1 : 0.5 }}>
            <select value={codePresta} onChange={e => handleCode(e.target.value)} disabled={!famille}>
              <option value="">{famille ? 'Sélectionner la prestation...' : '— Famille requise —'}</option>
              {prestations.map(p => <option key={p.code} value={p.code}>{p.code} — {p.label}</option>)}
            </select>
            <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
          </div>
        </div>
      </div>

      {/* Tarif info panel */}
      {prestation && (
        <div className={styles.tarifInfoGrid} style={{ borderColor: `${prestation.color}33` }}>
          <div>
            <div className={styles.tarifInfoLabel}>Unité d&apos;œuvre</div>
            <div className={styles.tarifInfoValue}>{prestation.unite}</div>
          </div>
          <div>
            <div className={styles.tarifInfoLabel}>Tarif {prestation.periode ?? ''}</div>
            <div className={styles.tarifInfoValueAccent} style={{ color: prestation.color }}>
              {prestation.code.startsWith('A.') ? `${prestation.tarif}%` : `${prestation.tarif.toLocaleString('fr-MA')} DH`}
            </div>
          </div>
          {prestation.tarif2 !== null && (
            <div>
              <div className={styles.tarifInfoLabel}>Tarif complémentaire {prestation.periode2 ?? ''}</div>
              <div className={styles.tarifInfoValueAccent} style={{ color: 'var(--muted)' }}>
                {prestation.tarif2.toLocaleString('fr-MA')} DH
              </div>
            </div>
          )}
          {(prestation.code.startsWith('EP.4') || prestation.code.startsWith('EP.5') || prestation.code.startsWith('EP.6')) ? (
            <>
              <div className={styles.assuranceCell}>
                <div className={styles.tarifInfoLabel}>Assurance</div>
                <div className={styles.tarifInfoValue}>
                  <span style={{ color: 'var(--success)', fontWeight: 700 }}>Incluse</span>
                </div>
              </div>
              <div>
                <div className={styles.tarifInfoLabel}>Manutention</div>
                <div className={styles.tarifInfoValue}>
                  <span style={{ color: 'var(--success)', fontWeight: 700 }}>Incluse</span>
                </div>
              </div>
            </>
          ) : (
            <div className={styles.assuranceCell}>
              <div className={styles.tarifInfoLabel}>Assurance</div>
              <div className={styles.tarifInfoValue}>
                <span style={{ color: 'var(--muted)' }}>0,20% (Valeur × 0,002)</span>
              </div>
            </div>
          )}
          {prestation.note && (
            <div className={styles.tarifInfoNote}>ℹ {prestation.note}</div>
          )}
        </div>
      )}

      {/* Quantities + product value */}
      {prestation && (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(quantiteFields.length + 1, 4)}, 1fr)`, gap: '12px', marginBottom: '12px' }}>
          {quantiteFields.map(f => (
            <div key={f.key} className={styles.field}>
              <label>{f.label}</label>
              <div className={styles.inputShell}>
                <input type="number" placeholder={f.placeholder} value={qtValues[f.key] ?? ''} onChange={e => onUpdateQt(f.key, e.target.value)} />
              </div>
            </div>
          ))}
          {!(prestation.code.startsWith('EP.4') || prestation.code.startsWith('EP.5') || prestation.code.startsWith('EP.6') || data.addCongelation) && (
            <div className={styles.field}>
              <label>Valeur produit / kg (MAD)</label>
              <div className={styles.inputShell}>
                <input type="number" placeholder="MAD / kg" value={valProduit} onChange={e => onChange('valProduit', e.target.value)} />
              </div>
            </div>
          )}
          {(() => {
            const isStockage = famille === 'Stockage positif' || famille === 'Stockage négatif' || famille === 'Stockage negatif';
            const isCongelation = famille === 'Congélation' || codePresta === 'C.1';
            const isLocationChambre = famille === 'Location chambre';
            const showRange = isStockage || isCongelation || isLocationChambre;

            if (!showRange) {
              return (
                <div className={styles.field}>
                  <label>Température en °C</label>
                  <div className={styles.inputShell}>
                    <input type="number" placeholder="Température déclarée" value={temperature} onChange={e => onChange('temperature', e.target.value)} />
                  </div>
                </div>
              );
            }

            const isNeg = famille === 'Stockage négatif' || famille === 'Stockage negatif' || isCongelation || (isLocationChambre && codePresta?.includes('.N'));
            const minVal = isNeg ? "-18" : "0";
            const maxVal = isNeg ? "0" : "10";
            const defaultVal = isNeg ? "-18" : "4";

            return (
              <div className={styles.field} style={{ minWidth: '220px' }}>
                <label>Température en °C</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', height: '40px' }}>
                  {!data.isTempManual ? (
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px', background: '#f5f5f5', padding: '0 12px', borderRadius: '10px', height: '100%' }}>
                      <input
                        type="range"
                        min={minVal}
                        max={maxVal}
                        step="1"
                        value={temperature || defaultVal}
                        onChange={e => onChange('temperature', e.target.value)}
                        style={{ flex: 1, height: '4px', accentColor: 'var(--accent)' }}
                      />
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, minWidth: '35px', textAlign: 'right', color: 'var(--accent-dark)' }}>
                        {temperature || defaultVal}°
                      </span>
                    </div>
                  ) : (
                    <div className={styles.inputShell} style={{ flex: 1 }}>
                      <input type="text" placeholder="Ex: -18" value={temperature} onChange={e => onChange('temperature', e.target.value)} />
                    </div>
                  )}
                  <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.75rem', color: 'var(--muted)', cursor: 'pointer', margin: 0, fontWeight: 600, whiteSpace: 'nowrap' }}>
                    <input
                      type="checkbox"
                      checked={data.isTempManual || false}
                      onChange={e => {
                        onChange('isTempManual', e.target.checked);
                        if (!e.target.checked) onChange('temperature', defaultVal);
                      }}
                      style={{ width: '14px', height: '14px', accentColor: 'var(--accent)' }}
                    />
                    Autre température
                  </label>
                </div>
              </div>
            );
          })()}
        </div>
      )}
      {shouldShowTechniqueValidation && (
        <div style={{ marginTop: '-2px', marginBottom: '10px', color: 'var(--danger)', fontSize: '0.78rem', fontWeight: 600 }}>
          Tout changement de température nécessite la validation du service Technique.
        </div>
      )}

      {/* Product categorization */}
      {prestation && (
        famille === 'Location chambre' ? (
          <div style={{ marginBottom: '16px', padding: '16px', background: 'rgba(249,115,22,0.03)', border: '1px solid rgba(249,115,22,0.15)', borderRadius: '12px' }}>
            <div className={styles.ligneCardLabel} style={{ marginBottom: '14px', color: '#F97316', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Plus size={14} /> Produits stockés dans la chambre
            </div>
            <div style={{ display: 'grid', gap: '10px' }}>
              {/* Header */}
              {(() => {
                const isRoomNegative = codePresta?.includes('.N');
                const gridCols = isRoomNegative 
                  ? 'minmax(110px, 1fr) minmax(110px, 1fr) minmax(110px, 1fr) 80px 60px 100px 100px 30px' 
                  : 'minmax(120px, 1fr) minmax(120px, 1fr) minmax(120px, 1fr) 100px 70px 30px';
                
                return (
                  <>
                    <div style={{ display: 'grid', gridTemplateColumns: gridCols, gap: '10px', paddingBottom: '4px', borderBottom: '1px solid var(--line)' }}>
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--muted)' }}>Catégorie</span>
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--muted)' }}>Sous-catégorie</span>
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--muted)' }}>Produit spécifique</span>
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--muted)' }}>Pal.</span>
                      {isRoomNegative && (
                        <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--muted)', textAlign: 'center' }}>Congél.</span>
                      )}
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--muted)' }}>{isRoomNegative ? 'VM' : 'Prix / Valeur'}</span>
                      {isRoomNegative && (
                        <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--muted)' }}>Poids (T)</span>
                      )}
                      <span></span>
                    </div>
                    {/* Rows */}
                    {currentProduitsChambre.map((p, pIdx) => (
                      <div key={pIdx} style={{ display: 'grid', gridTemplateColumns: gridCols, gap: '10px', alignItems: 'center' }}>
                        <div className={styles.inputShell}>
                          <select value={p.categorie} onChange={e => updateProdChambre(pIdx, 'categorie', e.target.value)}>
                            <option value="">Sélectionner</option>
                            {CATEGORIES_PRODUIT.map(c => <option key={c}>{c}</option>)}
                          </select>
                          <span className={styles.fieldIcon}><ChevronDown size={14} /></span>
                        </div>
                        <div className={styles.inputShell} style={{ opacity: p.categorie ? 1 : 0.4 }}>
                          <select value={p.sousCat} onChange={e => updateProdChambre(pIdx, 'sousCat', e.target.value)} disabled={!p.categorie}>
                            <option value="">{p.categorie ? 'Sélectionner' : '—'}</option>
                            {getSousCategories(p.categorie).map(sc => <option key={sc}>{sc}</option>)}
                          </select>
                          <span className={styles.fieldIcon}><ChevronDown size={14} /></span>
                        </div>
                        <div className={styles.inputShell} style={{ opacity: p.sousCat ? 1 : 0.4 }}>
                          {p.produit === 'AUTRE' ? (
                            <input 
                              type="text" 
                              placeholder="Nom du produit" 
                              value={p.produitManual || ''} 
                              onChange={e => updateProdChambre(pIdx, 'produitManual', e.target.value)} 
                              onBlur={e => { if (!e.target.value) updateProdChambre(pIdx, 'produit', ''); }}
                              autoFocus
                            />
                          ) : (
                            <>
                              <select value={p.produit} onChange={e => updateProdChambre(pIdx, 'produit', e.target.value)} disabled={!p.sousCat}>
                                <option value="">{p.sousCat ? 'Sélectionner' : '—'}</option>
                                {getProduits(p.categorie, p.sousCat).filter(prod => prod.toLowerCase() !== 'autre').map(prod => <option key={prod}>{prod}</option>)}
                                {p.sousCat && <option value="AUTRE" style={{ fontWeight: 700, color: 'var(--accent)' }}>+ AUTRE</option>}
                              </select>
                              <span className={styles.fieldIcon}><ChevronDown size={14} /></span>
                            </>
                          )}
                        </div>
                        <div className={styles.inputShell}>
                          <input type="number" placeholder="0" value={p.palettes} onChange={e => updateProdChambre(pIdx, 'palettes', e.target.value)} />
                        </div>
                        {isRoomNegative && (
                          <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <input
                              type="checkbox"
                              checked={p.congelation || false}
                              onChange={e => {
                                const checked = e.target.checked;
                                updateProdChambre(pIdx, 'congelation', checked);
                                if (!checked) updateProdChambre(pIdx, 'poidsKg', '');
                              }}
                              style={{ width: '16px', height: '16px', accentColor: 'var(--accent)', cursor: 'pointer' }}
                            />
                          </div>
                        )}

                        <div className={styles.inputShell}>
                          <input
                            type="number"
                            placeholder={p.congelation ? 'Valeur marchandise (VM)' : 'Prix (MAD)'}
                            value={p.prix || ''}
                            required={!!p.congelation}
                            disabled={!p.congelation}
                            onChange={e => updateProdChambre(pIdx, 'prix', e.target.value)}
                          />
                        </div>
                        {isRoomNegative && (
                          <div className={styles.inputShell}>
                            <input
                              type="number"
                              placeholder="Poids (T)"
                              value={p.poidsKg || ''}
                              required={!!p.congelation}
                              disabled={!p.congelation}
                              onChange={e => updateProdChambre(pIdx, 'poidsKg', e.target.value)}
                            />
                          </div>
                        )}
                        
                        <div style={{ display: 'flex', gap: '4px' }}>
                          {pIdx === currentProduitsChambre.length - 1 ? (
                            <button type="button" className={styles.iconBtnSuccess} onClick={addProdChambre} style={{ width: '30px', height: '30px' }}>
                              <Plus size={14} />
                            </button>
                          ) : (
                            <button type="button" className={styles.pDeleteBtn} onClick={() => removeProdChambre(pIdx)} style={{ width: '30px', height: '30px', padding: 0 }}>
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </>
                );
              })()}
            </div>
          </div>
        ) : (
          <div className={((famille === 'Stockage positif' || famille === 'Stockage négatif') ? styles.gridFour : styles.gridThree)} style={{ marginBottom: '12px' }}>
            <div className={styles.field}>
              <label>Catégorie produit</label>
              <div className={styles.inputShell}>
                <select value={categorie} onChange={e => handleCategorie(e.target.value)}>
                  <option value="">Sélectionner</option>
                  {CATEGORIES_PRODUIT.map(c => <option key={c}>{c}</option>)}
                </select>
                <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
              </div>
            </div>
            <div className={styles.field}>
              <label>Sous-catégorie</label>
              <div className={styles.inputShell} style={{ opacity: categorie ? 1 : 0.4 }}>
                <select value={sousCat} onChange={e => handleSousCat(e.target.value)} disabled={!categorie}>
                  <option value="">{categorie ? 'Sélectionner' : '—'}</option>
                  {getSousCategories(categorie).map(sc => <option key={sc}>{sc}</option>)}
                </select>
                <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
              </div>
            </div>
            <div className={styles.field} style={{ minWidth: (produit === 'AUTRE' ? '250px' : 'auto') }}>
              <label>Produit spécifique {produit === 'AUTRE' && <span style={{ color: 'var(--accent)', fontSize: '0.7rem' }}>(Mode manuel)</span>}</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <div className={styles.inputShell} style={{ opacity: sousCat ? 1 : 0.4, flex: produit === 'AUTRE' ? 0.4 : 1 }}>
                  <select value={produit} onChange={e => onChange('produit', e.target.value)} disabled={!sousCat}>
                    <option value="">{sousCat ? 'Sélectionner' : '—'}</option>
                    {getProduits(categorie, sousCat).filter(p => p.toLowerCase() !== 'autre').map(p => <option key={p}>{p}</option>)}
                    {sousCat && <option value="AUTRE" style={{ fontWeight: 700, color: 'var(--accent)' }}>+ AUTRE</option>}
                  </select>
                  <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                </div>
                {produit === 'AUTRE' && (
                  <div className={styles.inputShell} style={{ flex: 0.6 }}>
                    <input 
                      type="text" 
                      placeholder="Saisir le produit..." 
                      value={data.produitManual || ''} 
                      onChange={e => onChange('produitManual', e.target.value)}
                      autoFocus
                    />
                  </div>
                )}
              </div>
            </div>
            {(famille === 'Stockage positif' || famille === 'Stockage negatif' || famille === 'Stockage négatif') && (
              <div className={styles.field}>
                <label>Option Congélation (450 DH / tonne)</label>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: data.addCongelation ? 'rgba(249,115,22,0.08)' : '#fcfcfc',
                    padding: '0 14px',
                    height: '40px',
                    borderRadius: '10px',
                    border: data.addCongelation ? '1px solid rgba(249,115,22,0.3)' : '1px solid var(--line)',
                    cursor: famille === 'Stockage positif' ? 'not-allowed' : 'pointer',
                    opacity: famille === 'Stockage positif' ? 0.6 : 1,
                    transition: 'all 0.2s',
                    width: '100%',
                    userSelect: 'none'
                  }}
                  onClick={() => famille !== 'Stockage positif' && onChange('addCongelation', !data.addCongelation)}
                >
                  <div style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '4px',
                    border: '2px solid',
                    borderColor: (data.addCongelation && famille !== 'Stockage positif') ? '#F97316' : '#ccc',
                    background: (data.addCongelation && famille !== 'Stockage positif') ? '#F97316' : 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s'
                  }}>
                    {data.addCongelation && <Check size={12} color="white" />}
                  </div>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: (data.addCongelation && famille !== 'Stockage positif') ? '#d97706' : 'var(--muted)' }}>
                    {famille === 'Stockage positif' ? 'Congélation non applicable' : data.addCongelation ? 'Congélation incluse' : 'Ajouter congélation'}
                  </span>
                </div>
              </div>
            )}
          </div>
        )
      )}

      {hasOtherManualEntered && (
        <div style={{ marginTop: '8px', marginBottom: '12px', color: 'var(--danger)', fontSize: '0.78rem', fontWeight: 600 }}>
          Ce produit nécessite une validation du service Qualité.
        </div>
      )}

      {/* Product path breadcrumb */}
      {(categorie || sousCat || produit) && (
        <div className={styles.productPath}>
          <span style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>Produit :</span>
          {categorie && <span className={styles.badge} style={{ background: 'rgba(148,194,69,0.12)', color: 'var(--accent-dark)' }}>{categorie}</span>}
          {sousCat && <><span className={styles.productPathSep}>›</span><span className={styles.badge} style={{ background: 'rgba(242,153,74,0.12)', color: '#f2994a' }}>{sousCat}</span></>}
          {produit && <><span className={styles.productPathSep}>›</span><span className={styles.badge} style={{ background: 'rgba(0,154,115,0.12)', color: 'var(--success)' }}>{produit}</span></>}
        </div>
      )}

      {/* Vigilance section */}
      {prestation && (
        <div className={styles.vigilancePanel} style={{ marginBottom: '12px' }}>
          <div className={styles.vigilanceHeader}>
            <Search size={14} style={{ color: 'var(--accent)' }} />
            <span>Vigilance & Calcul automatique</span>
          </div>
          <div className={styles.vigilanceContent}>
            {/* Rule 1: Manutention M1/M2 */}
            {['EP.1', 'EP.2', 'EP.3', 'EN.1', 'EN.2', 'EN.3', 'C.1'].includes(prestation.code) && (
              <div className={styles.vigilanceItem}>
                <Plus size={12} style={{ color: 'var(--success)' }} />
                <span><strong>Manutention À AJOUTER :</strong> Génère automatiquement M.1 (Entrée) à 35 DH/Unité.</span>
              </div>
            )}
            {/* Rule 2: Assurance Campaigns */}
            {(prestation.code.startsWith('EP.4') || prestation.code.startsWith('EP.5') || prestation.code.startsWith('EP.6')) ? (
              <>
                <div className={styles.vigilanceItem}>
                  <Check size={12} style={{ color: 'var(--success)' }} />
                  <span><strong>Assurance INCLUSE :</strong> Le tarif campagne inclut déjà l&apos;assurance.</span>
                </div>
                <div className={styles.vigilanceItem}>
                  <Check size={12} style={{ color: 'var(--success)' }} />
                  <span><strong>Manutention INCLUSE :</strong> Le tarif campagne inclut déjà la manutention (Entrée/Sortie).</span>
                </div>
              </>
            ) : !prestation.code.startsWith('A.') && (
              <div className={styles.vigilanceItem}>
                <Calculator size={12} style={{ color: '#f2994a' }} />
                <span><strong>Assurance 0,20% :</strong> Calculé sur la valeur déclarée (Valeur x 0,002).</span>
              </div>
            )}
            {/* Rule 3: Poids Brut */}
            {['EP.1', 'EP.3', 'EN.1', 'EN.3', 'C.1'].includes(prestation.code) && (
              <div className={styles.vigilanceItem}>
                <Clock size={12} style={{ color: 'var(--accent)' }} />
                <span><strong>Poids Brut :</strong> Utiliser impérativement le tonnage brut (marchandise + emballages).</span>
              </div>
            )}
            {/* Congélation manuelle info */}
            {(() => {
              const isManual = (famille !== 'Stockage positif') && data.addCongelation;
              if (isManual) {
                return (
                  <div className={styles.vigilanceItem}>
                    <CheckCircle2 size={12} style={{ color: '#F97316' }} />
                    <span>
                      <strong>Congélation :</strong> Option sélectionnée (450 DH / tonne).
                    </span>
                  </div>
                );
              }
              return null;
            })()}
            {/* Rule 4: Manutention separately */}
            {!prestation.famille.includes('Manutention') &&
              !['EP.1', 'EP.2', 'EP.3', 'EN.1', 'EN.2', 'EN.3', 'C.1'].includes(prestation.code) &&
              !prestation.code.startsWith('EP.4') &&
              !prestation.code.startsWith('EP.5') &&
              !prestation.code.startsWith('EP.6') && (
                <div className={styles.vigilanceItem}>
                  <Plus size={12} style={{ color: 'var(--accent)' }} />
                  <span><strong>Manutention À AJOUTER :</strong> Facturée séparément (M.1).</span>
                </div>
              )}
          </div>
        </div>
      )}

      {/* Expand toggle */}
      {prestation && (
        <button type="button" className={styles.expandBtn} onClick={() => onChange('showDetails', !showDetails)}>
          <ChevronDown size={14} style={{ transform: showDetails ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          {showDetails ? 'Masquer' : 'Période — Remise — Manifestation d\'intérêt'}
        </button>
      )}

      {/* Expanded details */}
      {showDetails && prestation && (
        <div style={{ marginTop: '14px' }}>
          <div className={styles.gridThree} style={{ marginBottom: '16px' }}>
            <div className={styles.field}>
              <label>Démarrage souhaité</label>
              <div className={styles.inputShell}><input type="date" value={startingDate} onChange={e => onChange('startingDate', e.target.value)} /></div>
            </div>
            <div className={styles.field}>
              <label>Fin souhaitée</label>
              <div className={styles.inputShell}><input type="date" value={endingDate} onChange={e => onChange('endingDate', e.target.value)} /></div>
            </div>
            <div className={styles.field}>
              <label>Durée estimée</label>
              <div className={styles.inputShell} style={{ background: '#f8f8f8' }}>
                <input type="text" placeholder="—" readOnly value={duration || ''} style={{ color: 'var(--text)', fontWeight: 600 }} />
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            {/* Remise Toggle */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px',
              background: '#f8fbfc',
              borderRadius: '8px',
              border: '1px solid var(--line)',
              opacity: hasManifest ? 0.6 : 1,
              cursor: hasManifest ? 'not-allowed' : 'default'
            }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Appliquer une remise ?</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: hasRemise ? 'var(--accent)' : 'var(--muted)' }}>{hasRemise ? 'OUI' : 'NON'}</span>
                <div className={styles.toggleSwitch}
                  style={{
                    background: hasRemise ? 'var(--accent)' : 'var(--line)',
                    cursor: hasManifest ? 'not-allowed' : 'pointer'
                  }}
                  onClick={() => {
                    if (!hasManifest) {
                      onChange('hasRemise', !hasRemise);
                    }
                  }}>
                  <div className={styles.toggleDotSwitch} style={{ left: hasRemise ? 18 : 2 }} />
                </div>
              </div>
            </div>

            {/* Manifestation Toggle */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px',
              background: 'rgba(137,16,202,0.03)',
              borderRadius: '8px',
              border: '1px solid rgba(137,16,202,0.15)',
              opacity: hasRemise ? 0.6 : 1,
              cursor: hasRemise ? 'not-allowed' : 'default'
            }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--violet)' }}>Manifestation d&apos;intérêt ?</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: hasManifest ? 'var(--violet)' : 'var(--muted)' }}>{hasManifest ? 'OUI' : 'NON'}</span>
                <div className={styles.toggleSwitch}
                  style={{
                    background: hasManifest ? 'var(--violet)' : 'var(--line)',
                    cursor: hasRemise ? 'not-allowed' : 'pointer'
                  }}
                  onClick={() => {
                    if (!hasRemise) {
                      onChange('hasManifest', !hasManifest);
                    }
                  }}>
                  <div className={styles.toggleDotSwitch} style={{ left: hasManifest ? 18 : 2 }} />
                </div>
              </div>
            </div>
          </div>

          {hasRemise && (
            <div style={{ marginBottom: '24px', padding: '16px', border: '1px solid var(--line)', borderRadius: '12px', background: '#fff' }}>
              <div className={styles.ligneCardLabel} style={{ marginBottom: '12px', color: 'var(--accent)' }}>Conditions de remise — Barème EFC</div>
              <RemiseEngine codePresta={prestation.code} data={data} onChange={onChange} />
            </div>
          )}

          {hasManifest && (
            <div style={{ marginBottom: '24px', padding: '16px', border: '1px solid rgba(137,16,202,0.2)', borderRadius: '12px', background: 'rgba(137,16,202,0.02)' }}>
              <div className={styles.ligneCardLabel} style={{ marginBottom: '12px', color: 'var(--violet)' }}>Manifestation d&apos;intérêt (Forte demande)</div>
              <div className={styles.manifestDesc} style={{ color: 'var(--violet)', fontSize: '0.85rem', marginBottom: '16px' }}>
                En période de forte demande, la capacité disponible est attribuée au mieux-disant. Le prix minimal est celui de la grille tarifaire. Ce mécanisme est validé par note DG.
              </div>
              <div className={styles.gridFour} style={{ marginBottom: '12px' }}>
                <div className={styles.field}>
                  <label>Capacité disponible (T/m³)</label>
                  <div className={styles.inputShell}>
                    <input type="number" placeholder="Volume" value={data.manifestVolume || ''} onChange={e => onChange('manifestVolume', e.target.value)} />
                  </div>
                </div>
                <div className={styles.field}>
                  <label>Période (Depuis)</label>
                  <div className={styles.inputShell}>
                    <input type="date" value={data.manifestDateDebut || ''} onChange={e => onChange('manifestDateDebut', e.target.value)} />
                  </div>
                </div>
                <div className={styles.field}>
                  <label>Période (Jusqu&apos;au)</label>
                  <div className={styles.inputShell}>
                    <input type="date" value={data.manifestDateFin || ''} onChange={e => onChange('manifestDateFin', e.target.value)} />
                  </div>
                </div>
                <div className={styles.field}>
                  <label>Prix proposé (MAD)</label>
                  <div className={styles.inputShell}>
                    <input type="number" placeholder="Ex: 250" value={data.manifestPrix || ''} onChange={e => onChange('manifestPrix', e.target.value)} />
                  </div>
                </div>
              </div>
              <div className={styles.field}>
                <label>Description de la manifestation</label>
                <div className={styles.textareaShell}>
                  <textarea
                    placeholder="Décrire l'opportunité, le contexte de forte demande, le client, la campagne..."
                    rows={2}
                    value={data.manifestDesc || ''}
                    onChange={e => onChange('manifestDesc', e.target.value)}
                  />
                </div>
              </div>
              <div className={styles.manifestNote} style={{ marginTop: '12px', fontSize: '0.75rem', color: 'var(--muted)', fontStyle: 'italic' }}>
                Ce document sera annexé au rapport et soumis à la Direction Générale pour note de validation.
              </div>
            </div>
          )}
        </div>
      )}

      {/* Empty state */}
      {!prestation && (
        <div className={styles.ligneEmpty}>
          Sélectionner une famille puis une prestation pour continuer
        </div>
      )}
    </div>
  );
}

/* ─── Page ─── */

export default function NouvelleProspectionPage() {
  const PAYMENT_CONDITIONS = ['Virement', 'Chèque', 'Traite'];
  const [phase, setPhase] = useState('prospect');
  const [prospectType, setProspectType] = useState('morale');
  const [discount, setDiscount] = useState('oui');
  const [isCloseModalOpen, setIsCloseModalOpen] = useState(false);
  const [openSendDropdownId, setOpenSendDropdownId] = useState(null);
  const [sendMethodsMap, setSendMethodsMap] = useState({});
  const [devisStatus, setDevisStatus] = useState('À traiter');
  const [dossierStatus, setDossierStatus] = useState('incomplet');
  const [contratStatus, setContratStatus] = useState('généré');
  const [motifs, setMotifs] = useState([]);
  const [uploadedDocs, setUploadedDocs] = useState([]);
  const [tempDocName, setTempDocName] = useState('');
  const [tempDocType, setTempDocType] = useState('');
  const [isSendDropdownOpen, setIsSendDropdownOpen] = useState(false);
  const [selectedCanals, setSelectedCanals] = useState([]);
  const sendDropdownRef = useRef(null);
  const [isPaymentDropdownOpen, setIsPaymentDropdownOpen] = useState(false);
  const paymentDropdownRef = useRef(null);

  // Tabs for Informations prospect
  const [infoTab, setInfoTab] = useState('generale'); // 'generale' | 'complementaire'
  const [repreLegaux, setRepreLegaux] = useState([
    { id: Date.now(), nom: '', fonction: '', signature: null }
  ]);
  const [compData, setCompData] = useState({
    if: '',
    paymentConditions: [],
    paymentDelay: '',
  });

  // Dynamic addresses and contacts for Info Prospect
  const [addresses, setAddresses] = useState(['']);
  const [contacts, setContacts] = useState([
    { id: Date.now(), nom: '', fonction: '', tel: '', email: '', isPrincipal: false }
  ]);

  const addAddress = () => setAddresses([...addresses, '']);
  const removeAddress = (index) => setAddresses(addresses.filter((_, i) => i !== index));
  const updateAddress = (index, value) => {
    const newAddrs = [...addresses];
    newAddrs[index] = value;
    setAddresses(newAddrs);
  };

  const addContactRow = () => setContacts([...contacts, { id: Date.now(), nom: '', fonction: '', tel: '', email: '', isPrincipal: false }]);
  const deleteContactRow = (id) => setContacts(contacts.filter(c => c.id !== id));
  const updateContactRow = (id, field, value) => {
    setContacts(contacts.map(c => (c.id === id ? { ...c, [field]: value } : c)));
  };
  const setContactPrincipal = (id) => {
    setContacts(contacts.map(c => ({ ...c, isPrincipal: c.id === id })));
  };
  const togglePaymentCondition = (condition) => {
    setCompData(prev => {
      const alreadySelected = prev.paymentConditions.includes(condition);
      return {
        ...prev,
        paymentConditions: alreadySelected
          ? prev.paymentConditions.filter(c => c !== condition)
          : [...prev.paymentConditions, condition],
      };
    });
  };

  useEffect(() => {
    function handleClickOutside(e) {
      if (sendDropdownRef.current && !sendDropdownRef.current.contains(e.target)) {
        setIsSendDropdownOpen(false);
      }
      if (paymentDropdownRef.current && !paymentDropdownRef.current.contains(e.target)) {
        setIsPaymentDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Prestations lignes
  const LIGNE_INITIAL_STATE = { id: Date.now(), famille: '', codePresta: '', categorie: '', sousCat: '', produit: '', produitManual: '', isTempManual: false, showDetails: false, startingDate: '', endingDate: '', duration: '', hasRemise: false, hasManifest: false, manifestPrix: '', manifestDateDebut: '', manifestDateFin: '', manifestVolume: '', manifestDesc: '', manutentionIncluse: false, addCongelation: false, qtValues: {}, valProduit: '', temperature: '' };
  const [lignes, setLignes] = useState([LIGNE_INITIAL_STATE]);
  const addLigne = () => setLignes(prev => [...prev, { ...LIGNE_INITIAL_STATE, id: Date.now() + Math.random() }]);
  const removeLigne = (id) => setLignes(prev => prev.filter(l => l.id !== id));
  const updateLigne = (id, field, value) => setLignes(prev => prev.map(l => l.id === id ? { ...l, [field]: value } : l));
  const updateLigneQt = (id, qtKey, value) => setLignes(prev => prev.map(l => l.id === id ? { ...l, qtValues: { ...l.qtValues, [qtKey]: value } } : l));


  const [formData, setFormData] = useState({
    dateVisite: '',
    commercial: '',
    raisonSociale: '',
    interlocuteur: '',
    nomProspect: '',
    ice: '',
  });

  const addRepreRow = () => {

    setRepreLegaux(prev => [...prev, { id: Date.now(), nom: '', fonction: '', signature: null }]);
  };

  const updateRepreRow = (id, field, value) => {
    setRepreLegaux(prev => prev.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const deleteRepreRow = (id) => {
    if (repreLegaux.length <= 1) return;
    setRepreLegaux(prev => prev.filter(r => r.id !== id));
  };

  const toggleMotif = (motif) => {
    setMotifs(prev => prev.includes(motif) ? prev.filter(m => m !== motif) : [...prev, motif]);
  };
  const needsDirectionValidation = (parseInt(compData.paymentDelay, 10) || 0) > 60;

  const getDisplayName = () => {
    if (prospectType === 'physique') return formData.nomProspect || 'Nom du prospect';
    return formData.raisonSociale || formData.interlocuteur || "Nom de l'entreprise";
  };

  return (
    <>
      <nav className={styles.breadcrumb} aria-label="Fil d'ariane">
        <Link href="/prospection">Prospection</Link>
        <span className={styles.breadcrumbSep}>/</span>
        <Link href="/prospection/nouvelle">Nouvelle prospection</Link>
        <span className={styles.breadcrumbSep}>/</span>
        <span className={styles.breadcrumbCurrent}>
          {phase === 'prospect' && 'Informations'}
          {phase === 'suivi' && 'Rapport de visite'}
        </span>
      </nav>

      <section className={styles.stepper} aria-label="Etapes">
        <div className={styles.steps}>
          <div
            className={`${styles.step} ${phase === 'prospect' ? styles.current : styles.completed}`}
            onClick={() => setPhase('prospect')}
          >
            <span className={styles.stepIndex}>1</span>
            <span>Informations</span>
          </div>
          <div
            className={`${styles.step} ${phase === 'suivi' ? styles.current : ''}`}
            onClick={() => setPhase('suivi')}
          >
            <span className={styles.stepIndex}>2</span>
            <span>Rapport de visite</span>
          </div>
        </div>
      </section>

      {/* ─── Phase 1 : Informations prospect ─── */}
      {phase === 'prospect' && (
        <div className={styles.wizardPage}>
          <section className={styles.panel}>
            <h2 className={styles.panelTitle}>Informations de la visite</h2>
            <div className={styles.gridFour}>
              <div className={styles.field}>
                <label>Nature de prospection</label>
                <div className={styles.inputShell}>
                  <SearchableSelect required defaultValue="">
                    <option value="" disabled>Nature de prospection</option>
                    <option>Visite chez client</option>
                    <option>Visite sur place</option>
                    <option>Telephone</option>
                    <option>Mail</option>
                    <option>Recommandation autre client</option>
                    <option>Salon</option>
                  </SearchableSelect>
                  <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                </div>
              </div>
              <div className={styles.field}>
                <label>Date de la visite</label>
                <div className={styles.inputShell}>
                  <input type="date" value={formData.dateVisite} onChange={e => setFormData({ ...formData, dateVisite: e.target.value })} />
                </div>
              </div>
              <div className={styles.field}>
                <label>Heure</label>
                <div className={styles.inputShell}>
                  <input type="time" />
                </div>
              </div>
              <div className={styles.field}>
                <label>Commercial</label>
                <div className={styles.inputShell}>
                  <input type="text" value="Youssef El Mansouri" readOnly />
                </div>
              </div>
            </div>
          </section>

          <div className={styles.tabBar} role="tablist">
            <button
              type="button"
              className={`${styles.tab} ${infoTab === 'generale' ? styles.activeTab : ''}`}
              onClick={() => setInfoTab('generale')}
            >
              Informations générales
            </button>
            <button
              type="button"
              className={`${styles.tab} ${infoTab === 'complementaire' ? styles.activeTab : ''}`}
              onClick={() => setInfoTab('complementaire')}
            >
              Informations complémentaires
            </button>
          </div>

          <section className={styles.panel}>
            {infoTab === 'generale' ? (
              <>
                <h2 className={styles.panelTitle}>Informations prospect</h2>
                <div className={styles.prospectKind}>
                  <button className={`${styles.kindOption} ${prospectType === 'physique' ? styles.active : ''}`} type="button" onClick={() => setProspectType('physique')}>
                    <span className={styles.toggle}><span className={styles.toggleDot}></span></span>
                    <span>Personne Physique</span>
                  </button>
                  <button className={`${styles.kindOption} ${prospectType === 'morale' ? styles.active : ''}`} type="button" onClick={() => setProspectType('morale')}>
                    <span className={styles.toggle}><span className={styles.toggleDot}></span></span>
                    <span>Personne Morale</span>
                  </button>
                </div>

                {prospectType === 'morale' ? (
                  <div className={styles.gridThree} style={{ marginBottom: '24px' }}>
                    <div className={styles.field}>
                      <label>Raison sociale</label>
                      <div className={styles.inputShell}>
                        <input type="text" placeholder="Nom de l'entreprise" value={formData.raisonSociale} onChange={e => setFormData({ ...formData, raisonSociale: e.target.value })} />
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label>Statut de la société</label>
                      <div className={styles.inputShell}>
                        <SearchableSelect defaultValue="">
                          <option value="" disabled>Sélectionner</option>
                          <option>SARL</option>
                          <option>SA</option>
                          <option>SAS</option>
                          <option>SARL-AU</option>
                          <option>SNC</option>
                        </SearchableSelect>
                        <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label>Activite du prospect</label>
                      <div className={styles.inputShell}>
                        <SearchableSelect required defaultValue="">
                          <option value="" disabled>Secteur d&apos;activite</option>
                          <option>Grossiste alimentaire</option>
                          <option>Import export</option>
                          <option>Transport frigorifique</option>
                        </SearchableSelect>
                        <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label>Région</label>
                      <div className={styles.inputShell}>
                        <SearchableSelect defaultValue="">
                          <option value="" disabled>Sélectionner la région</option>
                          <option>Tanger-Tétouan-Al Hoceïma</option>
                          <option>L&apos;Oriental</option>
                          <option>Fès-Meknès</option>
                          <option>Rabat-Salé-Kénitra</option>
                          <option>Béni Mellal-Khénifra</option>
                          <option>Casablanca-Settat</option>
                          <option>Marrakech-Safi</option>
                          <option>Drâa-Tafilalet</option>
                          <option>Souss-Massa</option>
                          <option>Guelmim-Oued Noun</option>
                          <option>Laâyoune-Sakia El Hamra</option>
                          <option>Dakhla-Oued Ed-Dahab</option>
                        </SearchableSelect>
                        <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label>Commune</label>
                      <div className={styles.inputShell}>
                        <SearchableSelect defaultValue="">
                          <option value="" disabled>Sélectionner la Commune</option>
                          <option>Casablanca (Préfecture)</option>
                          <option>Mohammédia</option>
                          <option>Nouaceur</option>
                          <option>Médiouna</option>
                          <option>Benslimane</option>
                          <option>Berrechid</option>
                          <option>Settat</option>
                          <option>Sidi Bennour</option>
                          <option>El Jadida</option>
                        </SearchableSelect>
                        <span className={styles.fieldIcon}><ChevronDown size={16} /></span>

                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={styles.gridThree} style={{ marginBottom: '24px' }}>
                    <div className={styles.field}>
                      <label>Nom du prospect</label>
                      <div className={styles.inputShell}>
                        <input type="text" placeholder="Nom et prenom" value={formData.nomProspect} onChange={e => setFormData({ ...formData, nomProspect: e.target.value })} />
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label>Activite du prospect</label>
                      <div className={styles.inputShell}>
                        <SearchableSelect required defaultValue="">
                          <option value="" disabled>Secteur d&apos;activite</option>
                          <option>Commerce</option>
                          <option>Import export</option>
                          <option>Transport</option>
                          <option>Services</option>
                        </SearchableSelect>
                        <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label>Région</label>
                      <div className={styles.inputShell}>
                        <SearchableSelect defaultValue="">
                          <option value="" disabled>Sélectionner la région</option>
                          <option>Tanger-Tétouan-Al Hoceïma</option>
                          <option>L&apos;Oriental</option>
                          <option>Fès-Meknès</option>
                          <option>Rabat-Salé-Kénitra</option>
                          <option>Béni Mellal-Khénifra</option>
                          <option>Casablanca-Settat</option>
                          <option>Marrakech-Safi</option>
                          <option>Drâa-Tafilalet</option>
                          <option>Souss-Massa</option>
                          <option>Guelmim-Oued Noun</option>
                          <option>Laâyoune-Sakia El Hamra</option>
                          <option>Dakhla-Oued Ed-Dahab</option>
                        </SearchableSelect>
                        <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label>Commune</label>
                      <div className={styles.inputShell}>
                        <SearchableSelect defaultValue="">
                          <option value="" disabled>Sélectionner la Commune</option>
                          <option>Casablanca (Préfecture)</option>
                          <option>Mohammédia</option>
                          <option>Nouaceur</option>
                          <option>Médiouna</option>
                          <option>Benslimane</option>
                          <option>Berrechid</option>
                          <option>Settat</option>
                          <option>Sidi Bennour</option>
                          <option>El Jadida</option>
                        </SearchableSelect>
                        <span className={styles.fieldIcon}><ChevronDown size={16} /></span>

                      </div>
                    </div>
                  </div>
                )}

                <div className={styles.field} style={{ marginBottom: '24px' }}>
                  <label>Adresses du prospect</label>
                  <div className={styles.addressList}>
                    {addresses.map((addr, idx) => (
                      <div key={idx} className={styles.addressItem} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                        <div className={styles.inputShell} style={{ flex: 1 }}>
                          <input
                            type="text"
                            placeholder={`Adresse ${idx + 1}`}
                            value={addr}
                            onChange={e => updateAddress(idx, e.target.value)}
                          />
                        </div>
                        {addresses.length > 1 && (
                          <button
                            type="button"
                            className={styles.pDeleteBtn}
                            onClick={() => removeAddress(idx)}
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    ))}
                    <button type="button" className={styles.addRepreBtn} onClick={addAddress} style={{ padding: '6px 12px', fontSize: '0.75rem' }}>
                      <Plus size={14} /> Ajouter une adresse
                    </button>
                  </div>
                </div>

                <div className={styles.field}>
                  <label>Liste des contacts</label>
                  <div className={styles.tableContainer} style={{ marginTop: '8px' }}>
                    <table className={styles.repreTable}>
                      <thead>
                        <tr>
                          <th>Nom et prénom</th>
                          <th>Fonction</th>
                          <th>Téléphone</th>
                          <th>Email</th>
                          <th style={{ width: '120px', textAlign: 'center' }}>Principal</th>
                          <th style={{ width: '40px' }}></th>
                        </tr>
                      </thead>
                      <tbody>
                        {contacts.map((contact) => (
                          <tr key={contact.id}>
                            <td>
                              <div className={styles.inputShell}>
                                <input
                                  type="text"
                                  placeholder="Nom complet"
                                  value={contact.nom}
                                  onChange={e => updateContactRow(contact.id, 'nom', e.target.value)}
                                />
                              </div>
                            </td>
                            <td>
                              <div className={styles.inputShell}>
                                <input
                                  type="text"
                                  placeholder="Fonction"
                                  value={contact.fonction}
                                  onChange={e => updateContactRow(contact.id, 'fonction', e.target.value)}
                                />
                              </div>
                            </td>
                            <td>
                              <div className={styles.inputShell}>
                                <input
                                  type="tel"
                                  placeholder="06..."
                                  value={contact.tel}
                                  onChange={e => updateContactRow(contact.id, 'tel', e.target.value)}
                                />
                              </div>
                            </td>
                            <td>
                              <div className={styles.inputShell}>
                                <input
                                  type="email"
                                  placeholder="email@..."
                                  value={contact.email}
                                  onChange={e => updateContactRow(contact.id, 'email', e.target.value)}
                                />
                              </div>
                            </td>
                            <td>
                              <div style={{ display: 'flex', justifyContent: 'center' }}>
                                <input
                                  type="checkbox"
                                  checked={!!contact.isPrincipal}
                                  onChange={() => setContactPrincipal(contact.id)}
                                  aria-label={`Définir ${contact.nom || 'ce contact'} comme contact principal`}
                                />
                              </div>
                            </td>
                            <td>
                              <button
                                type="button"
                                className={styles.pDeleteBtn}
                                onClick={() => deleteContactRow(contact.id)}
                                disabled={contacts.length <= 1}
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <button
                      type="button"
                      className={styles.addRepreBtn}
                      onClick={addContactRow}
                    >
                      <Plus size={16} />
                      Ajouter un contact
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h2 className={styles.panelTitle}>Identifiants & Représentants</h2>
                <div className={styles.gridTwo} style={{ marginBottom: '24px' }}>
                  <div className={styles.field}>
                    <label>ICE</label>
                    <div className={styles.inputShell}>
                      <input
                        type="text"
                        placeholder="ICE"
                        value={formData.ice}
                        onChange={e => setFormData({ ...formData, ice: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label>Identifiant Fiscal (IF)</label>
                    <div className={styles.inputShell}>
                      <input
                        type="text"
                        placeholder="IF"
                        value={compData.if}
                        onChange={e => setCompData({ ...compData, if: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label>Conditions de paiement</label>
                    <div className={styles.multiSelect} ref={paymentDropdownRef}>
                      <div
                        className={styles.multiSelectTrigger}
                        onClick={() => setIsPaymentDropdownOpen(v => !v)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setIsPaymentDropdownOpen(v => !v);
                          }
                        }}
                      >
                        <div className={styles.multiSelectTags}>
                          {compData.paymentConditions.length === 0 ? (
                            <span className={styles.multiSelectPlaceholder}>Sélectionner la condition</span>
                          ) : (
                            compData.paymentConditions.map((condition) => (
                              <span key={condition} className={styles.multiSelectTag}>
                                {condition}
                                <button
                                  type="button"
                                  className={styles.multiSelectTagRemove}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    togglePaymentCondition(condition);
                                  }}
                                  aria-label={`Retirer ${condition}`}
                                >
                                  <X size={10} />
                                </button>
                              </span>
                            ))
                          )}
                        </div>
                      </div>
                      <span className={styles.multiSelectChevron}><ChevronDown size={16} /></span>
                      {isPaymentDropdownOpen && (
                        <div className={styles.multiSelectDropdown}>
                          {PAYMENT_CONDITIONS.map((condition) => (
                            <button
                              key={condition}
                              type="button"
                              className={styles.multiSelectOption}
                              onClick={() => togglePaymentCondition(condition)}
                            >
                              <span>{condition}</span>
                              {compData.paymentConditions.includes(condition) ? <Check size={14} /> : null}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label>Delai de paiement</label>
                    <div className={styles.inputShell}>
                      <SearchableSelect
                        value={compData.paymentDelay}
                        onChange={(e) => setCompData({ ...compData, paymentDelay: e.target.value })}
                      >
                        <option value="" disabled>Sélectionner le délai</option>
                        <option>30 jours</option>
                        <option>60 jours</option>
                        <option>90 jours</option>
                        <option>120 jours</option>
                      </SearchableSelect>
                      <span className={styles.fieldIcon}><ChevronDown size={16} /></span>

                    </div>
                    {needsDirectionValidation && (
                      <div style={{ marginTop: '8px', color: 'var(--danger)', fontSize: '0.78rem', fontWeight: 600 }}>
                        Le devis nécessite une validation préalable de la Direction.
                      </div>
                    )}
                  </div>
                </div>

                <div className={styles.field}>
                  <label>Représentants légaux</label>
                  <div className={styles.tableContainer} style={{ marginTop: '8px' }}>
                    <table className={styles.repreTable}>
                      <thead>
                        <tr>
                          <th>Nom du représentant</th>
                          <th>Fonction</th>
                          <th>Image de signature</th>
                          <th style={{ width: '40px' }}></th>
                        </tr>
                      </thead>
                      <tbody>
                        {repreLegaux.map((repre) => (
                          <tr key={repre.id}>
                            <td>
                              <div className={styles.inputShell}>
                                <input
                                  type="text"
                                  placeholder="Nom complet"
                                  value={repre.nom}
                                  onChange={e => updateRepreRow(repre.id, 'nom', e.target.value)}
                                />
                              </div>
                            </td>
                            <td>
                              <div className={styles.inputShell}>
                                <input
                                  type="text"
                                  placeholder="Fonction"
                                  value={repre.fonction}
                                  onChange={e => updateRepreRow(repre.id, 'fonction', e.target.value)}
                                />
                              </div>
                            </td>
                            <td>
                              <div className={styles.signatureUpload}>
                                <input
                                  type="file"
                                  id={`sig-${repre.id}`}
                                  hidden
                                  onChange={e => updateRepreRow(repre.id, 'signature', e.target.files[0]?.name)}
                                />
                                <label htmlFor={`sig-${repre.id}`} className={styles.sigLabel}>
                                  <Upload size={14} />
                                  <span>{repre.signature || 'Choisir une image'}</span>
                                </label>
                              </div>
                            </td>
                            <td>
                              <button
                                type="button"
                                className={styles.pDeleteBtn}
                                onClick={() => deleteRepreRow(repre.id)}
                                disabled={repreLegaux.length <= 1}
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <button
                      type="button"
                      className={styles.addRepreBtn}
                      onClick={addRepreRow}
                    >
                      <Plus size={16} />
                      Ajouter un représentant
                    </button>
                  </div>
                </div>
              </>
            )}
          </section>

          {/* Prestations souhaitées — Card system */}
          <section className={styles.panel}>
            <div className={styles.panelHeaderRow}>
              <h2 className={styles.panelTitle} style={{ marginBottom: 0 }}>Prestations souhaitées</h2>
              <button
                type="button"
                className={styles.addRepreBtn}
                onClick={addLigne}
              >
                <Plus size={16} /> Ajouter une ligne
              </button>
            </div>
            <div style={{ marginTop: '12px' }}>
              {lignes.map((l, index) => (
                <LignePrestation
                  key={l.id}
                  idx={index}
                  data={l}
                  onChange={(field, val) => updateLigne(l.id, field, val)}
                  onUpdateQt={(qtKey, val) => updateLigneQt(l.id, qtKey, val)}
                  onRemove={() => removeLigne(l.id)}
                />
              ))}
            </div>

            {/* Aperçu tarif estimatif */}
            {lignes.some(l => l.codePresta) && (
              <div style={{
                background: '#fcfcfc',
                borderRadius: '12px',
                overflow: 'hidden',
                marginTop: '16px',
                fontFamily: 'var(--font-inter), sans-serif',
                border: '1px solid var(--line)',
                color: 'var(--text)'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '20px 24px',
                  borderBottom: '1px solid var(--line)',
                  background: '#fff'
                }}>
                  <div style={{ width: '4px', height: '24px', background: 'var(--accent)', marginRight: '16px', borderRadius: '4px' }} />
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                      Aperçu Devis Estimatif
                    </h3>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ background: 'var(--accent-soft)', color: 'var(--accent-dark)', padding: '6px 12px', borderRadius: '6px', fontWeight: 700, fontSize: '0.8rem', textAlign: 'center' }}>
                      {lignes.filter(l => l.codePresta).length}<br /><span style={{ fontSize: '0.65rem', opacity: 0.8 }}>LIGNE(S)</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                      Calcul indicatif · Grille EFC<br />v11/2025
                    </div>
                  </div>
                </div>

                <div style={{ padding: '24px' }}>
                  {/* Table header */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(200px, 1fr) 150px 120px 120px',
                    gap: '16px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--muted)',
                    textTransform: 'uppercase',
                    marginBottom: '16px',
                  }}>
                    <div>Prestation</div>
                    <div>Quantité</div>
                    <div>Tarif Unit.</div>
                    <div>Montant HT</div>
                  </div>

                  {/* Rows */}
                  <div style={{ display: 'grid', gap: '16px' }}>
                    {(() => {
                      let prestationsHT = 0;
                      let manutentionHT = 0;
                      let assuranceHT = 0;

                      const renderLineRow = (line, key) => (
                        <div key={key} style={{
                          display: 'grid',
                          gridTemplateColumns: 'minmax(200px, 1fr) 150px 120px 120px',
                          gap: '16px',
                          alignItems: 'center'
                        }}>
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            {line.isSub && <span style={{ color: line.color }}>↳</span>}
                            <span style={{ color: line.color || 'var(--text)', fontSize: '0.85rem', fontWeight: line.isMain ? 800 : 600 }}>{line.code ? `${line.code} ` : ''}{line.label}</span>
                            {line.auto && <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>(auto)</span>}
                          </div>
                          <div style={{ color: 'var(--text)', fontFamily: 'monospace', fontSize: '0.85rem' }}>{line.qte}</div>
                          <div style={{ color: 'var(--text)', fontFamily: 'monospace', fontSize: '0.85rem' }}>{line.tarifInfo}</div>
                          <div style={{ color: line.color || 'var(--text)', fontWeight: 600, fontFamily: 'monospace', fontSize: '0.85rem' }}>{line.montant.toLocaleString('fr-MA')} DH</div>
                        </div>
                      );

                      const lineCards = lignes.filter(l => l.codePresta).map(l => {
                        const p = getPrestationByCode(l.codePresta);
                        let qte = 0;
                        let qteMain = '';
                        let qteUnit = '';

                        if (p.unite === 'Tonne brute') { qte = parseFloat(l.qtValues?.tonnage) || 0; qteMain = `${qte}`; qteUnit = 'Tonne brute'; }
                        else if (p.unite.startsWith('Palette')) {
                          const isStockage = p.famille === 'Stockage positif' || p.famille === 'Stockage négatif' || p.famille === 'Stockage negatif';
                          if (isStockage) { const poidsTonnes = parseFloat(l.qtValues?.poidsKg) || 0; qte = poidsTonnes * 1000; qteMain = `${poidsTonnes}`; qteUnit = 'T'; }
                          else { qte = parseFloat(l.qtValues?.palettes) || 0; qteMain = `${qte}`; qteUnit = 'Palettes'; }
                        } else if (p.unite === 'Caisse') { qte = parseFloat(l.qtValues?.caisses) || 0; qteMain = `${qte}`; qteUnit = 'Caisses'; }
                        else if (p.unite === 'Forfait/mois') { qte = parseFloat(l.qtValues?.mois) || 0; qteMain = `${qte}`; qteUnit = 'Forfait/mois'; }
                        else if (p.unite.startsWith('%')) { qte = parseFloat(l.valProduit) || 0; qteMain = qte.toLocaleString('fr-MA'); qteUnit = 'Valeur décl.'; }
                        else { qte = parseFloat(l.qtValues?.qte) || 0; qteMain = `${qte}`; qteUnit = 'Unités'; }

                        let montant = qte * p.tarif;
                        if (p.code.startsWith('A.')) montant = (qte * p.tarif) / 100;
                        if (p.famille === 'Manutention') manutentionHT += montant;
                        else if (p.famille === 'Assurance') assuranceHT += montant;
                        else prestationsHT += montant;

                        const associatedGroups = [];
                        const looseLines = [];

                        if (['EP.1', 'EP.2', 'EP.3', 'EN.1', 'EN.2', 'EN.3', 'C.1'].includes(p.code)) {
                          const m1 = getPrestationByCode('M.1');
                          const palQte = parseFloat(l.qtValues?.palettes) || 0;
                          const m1Montant = palQte * m1.tarif;
                          looseLines.push({ isSub: true, auto: true, type: 'manutention', code: 'M.1', label: 'Entrée en stock', qte: `${palQte} pal.`, tarifInfo: `${m1.tarif} DH/pal.`, montant: m1Montant, color: '#0EA5E9' });
                          manutentionHT += m1Montant;
                        }

                        if (l.famille === 'Location chambre' && l.produitsChambre?.some(pc => pc.congelation)) {
                          (l.produitsChambre || []).filter(pc => pc.congelation).forEach((pc, pcIdx) => {
                            const poidsTonnes = parseFloat(pc.poidsKg) || 0;
                            const poidsKg = poidsTonnes * 1000;
                            const vm = parseFloat(pc.prix) || 0;
                            const productName = pc.produitManual || pc.produit || pc.sousCat || pc.categorie || `Produit ${pcIdx + 1}`;
                            const groupLines = [];

                            if (poidsTonnes > 0) {
                              const cMontant = poidsTonnes * 450;
                              groupLines.push({ isSub: true, auto: true, type: 'prestation', code: 'C.1', label: 'Congélation', qte: `${poidsTonnes.toLocaleString('fr-MA')} T`, tarifInfo: '450 DH / tonne', montant: cMontant, color: '#A855F7' });
                              prestationsHT += cMontant;
                            }
                            if (vm > 0 && poidsKg > 0) {
                              const a1Montant = (poidsKg * vm * 0.2) / 100;
                              groupLines.push({ isSub: true, auto: true, type: 'assurance', code: 'A.1', label: 'Assurance congélation', qte: `${poidsTonnes.toLocaleString('fr-MA')} T (${poidsKg.toLocaleString('fr-MA')} kg) × ${vm.toLocaleString('fr-MA')} MAD`, tarifInfo: '0,20%', montant: a1Montant, color: '#EF4444' });
                              assuranceHT += a1Montant;
                            }
                            if (groupLines.length > 0) associatedGroups.push({ id: `product-${l.id}-${pcIdx}`, title: productName, lines: groupLines });
                          });

                          const m1 = getPrestationByCode('M.1');
                          const palCongel = l.produitsChambre.filter(pc => pc.congelation).reduce((sum, pc) => sum + (parseFloat(pc.palettes) || 0), 0);
                          if (palCongel > 0) {
                            const m1Montant = palCongel * m1.tarif;
                            looseLines.push({ isSub: true, auto: true, type: 'manutention', code: 'M.1', label: 'Entrée (Produits Congél.)', qte: `${palCongel} pal.`, tarifInfo: `${m1.tarif} DH/pal.`, montant: m1Montant, color: '#0EA5E9' });
                            manutentionHT += m1Montant;
                          }
                        }

                        const hasAssuranceIncluse = (p.code.startsWith('EP.4') || p.code.startsWith('EP.5') || p.code.startsWith('EP.6') || p.code.startsWith('EN.4') || p.code.startsWith('EN.5') || p.code.startsWith('EN.6'));
                        if (l.famille === 'Location chambre' && !p.code.startsWith('A.')) {
                          const vmPerKg = parseFloat(l.valProduit) || 0;
                          if (vmPerKg > 0) {
                            const a3Montant = (vmPerKg * 0.2) / 100;
                            associatedGroups.push({
                              id: `room-a3-${l.id}`,
                              title: 'Chambre',
                              lines: [{ isSub: true, auto: true, type: 'assurance', code: 'A.3', label: 'Assurance chambre', qte: `${vmPerKg.toLocaleString('fr-MA')} MAD/kg`, tarifInfo: '0,20%', montant: a3Montant, color: '#EF4444' }]
                            });
                            assuranceHT += a3Montant;
                          }
                        } else if (!hasAssuranceIncluse && !p.code.startsWith('A.')) {
                          const valDecl = parseFloat(l.valProduit) || 0;
                          const weightKg = (parseFloat(l.qtValues?.tonnage) || 0) * 1000;
                          if (valDecl > 0 && weightKg > 0) {
                            const aMontant = (valDecl * weightKg * 0.2) / 100;
                            const aCode = p.code === 'C.1' ? 'A.1' : 'A.2';
                            const aLabel = p.code === 'C.1' ? 'Assurance congélation' : 'Assurance entreposage';
                            looseLines.push({ isSub: true, auto: true, type: 'assurance', code: aCode, label: aLabel, qte: `${valDecl.toLocaleString('fr-MA')} MAD × ${weightKg.toLocaleString('fr-MA')} kg`, tarifInfo: '0,20%', montant: aMontant, color: '#EF4444' });
                            assuranceHT += aMontant;
                          }
                        }

                        if (l.addCongelation) {
                          const cMontant = (parseFloat(l.qtValues?.tonnage) || 0) * 450;
                          looseLines.push({ isSub: true, auto: false, type: 'prestation', code: 'C.1', label: 'Congélation (Option)', qte: `${l.qtValues?.tonnage || 0} T`, tarifInfo: '450 DH / tonne', montant: cMontant, color: '#F97316' });
                          prestationsHT += cMontant;
                        }

                        const mainLine = {
                          isMain: true,
                          isSub: false,
                          code: p.code,
                          label: p.label,
                          qte: `${qteMain}\n${qteUnit}`,
                          tarifInfo: `${p.code.startsWith('A.') ? p.tarif + '%' : p.tarif.toLocaleString('fr-MA')}\nDH`,
                          montant,
                          color: p.color || '#F97316',
                        };

                        return { id: l.id, mainLine, associatedGroups, looseLines };
                      });

                      const sousTotalHT = Math.max(0, prestationsHT + manutentionHT + assuranceHT);
                      const tva = Math.max(0, Math.round(sousTotalHT * 0.2));
                      const totalTTC = Math.max(0, sousTotalHT + tva);

                      return (
                        <>
                          {lineCards.map((card) => (
                            <div key={card.id} style={{ display: 'grid', gap: '8px' }}>
                              <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'minmax(200px, 1fr) 150px 120px 120px',
                                gap: '16px',
                                alignItems: 'baseline',
                                paddingBottom: '8px',
                                borderBottom: '1px dashed var(--line)'
                              }}>
                                <div>
                                  <div style={{ color: card.mainLine.color, fontWeight: 800, fontSize: '0.95rem' }}>{card.mainLine.code}</div>
                                  <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{card.mainLine.label}</div>
                                </div>
                                <div style={{ fontSize: '0.95rem' }}>
                                  <div style={{ fontWeight: 800, color: 'var(--text)' }}>{card.mainLine.qte.split('\n')[0]}</div>
                                  <div style={{ fontFamily: 'monospace', color: 'var(--muted)', fontSize: '0.85rem' }}>{card.mainLine.qte.split('\n')[1] || ''}</div>
                                </div>
                                <div style={{ fontSize: '0.95rem', color: 'var(--text)', fontFamily: 'monospace', fontWeight: 600 }}>
                                  {card.mainLine.tarifInfo.split('\n')[0]}<br /><span style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 400 }}>{card.mainLine.tarifInfo.split('\n')[1]}</span>
                                </div>
                                <div style={{ color: card.mainLine.color, fontWeight: 800, fontSize: '0.95rem', fontFamily: 'monospace' }}>
                                  {card.mainLine.montant.toLocaleString('fr-MA')}<br /><span style={{ fontSize: '0.75rem' }}>DH</span>
                                </div>
                              </div>

                              {card.associatedGroups.map((group) => (
                                <div key={group.id} style={{ background: '#fff', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--line)', display: 'grid', gap: '10px', marginTop: '4px' }}>
                                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase' }}>{group.title}</div>
                                  {group.lines.map((line, idx) => renderLineRow(line, `${group.id}-${idx}`))}
                                </div>
                              ))}

                              {card.looseLines.length > 0 && (
                                <div style={{ background: '#fff', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--line)', display: 'grid', gap: '12px', marginTop: '4px' }}>
                                  {card.looseLines.map((line, idx) => renderLineRow(line, `${card.id}-loose-${idx}`))}
                                </div>
                              )}
                            </div>
                          ))}

                          {/* Summaries */}
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '16px', marginTop: '24px' }}>
                            <div style={{ padding: '16px', border: '1px solid var(--line)', borderRadius: '8px', background: '#fff' }}>
                              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 700, marginBottom: '8px' }}>PRESTATIONS HT</div>
                              <div style={{ fontSize: '1.2rem', fontWeight: 800, fontFamily: 'monospace' }}>{prestationsHT.toLocaleString('fr-MA')} <span style={{ fontSize: '0.85rem', fontWeight: 400, color: 'var(--muted)' }}>DH</span></div>
                            </div>
                            <div style={{ padding: '16px', border: '1px solid var(--line)', borderRadius: '8px', background: '#fff' }}>
                              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 700, marginBottom: '8px' }}>MANUTENTION HT</div>
                              <div style={{ fontSize: '1.2rem', fontWeight: 800, fontFamily: 'monospace', color: '#0EA5E9' }}>{manutentionHT.toLocaleString('fr-MA')} <span style={{ fontSize: '0.85rem', fontWeight: 400, color: 'var(--muted)' }}>DH</span></div>
                            </div>
                            <div style={{ padding: '16px', border: '1px solid var(--line)', borderRadius: '8px', background: '#fff' }}>
                              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 700, marginBottom: '8px' }}>ASSURANCE HT</div>
                              <div style={{ fontSize: '1.2rem', fontWeight: 800, fontFamily: 'monospace', color: '#EF4444' }}>{assuranceHT.toLocaleString('fr-MA')} <span style={{ fontSize: '0.85rem', fontWeight: 400, color: 'var(--muted)' }}>DH</span></div>
                            </div>
                            <div style={{ padding: '16px', border: '1px solid var(--line)', borderRadius: '8px', background: '#fff' }}>
                              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 700, marginBottom: '8px' }}>SOUS-TOTAL HT</div>
                              <div style={{ fontSize: '1.2rem', fontWeight: 800, fontFamily: 'monospace', color: '#F59E0B' }}>{sousTotalHT.toLocaleString('fr-MA')} <span style={{ fontSize: '0.85rem', fontWeight: 400, color: 'var(--muted)' }}>DH</span></div>
                            </div>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px', padding: '16px', border: '1px dashed var(--line)', borderRadius: '8px', background: '#fff' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                              <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 700 }}>TVA 20%</div>
                                <div style={{ fontSize: '1rem', fontFamily: 'monospace', color: 'var(--muted)' }}>{tva.toLocaleString('fr-MA')} DH</div>
                              </div>
                              <div style={{ width: '1px', height: '40px', background: 'var(--line)' }} />
                              <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 700 }}>TOTAL TTC</div>
                                <div style={{ fontSize: '1.5rem', fontFamily: 'monospace', color: 'var(--success)', fontWeight: 800 }}>{totalTTC.toLocaleString('fr-MA')} <span style={{ fontSize: '1rem', color: 'var(--success)' }}>DH</span></div>
                              </div>
                            </div>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            )}

          </section>

          <div className={styles.actions}>
            <Link className={styles.button} href="/prospection">Annuler</Link>
            <button
              className={`${styles.button} ${styles.primary}`}
              type="button"
              onClick={() => setPhase('suivi')}
            >
              Générer le rapport
            </button>
          </div>
        </div>
      )}


      {/* ─── Phase 3 : Suivi & Actions ─── */}
      {phase === 'suivi' && (
        <div className={styles.wizardPage}>


          {/* Historique des actions */}
          {/* <section className={styles.panel}>
            <div className={styles.panelHeaderRow}>
              <h2 className={styles.panelTitle} style={{ marginBottom: 0 }}>Historique des actions</h2>
              <div className={styles.historyToolbar}>
                <div className={styles.inputShell} style={{ width: '180px' }}>
                  <input type="text" placeholder="DD/MM/YYYY" />
                  <span className={styles.fieldIcon}><CalendarDays size={16} /></span>
                </div>
                <div className={styles.inputShell} style={{ width: '180px' }}>
                  <SearchableSelect defaultValue="">
                    <option value="" disabled>Rappel d&apos;action</option>
                    <option>Appel</option>
                    <option>Mail</option>
                    <option>Nouvelle visite</option>
                  </SearchableSelect>
                  <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                </div>
                <button className={`${styles.button} ${styles.primary}`} type="button">Ajouter une action</button>
              </div>
            </div>

            <div className={styles.tableContainer} style={{ marginTop: '20px' }}>
              <table className={styles.historyTable}>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Rappel d&apos;action</th>
                    <th>Résultat</th>
                    <th>Prochaine action</th>
                    <th style={{ textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { date: '01/03/2026', type: 'Visite réalisée', result: 'Besoin confirmé – stockage 10T', next: 'Saisir demande devis' },
                    { date: '01/03/2026', type: 'Demande devis', result: 'Transmise à la hiérarchie', next: 'Attendre validation' },
                    { date: '03/03/2026', type: 'Devis validé', result: 'Devis prêt à être envoyé', next: 'Envoyer devis' },
                    { date: '03/03/2026', type: 'Devis envoyé', result: 'Email transmis au prospect', next: 'Relance le 06/03' },
                    { date: '06/03/2026', type: 'Relance téléphonique', result: '-', next: '-' },
                  ].map((row, idx) => (
                    <tr key={idx}>
                      <td>{row.date}</td>
                      <td>{row.type}</td>
                      <td>{row.result}</td>
                      <td>{row.next}</td>
                      <td style={{ textAlign: 'right' }}>
                        <div className={styles.rowActions}>
                          <button className={styles.iconBtnSuccess} title="Valider"><Check size={14} /></button>
                          <button className={styles.iconBtnEdit} title="Modifier"><Pencil size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className={styles.tablePagination}>
                {[1, 2, 3, 4, 5].map(p => (
                  <button key={p} className={`${styles.pageBtn} ${p === 1 ? styles.activePage : ''}`}>{p}</button>
                ))}
              </div>
            </div>
          </section> */}

          <section className={styles.summaryPanel}>
            <h2 className={styles.panelTitle}>Informations de la visite</h2>
            <div className={styles.gridFour}>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Nature de prospection</span>
                <span className={styles.summaryValue}>Visite chez le client</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Date de la visite</span>
                <span className={styles.summaryValue}>{formData.dateVisite || '01/03/2026'}</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Heure</span>
                <span className={styles.summaryValue}>10:30</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Commercial</span>
                <span className={styles.summaryValue}>{formData.commercial || 'Youssef El Mansouri'}</span>
              </div>
            </div>
          </section>

          <section className={styles.summaryPanel}>
            <h2 className={styles.panelTitle}>Informations prospect</h2>
            <div className={styles.gridSix}>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Raison sociale / Nom</span>
                <span className={styles.summaryValue}>{getDisplayName() || 'Lorum Ipsum'}</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Interlocuteur rencontré</span>
                <span className={styles.summaryValue}>{formData.interlocuteur || 'Lorum Ipsum'}</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Fonction</span>
                <span className={styles.summaryValue}>Gérant</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Telephone</span>
                <span className={styles.summaryValue}>0611223344</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Email</span>
                <span className={styles.summaryValue}>contact@exemple.ma</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Activite du prospect</span>
                <span className={styles.summaryValue}>Commerce</span>
              </div>
              <div className={`${styles.summaryItem} ${styles.fullRow}`}>
                <span className={styles.summaryLabel}>Adresse du prospect</span>
                <span className={styles.summaryValue}>123 Rue de Casablanca, Maroc</span>
              </div>
            </div>
          </section>

          <section className={styles.summaryPanel} style={{ overflow: 'visible' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 className={styles.panelTitle} style={{ margin: 0 }}>Prestations demandées (résumé)</h2>
              <button
                type="button"
                className={styles.button}
                style={{
                  height: '34px',
                  background: 'transparent',
                  border: '1px solid #000',
                  color: '#000',
                  fontSize: '0.82rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: 600
                }}
              >
                <Download size={14} />
                Exporter en PDF
              </button>
            </div>
            <div style={{ marginTop: '12px', position: 'relative', overflow: 'visible' }}>
              <table className={styles.historyTable} style={{ overflow: 'visible' }}>
                <thead>
                  <tr>
                    <th style={{ width: '40px' }}>N°</th>
                    <th>Type de prestation</th>
                    <th>Sous-type de prestation</th>
                    <th>U.O & Tarifs</th>
                    <th>Inclusions</th>
                    <th>Quantités & Valeur</th>
                    <th>Produit</th>
                    <th>Période</th>
                    <th>Montant HT</th>
                    <th>Options</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Placeholder row */}
                  <tr>
                    <td style={{ fontWeight: 700, color: 'var(--muted)' }}>—</td>
                    <td style={{ fontWeight: 600, color: '#999' }}>Type Exemple</td>
                    <td>
                      <div style={{ fontWeight: 700, color: '#999', fontSize: '0.88rem' }}>Exemple de prestation</div>
                      <div style={{ fontSize: '0.72rem', color: '#bbb', background: '#fcfcfc', border: '1px dashed #ddd', display: 'inline-block', padding: '2px 6px', borderRadius: '4px', marginTop: '4px' }}>CODE.EX</div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.82rem', color: '#999' }}><strong>U.O :</strong> Palette</div>
                      <div style={{ fontSize: '0.82rem', color: '#999' }}><strong>Tarif :</strong> 100 DH / mois</div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.72rem', color: '#999' }}>Assurance: Incluse</div>
                      <div style={{ fontSize: '0.72rem', color: '#999' }}>Manu: Exclue</div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.82rem', color: '#999' }}>10 Palettes</div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.82rem', color: '#999' }}>Produit congelé</div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.82rem', color: '#999' }}>— au —</div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.82rem', color: '#999' }}>1.000 DH</div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.82rem', color: '#999' }}>Aucune</div>
                    </td>
                    <td style={{ textAlign: 'right', color: '#ccc' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                        <button
                          className={styles.button}
                          style={{
                            height: '28px',
                            padding: '0 8px',
                            fontSize: '0.68rem',
                            background: 'var(--accent)',
                            borderColor: 'var(--accent)',
                            color: '#fff',
                            opacity: 0.6,
                            pointerEvents: 'none'
                          }}
                        >
                          Envoyer au client
                        </button>
                        <Pencil size={14} style={{ opacity: 0.5 }} />
                      </div>
                    </td>
                  </tr>

                  {lignes.filter(l => l.codePresta).map((l, idx) => {
                    const p = getPrestationByCode(l.codePresta);

                    return (
                      <tr key={l.id}>
                        <td style={{ fontWeight: 700, color: 'var(--muted)' }}>{idx + 1}</td>
                        <td style={{ fontWeight: 600, color: 'var(--muted)' }}>{p.famille}</td>
                        <td>
                          <div style={{ fontWeight: 700, color: 'var(--accent-dark)', fontSize: '0.88rem' }}>{p.label}</div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--muted)', background: '#f5f5f5', display: 'inline-block', padding: '2px 6px', borderRadius: '4px', marginTop: '4px' }}>{p.code}</div>
                        </td>
                        <td>
                          <div style={{ fontSize: '0.82rem' }}><strong>U.O :</strong> {p.unite}</div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 600 }}><strong>Tarif :</strong> {p.tarif.toLocaleString('fr-MA')} DH</div>
                          {p.tarif2 && <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>+ {p.tarif2.toLocaleString('fr-MA')} DH (Compl.)</div>}
                        </td>
                        <td>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <span style={{ fontSize: '0.72rem', color: (p.code.startsWith('EP.4') || p.code.startsWith('EP.5') || p.code.startsWith('EP.6') || p.code.startsWith('EN.4') || p.code.startsWith('EN.5') || p.code.startsWith('EN.6')) ? 'var(--success)' : 'var(--muted)', fontWeight: 600 }}>
                              Assurance : {(p.code.startsWith('EP.4') || p.code.startsWith('EP.5') || p.code.startsWith('EP.6') || p.code.startsWith('EN.4') || p.code.startsWith('EN.5') || p.code.startsWith('EN.6')) ? 'Incluse' : '0,20%'}
                            </span>
                            <span style={{ fontSize: '0.72rem', color: (p.code.startsWith('EP.4') || p.code.startsWith('EP.5') || p.code.startsWith('EP.6') || p.code.startsWith('EN.4') || p.code.startsWith('EN.5') || p.code.startsWith('EN.6')) ? 'var(--success)' : 'var(--muted)', fontWeight: 600 }}>
                              Manutention : {(p.code.startsWith('EP.4') || p.code.startsWith('EP.5') || p.code.startsWith('EP.6') || p.code.startsWith('EN.4') || p.code.startsWith('EN.5') || p.code.startsWith('EN.6')) ? 'Incluse' : '35 DH / unité'}
                            </span>
                            {(l.addCongelation || l.sousCat === 'Sec' || ['Dattes', 'Figues'].includes(l.produit) || (l.famille === 'Location chambre' && l.produitsChambre?.some(p => p.sousCat === 'Sec' || ['Dattes', 'Figues'].includes(p.produit)))) && (
                              <span style={{ fontSize: '0.72rem', color: '#F97316', fontWeight: 600 }}>
                                Congélation : 450 DH / tonne
                              </span>
                            )}
                          </div>
                        </td>
                        <td>
                          <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                            {Object.entries(l.qtValues).map(([k, v]) => v ? `${v} ${k}` : '').filter(Boolean).join(' / ') || '—'}
                          </div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: '2px' }}>
                            {l.valProduit ? `Val/kg : ${parseInt(l.valProduit).toLocaleString('fr-MA')} MAD` : 'Valeur non déclarée'}
                          </div>
                        </td>
                        <td>
                          {l.famille === 'Location chambre' && l.produitsChambre && l.produitsChambre.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              {l.produitsChambre.map((pc, pci) => (
                                <div key={pci} style={{ fontSize: '0.82rem', borderBottom: pci < l.produitsChambre.length - 1 ? '1px dashed #eee' : 'none', paddingBottom: '2px' }}>
                                  <div style={{ fontWeight: 600 }}>{pc.produit || 'Produit non spécifié'} {pc.prix ? `(${pc.prix} MAD)` : ''}</div>
                                  <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{pc.categorie} › {pc.sousCat}</div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <>
                              <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{l.produit || 'Produit non spécifié'}</div>
                              <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{l.categorie} › {l.sousCat}</div>
                            </>
                          )}
                        </td>
                        <td>
                          <div style={{ fontSize: '0.82rem' }}>
                            {l.startingDate ? new Date(l.startingDate).toLocaleDateString('fr-FR') : '—'} au {l.endingDate ? new Date(l.endingDate).toLocaleDateString('fr-FR') : '—'}
                          </div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--accent)', fontWeight: 600, marginTop: '2px' }}>
                            Durée : {l.duration || '—'}
                          </div>
                        </td>
                        <td>
                          <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--text)' }}>
                            {getCalculatedMontant(l, p).toLocaleString('fr-MA')} DH
                          </div>
                        </td>
                        <td>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            {l.hasRemise ? (
                              <span className={styles.badge} style={{ fontSize: '0.6rem', color: '#fff', background: '#f2994a', width: 'fit-content' }}>Remise %</span>
                            ) : null}
                            {l.hasManifest ? (
                              <span className={styles.badge} style={{ fontSize: '0.6rem', color: '#fff', background: 'var(--violet)', width: 'fit-content' }}>
                                Intérêt {l.manifestPrix ? `(${l.manifestPrix} DH)` : ''}
                              </span>
                            ) : null}
                            {!l.hasRemise && !l.hasManifest && <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>—</span>}
                          </div>
                        </td>
                        <td style={{ textAlign: 'right', overflow: 'visible' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px', overflow: 'visible' }}>
                            <div style={{ position: 'relative', overflow: 'visible' }}>
                              <button
                                className={styles.button}
                                onClick={() => {
                                  if (!(l.hasRemise || l.hasManifest)) {
                                    setOpenSendDropdownId(openSendDropdownId === l.id ? null : l.id);
                                  }
                                }}
                                style={{
                                  height: '30px',
                                  padding: '0 10px',
                                  fontSize: '0.72rem',
                                  background: (l.hasRemise || l.hasManifest) ? 'var(--violet)' : 'var(--accent)',
                                  borderColor: (l.hasRemise || l.hasManifest) ? 'var(--violet)' : 'var(--accent)',
                                  color: '#fff',
                                  whiteSpace: 'nowrap'
                                }}
                              >
                                {(l.hasRemise || l.hasManifest) ? 'Envoyer à la direction' : 'Envoyer au client'}
                              </button>
                              {openSendDropdownId === l.id && (
                                <div style={{
                                  position: 'absolute',
                                  top: 'calc(100% + 5px)',
                                  right: 0,
                                  width: '210px',
                                  background: '#fff',
                                  border: '1px solid var(--line)',
                                  borderRadius: '12px',
                                  boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                                  padding: '12px',
                                  zIndex: 999999,
                                  textAlign: 'left'
                                }}>
                                  <div style={{ display: 'grid', gap: '6px' }}>
                                    {[
                                      { id: 'email', label: 'Par Email', icon: Mail },
                                      { id: 'whatsapp', label: 'Par WhatsApp', icon: MessageCircle },
                                      { id: 'portail', label: 'Portail Client', icon: Search },
                                      { id: 'visite', label: 'Visite directe', icon: Users },
                                    ].map(m => {
                                      const Icon = m.icon;
                                      const methods = sendMethodsMap[l.id] || [];
                                      const isSelected = methods.includes(m.id);
                                      return (
                                        <div
                                          key={m.id}
                                          onClick={() => {
                                            const newMethods = isSelected ? methods.filter(id => id !== m.id) : [...methods, m.id];
                                            setSendMethodsMap({ ...sendMethodsMap, [l.id]: newMethods });
                                          }}
                                          style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            padding: '8px',
                                            borderRadius: '8px',
                                            background: isSelected ? 'var(--accent-soft)' : 'transparent',
                                            cursor: 'pointer'
                                          }}
                                        >
                                          <div style={{
                                            width: '18px',
                                            height: '18px',
                                            border: '1px solid var(--line)',
                                            borderRadius: '4px',
                                            background: isSelected ? 'var(--accent)' : '#fff',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                          }}>
                                            {isSelected && <Check size={12} color="#fff" />}
                                          </div>
                                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', fontWeight: 600, color: isSelected ? 'var(--accent-dark)' : 'var(--text)' }}>
                                            <Icon size={14} />
                                            {m.label}
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                  <button
                                    className={`${styles.button} ${styles.primary}`}
                                    onClick={() => setOpenSendDropdownId(null)}
                                    style={{ width: '100%', height: '32px', marginTop: '10px', fontSize: '0.75rem' }}
                                  >
                                    Confirmer l'envoi
                                  </button>
                                </div>
                              )}
                            </div>
                            <button
                              className={styles.iconBtnEdit}
                              onClick={() => setPhase('prospect')}
                              title="Modifier"
                            >
                              <Pencil size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {lignes.filter(l => l.codePresta).length === 0 && (
                    <tr>
                      <td colSpan={8} style={{ textAlign: 'center', py: '30px', color: 'var(--muted)', fontSize: '0.88rem' }}>
                        Aucune prestation sélectionnée pour le moment.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Notes */}
          <section className={styles.panel}>
            <h2 className={styles.panelTitle}>Notes</h2>
            <div className={styles.textareaShell}>
              <textarea placeholder="Notes" style={{ minHeight: '120px' }}></textarea>
            </div>
          </section>

          <div className={styles.actions}>
            <button className={styles.button} type="button" onClick={() => setPhase('prospect')}>
              <ChevronLeft size={16} />
              Retour
            </button>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className={`${styles.button} ${styles.primary}`} type="button">
                Terminer la prospection
              </button>
            </div>
          </div>
        </div>
      )}

    </>
  );
}