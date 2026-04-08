'use client';

import { Fragment, useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  Plus, ChevronDown, CalendarDays, Clock3, ChevronLeft, Trash2, X,
  Upload, Check, Pencil, Search, Clock, RefreshCcw, CheckCircle2,
  Send, ThumbsUp, XCircle, Download, FileText, Calculator,
  Mail, MessageCircle, Users
} from 'lucide-react';
import styles from './nouvelle-demande.module.css';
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
  const [tonnageDevis, setTonnageDevis] = useState('');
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
  const devisComplet = remiseDevisNum > 0 && !!tonnageDevis && !!motifDevis && !!fichierDevis && !!dateDebutDevis && !!dateFinDevis;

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
            <div className={styles.field}>
              <label>Tonnage concerné (T)</label>
              <div className={styles.inputShell}>
                <input type="number" placeholder="Tonnage pour lequel la remise s'applique" value={tonnageDevis} onChange={e => setTonnageDevis(e.target.value)} />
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
                    {!tonnageDevis && 'Tonnage manquant  '}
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
    : [{ categorie: '', sousCat: '', produit: '', produitManual: '', palettes: '', prix: '', poidsKg: '', congelation: false }];

  const updateProdChambre = (pIdx, field, val) => {
    const newList = [...currentProduitsChambre];
    newList[pIdx] = { ...newList[pIdx], [field]: val };
    if (field === 'categorie') { newList[pIdx].sousCat = ''; newList[pIdx].produit = ''; newList[pIdx].produitManual = ''; }
    if (field === 'sousCat') { newList[pIdx].produit = ''; newList[pIdx].produitManual = ''; }
    if (field === 'produit' && val !== 'AUTRE') { newList[pIdx].produitManual = ''; }
    onChange('produitsChambre', newList);
  };

  const addProdChambre = () => {
    onChange('produitsChambre', [...currentProduitsChambre, { categorie: '', sousCat: '', produit: '', produitManual: '', palettes: '', prix: '', poidsKg: '', congelation: false }]);
  };

  const removeProdChambre = (pIdx) => {
    if (currentProduitsChambre.length <= 1) {
      onChange('produitsChambre', [{ categorie: '', sousCat: '', produit: '', produitManual: '', palettes: '', prix: '', poidsKg: '', congelation: false }]);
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

  const handleFamille = (v) => { onChange('famille', v); onChange('codePresta', ''); };
  const handleCode = (v) => { onChange('codePresta', v); };
  const handleCategorie = (v) => { onChange('categorie', v); onChange('sousCat', ''); onChange('produit', ''); onChange('produitManual', ''); };
  const handleSousCat = (v) => { onChange('sousCat', v); onChange('produit', ''); onChange('produitManual', ''); };

  return (
    <div className={styles.ligneCard} style={{ borderColor: `${familleColor}55`, borderLeftColor: familleColor }}>
      {/* Header */}
      <div className={styles.ligneCardHeader}>
        <span className={styles.ligneCardLabel}>Ligne {idx + 1}</span>

      </div>

      {/* Famille + Code */}
      <div className={styles.gridTwo} style={{ marginBottom: '12px' }}>
        <div className={styles.field}>
          <label>Type de prestation</label>
          <div className={styles.inputShell}>
            <SearchableSelect value={famille} onChange={e => handleFamille(e.target.value)}>
              <option value="" disabled>Sélectionner...</option>
              {FAMILLES.map(f => <option key={f}>{f}</option>)}
            </SearchableSelect>
            <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
          </div>
        </div>
        <div className={styles.field}>
          <label>Sous-type de prestation</label>
          <div className={styles.inputShell} style={{ opacity: famille ? 1 : 0.5 }}>
            <SearchableSelect value={codePresta} onChange={e => handleCode(e.target.value)} disabled={!famille}>
              <option value="">{famille ? 'Sélectionner la prestation...' : '— Famille requise —'}</option>
              {prestations.map(p => <option key={p.code} value={p.code}>{p.code} — {p.label}</option>)}
            </SearchableSelect>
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
          <div className={styles.field}>
            <label>Valeur produit (MAD)</label>
            <div className={styles.inputShell}>
              <input type="number" placeholder="Valeur déclarée" value={valProduit} onChange={e => onChange('valProduit', e.target.value)} />
            </div>
          </div>
          <div className={styles.field}>
            <label>Température en °C</label>
            <div className={styles.inputShell}>
              <input type="number" placeholder="Température déclarée" value={temperature || ''} onChange={e => onChange('temperature', e.target.value)} />
            </div>
          </div>
        </div>
      )}
      {prestation && (temperature || '').toString().trim() !== '' && (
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
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 100px 60px 120px 120px 40px', gap: '10px', paddingBottom: '4px', borderBottom: '1px solid var(--line)' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--muted)' }}>Catégorie</span>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--muted)' }}>Sous-catégorie</span>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--muted)' }}>Produit spécifique</span>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--muted)' }}>Pal.</span>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--muted)', textAlign: 'center' }}>Congél.</span>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--muted)' }}>VM</span>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--muted)' }}>Poids (T)</span>
                <span></span>
              </div>
              {/* Rows */}
              {currentProduitsChambre.map((p, pIdx) => (
                <Fragment key={pIdx}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 100px 60px 120px 120px 40px', gap: '10px', alignItems: 'center' }}>
                  <div className={styles.inputShell}>
                    <SearchableSelect value={p.categorie} onChange={e => updateProdChambre(pIdx, 'categorie', e.target.value)}>
                      <option value="">Sélectionner</option>
                      {CATEGORIES_PRODUIT.map(c => <option key={c}>{c}</option>)}
                    </SearchableSelect>
                    <span className={styles.fieldIcon}><ChevronDown size={14} /></span>
                  </div>
                  <div className={styles.inputShell} style={{ opacity: p.categorie ? 1 : 0.4 }}>
                    <SearchableSelect value={p.sousCat} onChange={e => updateProdChambre(pIdx, 'sousCat', e.target.value)} disabled={!p.categorie}>
                      <option value="">{p.categorie ? 'Sélectionner' : '—'}</option>
                      {getSousCategories(p.categorie).map(sc => <option key={sc}>{sc}</option>)}
                    </SearchableSelect>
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
                        <SearchableSelect value={p.produit} onChange={e => updateProdChambre(pIdx, 'produit', e.target.value)} disabled={!p.sousCat}>
                          <option value="">{p.sousCat ? 'Sélectionner' : '—'}</option>
                          {getProduits(p.categorie, p.sousCat).filter(prod => prod.toLowerCase() !== 'autre').map(prod => <option key={prod}>{prod}</option>)}
                          {p.sousCat && <option value="AUTRE">Autre</option>}
                        </SearchableSelect>
                        <span className={styles.fieldIcon}><ChevronDown size={14} /></span>
                      </>
                    )}
                  </div>
                  <div className={styles.inputShell}>
                    <input type="number" placeholder="0" value={p.palettes} onChange={e => updateProdChambre(pIdx, 'palettes', e.target.value)} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <input
                      type="checkbox"
                      checked={p.congelation || false}
                      onChange={e => {
                        const checked = e.target.checked;
                        updateProdChambre(pIdx, 'congelation', checked);
                        if (!checked) {
                          updateProdChambre(pIdx, 'poidsKg', '');
                          updateProdChambre(pIdx, 'prix', '');
                        }
                      }}
                      style={{ width: '16px', height: '16px', accentColor: 'var(--accent)', cursor: 'pointer' }}
                    />
                  </div>
                  <div className={styles.inputShell}>
                    <input type="number" placeholder="VM" value={p.prix} required={!!p.congelation} disabled={!p.congelation} onChange={e => updateProdChambre(pIdx, 'prix', e.target.value)} />
                  </div>
                  <div className={styles.inputShell}>
                    <input type="number" placeholder="Poids (T)" value={p.poidsKg || ''} required={!!p.congelation} disabled={!p.congelation} onChange={e => updateProdChambre(pIdx, 'poidsKg', e.target.value)} />
                  </div>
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
                {p.produit === 'AUTRE' && (p.produitManual || '').trim() && (
                  <div style={{ marginTop: '-2px', padding: '6px 10px 8px', borderBottom: '1px dashed rgba(231,0,11,0.25)' }}>
                    <div style={{ color: 'var(--danger)', fontSize: '0.78rem', fontWeight: 600 }}>
                      Ce produit nécessite une validation du service Qualité.
                    </div>
                  </div>
                )}
                </Fragment>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.gridThree} style={{ marginBottom: '12px' }}>
            <div className={styles.field}>
              <label>Catégorie produit</label>
              <div className={styles.inputShell}>
                <SearchableSelect value={categorie} onChange={e => handleCategorie(e.target.value)}>
                  <option value="">Sélectionner</option>
                  {CATEGORIES_PRODUIT.map(c => <option key={c}>{c}</option>)}
                </SearchableSelect>
                <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
              </div>
            </div>
            <div className={styles.field}>
              <label>Sous-catégorie</label>
              <div className={styles.inputShell} style={{ opacity: categorie ? 1 : 0.4 }}>
                <SearchableSelect value={sousCat} onChange={e => handleSousCat(e.target.value)} disabled={!categorie}>
                  <option value="">{categorie ? 'Sélectionner' : '—'}</option>
                  {getSousCategories(categorie).map(sc => <option key={sc}>{sc}</option>)}
                </SearchableSelect>
                <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
              </div>
            </div>
            <div className={styles.field}>
              <label>Produit spécifique {produit === 'AUTRE' && <span style={{ color: 'var(--accent)', fontSize: '0.7rem' }}>(Mode manuel)</span>}</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <div className={styles.inputShell} style={{ opacity: sousCat ? 1 : 0.4, flex: produit === 'AUTRE' ? 0.4 : 1 }}>
                  <SearchableSelect
                    value={produit}
                    onChange={e => {
                      onChange('produit', e.target.value);
                      if (e.target.value !== 'AUTRE') onChange('produitManual', '');
                    }}
                    disabled={!sousCat}
                  >
                    <option value="">{sousCat ? 'Sélectionner' : '—'}</option>
                    {getProduits(categorie, sousCat).filter(p => p.toLowerCase() !== 'autre').map(p => <option key={p}>{p}</option>)}
                    {sousCat && <option value="AUTRE">Autre</option>}
                  </SearchableSelect>
                  <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                </div>
                {produit === 'AUTRE' && (
                  <div className={styles.inputShell} style={{ flex: 0.6 }}>
                    <input
                      type="text"
                      placeholder="Saisir le produit..."
                      value={produitManual || ''}
                      onChange={e => onChange('produitManual', e.target.value)}
                      autoFocus
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      )}

      {/* Product path breadcrumb */}
      {(categorie || sousCat || produit) && (
        <div className={styles.productPath}>
          <span style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>Produit :</span>
          {categorie && <span className={styles.badge} style={{ background: 'rgba(148,194,69,0.12)', color: 'var(--accent-dark)' }}>{categorie}</span>}
          {sousCat && <><span className={styles.productPathSep}>›</span><span className={styles.badge} style={{ background: 'rgba(242,153,74,0.12)', color: '#f2994a' }}>{sousCat}</span></>}
          {(produit || produitManual) && <><span className={styles.productPathSep}>›</span><span className={styles.badge} style={{ background: 'rgba(0,154,115,0.12)', color: 'var(--success)' }}>{produit === 'AUTRE' ? (produitManual || 'AUTRE') : produit}</span></>}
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
            {/* Rule: Congelation included for Figues/Dattes */}
            {['Figues', 'Dattes'].includes(produit) && (
              <div className={styles.vigilanceItem}>
                <CheckCircle2 size={12} style={{ color: 'var(--success)' }} />
                <span><strong>Congélation : 450 DH</strong> </span>
              </div>
            )}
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
                  <label>Du</label>
                  <div className={styles.inputShell}>
                    <input type="date" value={data.manifestDateDebut || ''} onChange={e => onChange('manifestDateDebut', e.target.value)} />
                  </div>
                </div>
                <div className={styles.field}>
                  <label>Au</label>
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


const CLIENTS_LIST = ['BIM', 'Marjane', 'Carrefour', 'Atacadao'];
const PROSPECTS_LIST = ['Prospect A', 'Prospect B'];
const COMMERCIALS_LIST = ['Youssef El Mansouri', 'Bader Bennani'];

export default function NouvelleDemandePage() {
  const PAYMENT_CONDITIONS = ['Virement', 'Chèque', 'Traite'];
  const [activeTab, setActiveTab] = useState('Client existant');
  const [selectedClient, setSelectedClient] = useState('');
  const [selectedCommercial, setSelectedCommercial] = useState('');
  const [conditionsPaiement, setConditionsPaiement] = useState([]);
  const [delai, setDelai] = useState('');
  const [isPaymentDropdownOpen, setIsPaymentDropdownOpen] = useState(false);
  const paymentDropdownRef = useRef(null);
  const LIGNE_INITIAL_STATE = { id: Date.now(), famille: '', codePresta: '', categorie: '', sousCat: '', produit: '', produitManual: '', prixProduit: '', produitsChambre: [], qtValues: {}, valProduit: '', temperature: '', showDetails: false, startingDate: '', endingDate: '', duration: '', hasRemise: false, hasManifest: false, manifestPrix: '', manifestDateDebut: '', manifestDateFin: '', manifestVolume: '', manifestDesc: '', manutentionIncluse: false };
  const [lignes, setLignes] = useState([LIGNE_INITIAL_STATE]);

  const addLigne = () => setLignes(prev => [...prev, { ...LIGNE_INITIAL_STATE, id: Date.now() + Math.random() }]);
  const updateLigne = (id, field, val) => setLignes(prev => prev.map(l => l.id === id ? { ...l, [field]: val } : l));
  const updateLigneFields = (id, fs) => setLignes(prev => prev.map(l => l.id === id ? { ...l, ...fs } : l));
  const updateLigneQt = (id, k, v) => setLignes(prev => prev.map(l => l.id === id ? { ...l, qtValues: { ...l.qtValues, [k]: v } } : l));
  const removeLigne = (id) => setLignes(prev => prev.filter(l => l.id !== id));
  const needsDirectionValidation = (parseInt(delai, 10) || 0) > 60;
  const togglePaymentCondition = (condition) => {
    setConditionsPaiement(prev => prev.includes(condition) ? prev.filter(c => c !== condition) : [...prev, condition]);
  };

  useEffect(() => {
    function handleClickOutside(e) {
      if (paymentDropdownRef.current && !paymentDropdownRef.current.contains(e.target)) {
        setIsPaymentDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={styles.wizardPage}>
      <nav className={styles.breadcrumb}><Link href="/demandes-de-devis">Demandes de devis</Link><span className={styles.breadcrumbSep}>/</span><span className={styles.breadcrumbCurrent}>Nouveau devis</span></nav>

      <section className={styles.panel}>
        <div className={styles.tabBar} role="tablist">
          {['Client existant', 'Prospect'].map(tab => (
            <button key={tab} className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`} onClick={() => setActiveTab(tab)}>{tab}</button>
          ))}
        </div>

        <div className={styles.gridTwo} style={{ marginTop: '20px' }}>
          <div className={styles.field}>
            <label>{activeTab === 'Client existant' ? 'Client' : 'Prospect'}</label>
            <div className={styles.inputShell}>
              {activeTab === 'Client existant' ? (
                <SearchableSelect value={selectedClient} onChange={e => setSelectedClient(e.target.value)}>
                  <option value="" disabled>Sélectionner le client...</option>
                  {CLIENTS_LIST.map(c => <option key={c} value={c}>{c}</option>)}
                </SearchableSelect>
              ) : (
                <SearchableSelect value={selectedClient} onChange={e => setSelectedClient(e.target.value)}>
                  <option value="" disabled>Sélectionner le prospect...</option>
                  {PROSPECTS_LIST.map(c => <option key={c} value={c}>{c}</option>)}
                </SearchableSelect>
              )}
              <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
            </div>
          </div>
          <div className={styles.field}>
            <label>Commercial</label>
            <div className={styles.inputShell}>
              <SearchableSelect value={selectedCommercial} onChange={e => setSelectedCommercial(e.target.value)}>
                <option value="" disabled>Sélectionner le commercial...</option>
                {COMMERCIALS_LIST.map(c => <option key={c} value={c}>{c}</option>)}
              </SearchableSelect>
              <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
            </div>
          </div>
        </div>

        <div className={styles.gridTwo} style={{ marginTop: '16px' }}>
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
                  {conditionsPaiement.length === 0 ? (
                    <span className={styles.multiSelectPlaceholder}>Sélectionner la condition</span>
                  ) : (
                    conditionsPaiement.map((condition) => (
                      <span key={condition} className={styles.multiSelectTag}>
                        {condition}
                        <button type="button" className={styles.multiSelectTagRemove} onClick={(e) => { e.stopPropagation(); togglePaymentCondition(condition); }} aria-label={`Retirer ${condition}`}>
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
                    <button key={condition} type="button" className={styles.multiSelectOption} onClick={() => togglePaymentCondition(condition)}>
                      <span>{condition}</span>
                      {conditionsPaiement.includes(condition) ? <Check size={14} /> : null}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className={styles.field}>
            <label>Delai de paiement</label>
            <div className={styles.inputShell}>
              <SearchableSelect value={delai} onChange={e => setDelai(e.target.value)}>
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

        <div className={styles.gridTwo} style={{ marginTop: '16px' }}>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Secteur d&apos;activité</span>
            <span className={styles.summaryValue}>{selectedClient ? 'Grossiste Alimentaire' : '—'}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>ICE</span>
            <span className={styles.summaryValue}>{selectedClient ? '001234567890001' : '—'}</span>
          </div>
        </div>
      </section>

      {/* Prestations souhaitées — Card system */}
      <section className={styles.panel}>
        <div className={styles.panelHeaderRow}>
          <h2 className={styles.panelTitle} style={{ marginBottom: 0 }}>Prestations souhaitées</h2>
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

                  const rows = lignes.filter(l => l.codePresta).map(l => {
                    const p = getPrestationByCode(l.codePresta);

                    let qte = 0;
                    let qteLabel = '';

                    if (p.unite === 'Tonne brute') { qte = parseFloat(l.qtValues?.tonnage) || 0; qteLabel = `${qte}\nTonne brute`; }
                    else if (p.unite.startsWith('Palette')) {
                      const isStockage = p.famille === 'Stockage positif' || p.famille === 'Stockage négatif' || p.famille === 'Stockage negatif';
                      if (isStockage) {
                        const poidsTonnes = parseFloat(l.qtValues?.poidsKg) || 0;
                        qte = poidsTonnes * 1000;
                        qteLabel = `${poidsTonnes}\nT`;
                      } else {
                        qte = parseFloat(l.qtValues?.palettes) || 0;
                        qteLabel = `${qte}\nPalettes`;
                      }
                    }
                    else if (p.unite === 'Caisse') { qte = parseFloat(l.qtValues?.caisses) || 0; qteLabel = `${qte}\nCaisses`; }
                    else if (p.unite === 'Forfait/mois') { qte = parseFloat(l.qtValues?.mois) || 0; qteLabel = `${qte}\nForfait/mois`; }
                    else if (p.unite.startsWith('%')) { qte = parseFloat(l.valProduit) || 0; qteLabel = `${qte.toLocaleString('fr-MA')}\nValeur décl.`; }
                    else { qte = parseFloat(l.qtValues?.qte) || 0; qteLabel = `${qte}\nUnités`; }

                    let montant = qte * p.tarif;
                    if (p.code.startsWith('A.')) { montant = (qte * p.tarif) / 100; }

                    if (p.famille === 'Manutention') manutentionHT += montant;
                    else if (p.famille === 'Assurance') assuranceHT += montant;
                    else prestationsHT += montant;

                    let subLines = [];
                    if (['EP.1', 'EP.2', 'EP.3', 'EN.1', 'EN.2', 'EN.3', 'C.1'].includes(p.code)) {
                      const m1 = getPrestationByCode('M.1');
                      const palQte = parseFloat(l.qtValues?.palettes) || 0;
                      const m1Montant = palQte * m1.tarif;
                      subLines.push({ id: 'm1', type: 'manutention', label: 'M.1 Entrée en stock', auto: true, qte: `${palQte} pal.`, tarifInfo: `${m1.tarif} DH/pal.`, montant: m1Montant, color: '#0EA5E9' });
                      manutentionHT += m1Montant;
                    }

                    if (l.famille === 'Location chambre' && l.produitsChambre?.some(pc => pc.congelation)) {
                      (l.produitsChambre || []).filter(pc => pc.congelation).forEach((pc, pcIdx) => {
                        const poidsTonnes = parseFloat(pc.poidsKg) || 0;
                        if (poidsTonnes > 0) {
                          const cMontant = poidsTonnes * 450;
                          subLines.push({ id: `c1-room-${pcIdx}`, type: 'prestation', label: 'C.1 Congélation', auto: true, qte: `${poidsTonnes} T`, tarifInfo: '450 DH / tonne', montant: cMontant, color: '#A855F7' });
                          prestationsHT += cMontant;
                        }
                      });
                      const palCongel = (l.produitsChambre || []).filter(pc => pc.congelation).reduce((sum, pc) => sum + (parseFloat(pc.palettes) || 0), 0);
                      if (palCongel > 0) {
                        const m1Tarif = getPrestationByCode('M.1')?.tarif || 35;
                        const m1Montant = palCongel * m1Tarif;
                        subLines.push({ id: 'm1-room', type: 'manutention', label: 'M.1 Entrée (Produits Congél.)', auto: true, qte: `${palCongel} pal.`, tarifInfo: `${m1Tarif} DH/pal.`, montant: m1Montant, color: '#0EA5E9' });
                        manutentionHT += m1Montant;
                      }
                    }

                    const hasAssuranceIncluse = (p.code.startsWith('EP.4') || p.code.startsWith('EP.5') || p.code.startsWith('EP.6') || p.code.startsWith('EN.4') || p.code.startsWith('EN.5') || p.code.startsWith('EN.6'));
                    if (l.famille === 'Location chambre' && !p.code.startsWith('A.')) {
                      const vmPerKg = parseFloat(l.valProduit) || 0;
                      if (vmPerKg > 0) {
                        const a3Montant = (vmPerKg * 0.2) / 100;
                        subLines.push({ id: 'a3-room', type: 'assurance', label: 'A.3 Assurance chambre', auto: true, qte: `${vmPerKg.toLocaleString('fr-MA')} MAD/kg`, tarifInfo: '0,20%', montant: a3Montant, color: '#EF4444' });
                        assuranceHT += a3Montant;
                      }
                      (l.produitsChambre || []).filter(pc => pc.congelation).forEach((pc, pcIdx) => {
                        const vm = parseFloat(pc.prix) || 0;
                        const poidsTonnes = parseFloat(pc.poidsKg) || 0;
                        const poidsKg = poidsTonnes * 1000;
                        if (vm > 0 && poidsKg > 0) {
                          const a1Montant = (poidsKg * vm * 0.2) / 100;
                          subLines.push({ id: `a1-room-${pcIdx}`, type: 'assurance', label: 'A.1 Assurance congélation', auto: true, qte: `${poidsTonnes.toLocaleString('fr-MA')} T (${poidsKg.toLocaleString('fr-MA')} kg) × ${vm.toLocaleString('fr-MA')} MAD`, tarifInfo: '0,20%', montant: a1Montant, color: '#EF4444' });
                          assuranceHT += a1Montant;
                        }
                      });
                    } else if (!hasAssuranceIncluse && !p.code.startsWith('A.')) {
                      const valDecl = parseFloat(l.valProduit) || 0;
                      const weightKg = (parseFloat(l.qtValues?.tonnage) || 0) * 1000;
                      if (valDecl > 0 && weightKg > 0) {
                        const aMontant = (valDecl * weightKg * 0.2) / 100;
                        const aCode = p.code === 'C.1' ? 'A.1 Assurance congélation' : 'A.2 Assurance entreposage';
                        subLines.push({ id: 'a1', type: 'assurance', label: aCode, auto: true, qte: `${valDecl.toLocaleString('fr-MA')} MAD × ${weightKg.toLocaleString('fr-MA')} kg`, tarifInfo: '0,20%', montant: aMontant, color: '#EF4444' });
                        assuranceHT += aMontant;
                      }
                    }

                    return (
                      <div key={l.id} style={{ display: 'grid', gap: '8px' }}>
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: 'minmax(200px, 1fr) 150px 120px 120px',
                          gap: '16px',
                          alignItems: 'baseline',
                          paddingBottom: '8px',
                          borderBottom: '1px dashed var(--line)'
                        }}>
                          <div>
                            <div style={{ color: p.color || '#F97316', fontWeight: 800, fontSize: '0.95rem' }}>{p.code}</div>
                            <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{p.label}</div>
                          </div>
                          <div style={{ fontSize: '0.95rem' }}>
                            <div style={{ fontWeight: 800, color: 'var(--text)' }}>{qteLabel.split('\n')[0]}</div>
                            <div style={{ fontFamily: 'monospace', color: 'var(--muted)', fontSize: '0.85rem' }}>{qteLabel.split('\n')[1] || ''}</div>
                          </div>
                          <div style={{ fontSize: '0.95rem', color: 'var(--text)', fontFamily: 'monospace', fontWeight: 600 }}>
                            {p.code.startsWith('A.') ? p.tarif + '%' : p.tarif.toLocaleString('fr-MA')}<br /><span style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 400 }}>DH</span>
                          </div>
                          <div style={{ color: p.color || '#F97316', fontWeight: 800, fontSize: '0.95rem', fontFamily: 'monospace' }}>
                            {montant.toLocaleString('fr-MA')}<br /><span style={{ fontSize: '0.75rem' }}>DH</span>
                          </div>
                        </div>

                        {subLines.length > 0 && (
                          <div style={{ background: '#fff', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--line)', display: 'grid', gap: '12px', marginTop: '4px' }}>
                            {subLines.map(sl => (
                              <div key={sl.id} style={{
                                display: 'grid',
                                gridTemplateColumns: 'minmax(200px, 1fr) 150px 120px 120px',
                                gap: '16px',
                                alignItems: 'center'
                              }}>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                  <span style={{ color: sl.color }}>↳</span>
                                  <span style={{ color: sl.color, fontSize: '0.85rem', fontWeight: 600 }}>{sl.label}</span>
                                  {sl.auto && <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>(auto {sl.subTarif ? `· ${sl.subTarif}` : ''})</span>}
                                </div>
                                <div style={{ color: 'var(--text)', fontFamily: 'monospace', fontSize: '0.85rem' }}>{sl.qte}</div>
                                <div style={{ color: 'var(--text)', fontFamily: 'monospace', fontSize: '0.85rem' }}>{sl.tarifInfo}</div>
                                <div style={{ color: sl.color, fontWeight: 600, fontFamily: 'monospace', fontSize: '0.85rem' }}>{sl.montant.toLocaleString('fr-MA')} DH</div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  });

                  const sousTotalHT = prestationsHT + manutentionHT + assuranceHT;
                  const tva = Math.round(sousTotalHT * 0.2);
                  const totalTTC = sousTotalHT + tva;

                  return (
                    <>
                      {rows}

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

      <div className={styles.actions}><Link className={styles.button} href="/demandes-de-devis">Annuler</Link><button className={`${styles.button} ${styles.primary}`} type="button">Créer le devis</button></div>
    </div>
  );
}