'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Plus, ChevronDown, CalendarDays, Clock3, ChevronLeft, Trash2, X,
  Upload, Check, Pencil, Search, Clock, RefreshCcw, CheckCircle2,
  Send, ThumbsUp, XCircle, Download, FileText, Calculator,
  Mail, MessageCircle, Users
} from 'lucide-react';
import styles from '../../demandes-de-devis/nouvelle/nouvelle-demande.module.css';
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
  if (unite === 'Tonne brute') return [{ key: 'tonnage', label: 'Tonnage brut (T)', placeholder: '0.000' }, { key: 'palettes', label: 'Nb. palettes', placeholder: '0' }];
  if (unite.startsWith('Palette')) return [{ key: 'tonnage', label: 'Tonnage brut (T) — si >= 1T', placeholder: '0.000' }, { key: 'palettes', label: 'Nb. palettes', placeholder: '0' }];
  if (unite === 'Caisse') return [{ key: 'caisses', label: 'Nb. caisses', placeholder: '0' }];
  if (unite === 'Forfait/mois') return [{ key: 'mois', label: 'Nb. mois', placeholder: '1' }];
  if (unite.startsWith('%')) return [{ key: 'valeur', label: 'Valeur déclarée (MAD)', placeholder: '0' }];
  return [{ key: 'qte', label: 'Quantité', placeholder: '0' }];
}

const REFERENTIEL_PRODUITS = {
  'Fruits & légumes': { Frais: ['Pomme de terre', 'Tomate', 'Oignon', 'Carotte', 'Courgette', 'Poivron', 'Concombre', 'Laitue', 'Chou-fleur', 'Brocoli', 'Ail', 'Haricot vert', 'Piment', 'Céleri', 'Autre'], Surgelé: ['Petits pois', 'Épinards', 'Maïs', 'Haricots verts', 'Mélange légumes', 'Frites', 'Autre'], Sec: ['Lentilles', 'Pois chiches', 'Haricots secs', 'Fèves', 'Autre'], Conditionné: ['Tomate pelée', 'Concentré tomate', 'Conserve légumes', 'Autre'], Vrac: ['Pomme de terre vrac', 'Oignon vrac', 'Agrumes vrac', 'Autre'] },
  Viande: { Bovine: ['Carcasse bœuf', 'Demi-carcasse', 'Quartier avant', 'Quartier arrière', 'Viande hachée', 'Abats', 'Autre'], Ovine: ['Carcasse agneau', 'Gigot', 'Épaule', 'Abats ovins', 'Autre'], Volaille: ['Poulet entier', 'Poulet découpé', 'Dinde', 'Canard', 'Abats', 'Autre'], Transformée: ['Merguez', 'Kefta', 'Brochettes', 'Charcuterie halal', 'Saucisse', 'Autre'] },
  Poisson: { Blanc: ['Sole', 'Merlu', 'Dorade', 'Bar', 'Cabillaud', 'Autre'], Gras: ['Sardine', 'Maquereau', 'Thon', 'Saumon', 'Anchois', 'Autre'], 'Fruits de mer': ['Crevette', 'Seiche', 'Calmar', 'Poulpe', 'Moule', 'Crabe', 'Autre'], Surgelé: ['Filet surgelé', 'Crevettes surgelées', 'Mélange surgelé', 'Autre'], Transformé: ['Conserve sardine', 'Conserve thon', 'Autre'] },
  'Produits laitiers': { Lait: ['Lait frais pasteurisé', 'Lait UHT', 'Lait écrémé', 'Lait concentré', 'Lait en poudre'], Fromage: ['Fromage frais', 'Fromage fondu', 'Fromage râpé', 'Autre'], Beurre: ['Beurre doux', 'Beurre demi-sel', 'Beurre pâtisserie', 'Margarine'], Yaourt: ['Yaourt nature', 'Yaourt aromatisé', 'Yaourt à boire', 'Lben', 'Crème fraîche'] },
  Glaces: { Artisanale: ['Glace crème', 'Sorbet fruit', 'Granité', 'Autre'], Industrielle: ['Bac 5L', 'Bac 10L', 'Cônes', 'Bâtonnets', 'Sandwichs glacé', 'Autre'], MP: ['Mix à glace', 'Stabilisants', 'Arômes', 'Pâte pralinée', 'Autre'] },
  Pharmaceutique: { Médicaments: ['Médicaments réfrigérés', 'Vaccins', 'Insuline', 'Antibiotiques', 'Autre'], 'MP pharma': ['API', 'Excipients', 'Autre'], Dispositifs: ['Dispositifs médicaux', 'Consommables', 'Autre'] },
  Autre: { Autre: ['Produit non listé'] },
};
const CATEGORIES_PRODUIT = Object.keys(REFERENTIEL_PRODUITS);
const getSousCategories = (cat) => cat ? Object.keys(REFERENTIEL_PRODUITS[cat] ?? {}) : [];
const getProduits = (cat, sousCat) => cat && sousCat ? (REFERENTIEL_PRODUITS[cat]?.[sousCat] ?? []) : [];

const TAUX_OCCUPATION = { 'Stockage positif': 78, 'Stockage négatif': 63, 'Congélation': 45, 'Manutention': 82, 'Location chambre': 55, 'Assurance': null };

const CLIENTS_LIST = ['Société Alpha', 'Green Market SARL', 'Atlas Import-Export', 'Boulangerie Atlas', 'Ice Food Distribution'];
const DEVIS_VALIDE_LIST = {
  'Société Alpha': ['CT-2026-005 — Transport'],
  'Green Market SARL': ['CT-2026-003 — Congélation'],
  'Atlas Import-Export': ['CT-2026-006 — Stockage'],
};

function RemiseEngine({ codePresta, data, onChange }) {
  const prestation = getPrestationByCode(codePresta);
  const famille = prestation?.famille ?? null;
  const taux = famille ? (TAUX_OCCUPATION[famille] ?? null) : null;
  const jaugeColor = taux === null ? 'var(--muted)' : taux > 70 ? 'var(--accent)' : taux > 50 ? '#f2994a' : 'var(--danger)';

  const [modeRemise, setModeRemise] = useState('taux');
  const [remiseSaisie, setRemiseSaisie] = useState('');
  const [remiseDevis, setRemiseDevis] = useState('');
  const [tonnageDevis, setTonnageDevis] = useState('');
  const [motifDevis, setMotifDevis] = useState('');
  const [fichierDevis, setFichierDevis] = useState(null);
  const fichierRef = useRef(null);

  if (!codePresta) return <div className={styles.ligneEmpty}>Sélectionner une prestation pour afficher les options de remise</div>;

  return (
    <div className={styles.remiseEngine}>
      <div className={styles.remiseTabs}>
        <div className={`${styles.remiseTab} ${modeRemise === 'taux' ? styles.remiseTabActive : ''}`}
          style={modeRemise === 'taux' ? { background: 'rgba(242,153,74,0.08)', borderColor: '#f2994a', color: '#f2994a' } : {}}
          onClick={() => setModeRemise('taux')}>Remise taux d&apos;occupation</div>
        <div className={`${styles.remiseTab} ${modeRemise === 'devis' ? styles.remiseTabActive : ''}`} onClick={() => setModeRemise('devis')}>Remise sur devis contradictoire</div>
      </div>

      {modeRemise === 'taux' && (
        <>
          <div className={styles.occupationHeader}>
            <div className={styles.occupationBadges}>
              <span className={styles.ligneCardLabel}>Taux d&apos;occupation secteur</span>
              <span className={styles.badge} style={{ background: `${jaugeColor}22`, color: jaugeColor }}>{famille ?? codePresta}</span>
            </div>
            <span className={styles.occupationValue} style={{ color: jaugeColor }}>{taux !== null ? `${taux}%` : 'N/A'}</span>
          </div>
          <div className={styles.gaugeTrack}><div className={styles.gaugeFill} style={{ width: `${taux ?? 0}%`, background: jaugeColor }} /></div>
          <div className={styles.baremeGrid}>
            {[
              { label: 'Taux > 70%', plage: '5% - 10%', color: 'var(--accent)', active: taux !== null && taux > 70 },
              { label: '50% < Taux ≤ 70%', plage: '10% - 15%', color: '#f2994a', active: taux !== null && taux > 50 && taux <= 70 },
              { label: 'Taux ≤ 50%', plage: '15% - 20%', color: 'var(--danger)', active: taux !== null && taux <= 50 },
            ].map((row) => (
              <div key={row.label} className={`${styles.baremeCard} ${row.active ? styles.baremeCardActive : ''}`} style={row.active ? { background: `${row.color}12`, borderColor: row.color } : {}}>
                <div className={styles.baremeLabel} style={{ color: row.color }}>{row.label}</div>
                <div className={styles.baremeValue}>{row.plage}</div>
              </div>
            ))}
          </div>
          <div className={styles.gridTwo}>
            <div className={styles.field}><label>Remise demandée (%)</label><div className={styles.remiseInputWrap}><input type="number" value={remiseSaisie} onChange={e => setRemiseSaisie(e.target.value)} /><span className={styles.remisePercent}>%</span></div></div>
            <div className={styles.field}><label>Tonnage concerné (T)</label><div className={styles.inputShell}><input type="number" /></div></div>
          </div>
        </>
      )}

      {modeRemise === 'devis' && (
        <div className={styles.stack}>
          <div className={styles.devisInfoBanner}><div className={styles.devisInfoTitle}>REMISE SUR DEVIS CONTRADICTOIRE</div></div>
          <div className={styles.gridTwo}>
            <div className={styles.field}><label>Remise demandée (%)</label><div className={styles.remiseInputWrap}><input type="number" value={remiseDevis} onChange={e => setRemiseDevis(e.target.value)} /><span className={styles.remisePercent}>%</span></div></div>
            <div className={styles.field}><label>Tonnage (T)</label><div className={styles.inputShell}><input type="number" value={tonnageDevis} onChange={e => setTonnageDevis(e.target.value)} /></div></div>
          </div>
          <div className={styles.field}><label>Motif</label><div className={styles.textareaShell}><textarea rows={2} value={motifDevis} onChange={e => setMotifDevis(e.target.value)} /></div></div>
          <div className={styles.uploadZone} onClick={() => fichierRef.current?.click()}><div className={styles.uploadInfoLabel}>{fichierDevis ? fichierDevis.name : 'Joindre un justificatif'}</div><input ref={fichierRef} type="file" style={{ display: 'none' }} onChange={e => setFichierDevis(e.target.files?.[0] ?? null)} /></div>
        </div>
      )}
    </div>
  );
}

function LignePrestation({ idx, data, onChange, onUpdateQt, onRemove, onUpdateFields }) {
  const { famille, codePresta, categorie, sousCat, produit, produitManual, qtValues, valProduit, showDetails, startingDate, endingDate, duration, hasRemise, hasManifest, manifestPrix } = data;

  useEffect(() => {
    if (startingDate && endingDate) {
      const start = new Date(startingDate);
      const end = new Date(endingDate);
      if (!isNaN(start) && !isNaN(end) && end >= start) {
        const diffDays = Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24));
        if (duration !== `${diffDays} jours`) onChange('duration', `${diffDays} jours`);
      } else if (duration !== '') onChange('duration', '');
    } else if (duration !== '') onChange('duration', '');
  }, [startingDate, endingDate, duration, onChange]);

  const prestation = getPrestationByCode(codePresta);
  const prestations = getPrestationsByFamille(famille);
  const quantiteFields = getQuantiteFields(prestation?.unite ?? '');
  const familleColor = famille ? (FAMILLES_COLORS[famille] ?? 'var(--line)') : 'var(--line)';
  const isCampaign = prestation && (prestation.code.startsWith('EP.4') || prestation.code.startsWith('EP.5') || prestation.code.startsWith('EP.6'));

  return (
    <div className={styles.ligneCard} style={{ borderColor: `${familleColor}55`, borderLeftColor: familleColor }}>
      <div className={styles.ligneCardHeader}>
        <span className={styles.ligneCardLabel}>Ligne {idx + 1}</span>
        <button type="button" className={styles.ligneDeleteBtn} onClick={onRemove}><Trash2 size={14} /></button>
      </div>
      <div className={styles.gridTwo} style={{ marginBottom: '12px' }}>
        <div className={styles.field}><label>Type de prestation</label><div className={styles.inputShell}><SearchableSelect value={famille} onChange={e => onUpdateFields({ famille: e.target.value, codePresta: '', showDetails: false })}><option value="" disabled>Sélectionner...</option>{FAMILLES.map(f => <option key={f}>{f}</option>)}</SearchableSelect><span className={styles.fieldIcon}><ChevronDown size={16} /></span></div></div>
        <div className={styles.field}><label>Sous-type de prestation</label><div className={styles.inputShell}><SearchableSelect value={codePresta} onChange={e => onChange('codePresta', e.target.value)} disabled={!famille}><option value="">Sélectionner...</option>{prestations.map(p => <option key={p.code} value={p.code}>{p.code} — {p.label}</option>)}</SearchableSelect><span className={styles.fieldIcon}><ChevronDown size={16} /></span></div></div>
      </div>

      {prestation && (
        <>
          <div className={styles.tarifInfoGrid} style={{ borderColor: `${prestation.color}33` }}>
            <div><div className={styles.tarifInfoLabel}>Unité d&apos;œuvre</div><div className={styles.tarifInfoValue}>{prestation.unite}</div></div>
            <div><div className={styles.tarifInfoLabel}>Tarif {prestation.periode ?? ''}</div><div className={styles.tarifInfoValueAccent} style={{ color: prestation.color }}>{prestation.tarif.toLocaleString('fr-MA')} DH</div></div>
            <div className={styles.assuranceCell}>
              <div className={styles.tarifInfoLabel}>Assurance</div>
              <div className={styles.tarifInfoValue}>{isCampaign ? <span style={{ color: 'var(--success)', fontWeight: 700 }}>Incluse</span> : <span style={{ color: 'var(--muted)' }}>0,20%</span>}</div>
            </div>
            <div className={styles.assuranceCell}>
              <div className={styles.tarifInfoLabel}>Manutention</div>
              <div className={styles.tarifInfoValue}>{isCampaign ? <span style={{ color: 'var(--success)', fontWeight: 700 }}>Incluse</span> : <span style={{ color: 'var(--muted)' }}>Non incluse</span>}</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(quantiteFields.length + 1, 4)}, 1fr)`, gap: '12px', margin: '12px 0' }}>
            {quantiteFields.map(f => (<div key={f.key} className={styles.field}><label>{f.label}</label><div className={styles.inputShell}><input type="number" placeholder={f.placeholder} value={qtValues[f.key] ?? ''} onChange={e => onUpdateQt(f.key, e.target.value)} /></div></div>))}
            <div className={styles.field}><label>Valeur produit (MAD)</label><div className={styles.inputShell}><input type="number" placeholder="Valeur déclarée" value={valProduit} onChange={e => onChange('valProduit', e.target.value)} /></div></div>
          </div>
          <div className={styles.gridThree} style={{ marginBottom: '12px' }}>
            <div className={styles.field}><label>Catégorie produit</label><div className={styles.inputShell}><SearchableSelect value={categorie} onChange={e => onUpdateFields({ categorie: e.target.value, sousCat: '', produit: '', produitManual: '' })}><option value="">Sélectionner</option>{CATEGORIES_PRODUIT.map(c => <option key={c}>{c}</option>)}</SearchableSelect></div></div>
            <div className={styles.field}><label>Sous-catégorie</label><div className={styles.inputShell}><SearchableSelect value={sousCat} onChange={e => onUpdateFields({ sousCat: e.target.value, produit: '', produitManual: '' })} disabled={!categorie}><option value="">Sélectionner</option>{getSousCategories(categorie).map(sc => <option key={sc}>{sc}</option>)}</SearchableSelect></div></div>
            <div className={styles.field}><label>Produit spécifique {produit === 'AUTRE' ? '(Mode manuel)' : ''}</label><div style={{ display: 'flex', gap: '8px' }}><div className={styles.inputShell} style={{ flex: produit === 'AUTRE' ? 0.4 : 1 }}><SearchableSelect value={produit} onChange={e => { onChange('produit', e.target.value); if (e.target.value !== 'AUTRE') onChange('produitManual', ''); }} disabled={!sousCat}><option value="">Sélectionner</option>{getProduits(categorie, sousCat).filter(p => p.toLowerCase() !== 'autre').map(p => <option key={p}>{p}</option>)}{sousCat && <option value="AUTRE">Autre</option>}</SearchableSelect></div>{produit === 'AUTRE' && <div className={styles.inputShell} style={{ flex: 0.6 }}><input type="text" placeholder="Saisir le produit..." value={produitManual || ''} onChange={e => onChange('produitManual', e.target.value)} /></div>}</div></div>
          </div>
          {produit === 'AUTRE' && (produitManual || '').trim() && (
            <div style={{ marginTop: '-4px', marginBottom: '10px', color: 'var(--danger)', fontSize: '0.78rem', fontWeight: 600 }}>
              Ce produit nécessite une validation du service Qualité.
            </div>
          )}
          <button type="button" className={styles.expandBtn} onClick={() => onChange('showDetails', !showDetails)}><ChevronDown size={14} style={{ transform: showDetails ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} /> {showDetails ? 'Masquer' : 'Période — Remise — Manifestation d\'intérêt'}</button>

          {showDetails && (
            <div style={{ marginTop: '14px' }}>
              <div className={styles.gridThree} style={{ marginBottom: '16px' }}>
                <div className={styles.field}><label>Démarrage souhaité</label><div className={styles.inputShell}><input type="date" value={startingDate} onChange={e => onChange('startingDate', e.target.value)} /></div></div>
                <div className={styles.field}><label>Fin souhaitée</label><div className={styles.inputShell}><input type="date" value={endingDate} onChange={e => onChange('endingDate', e.target.value)} /></div></div>
                <div className={styles.field}><label>Durée estimée</label><div className={styles.inputShell} style={{ background: '#f8f8f8' }}><input type="text" readOnly value={duration || ''} style={{ fontWeight: 600 }} /></div></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f8fbfc', borderRadius: '8px', border: '1px solid var(--line)' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Appliquer une remise ?</span>
                <div className={styles.toggleSwitch} style={{ background: hasRemise ? 'var(--accent)' : 'var(--line)' }} onClick={() => onChange('hasRemise', !hasRemise)}><div className={styles.toggleDotSwitch} style={{ left: hasRemise ? 18 : 2 }} /></div>
              </div>
              {hasRemise && <div style={{ marginTop: '12px', padding: '16px', border: '1px solid var(--line)', borderRadius: '12px', background: '#fff' }}><RemiseEngine codePresta={codePresta} data={data} onChange={onChange} /></div>}
            </div>
          )}
        </>
      )}
    </div>
  );
}

const PREFILLED_DEVIS_DATA = {
  'CT-2026-005 — Transport': [
    { id: 101, famille: 'Stockage positif', codePresta: 'EP.1', categorie: 'Fruits & légumes', sousCat: 'Frais', produit: 'Pomme de terre', qtValues: { tonnage: '45', palettes: '100' }, valProduit: '150000', showDetails: true, startingDate: '2026-04-01', endingDate: '2027-04-01', duration: '365 jours', hasRemise: true },
  ],
  'CT-2026-003 — Congélation': [
    { id: 201, famille: 'Congélation', codePresta: 'C.1', categorie: 'Viande', sousCat: 'Bovine', produit: 'Carcasse bœuf', qtValues: { tonnage: '15', palettes: '30' }, valProduit: '350000', showDetails: true, startingDate: '2026-05-15', endingDate: '2027-05-15', duration: '365 jours', hasRemise: true }
  ],
  'CT-2026-006 — Stockage': [
    { id: 301, famille: 'Stockage négatif', codePresta: 'EN.1', categorie: 'Poisson', sousCat: 'Surgelé', produit: 'Crevettes surgelées', qtValues: { tonnage: '10', palettes: '20' }, valProduit: '220000', showDetails: true, startingDate: '2026-06-01', endingDate: '2027-06-01', duration: '365 jours', hasRemise: false }
  ]
};

export default function AjouterAvenantPage() {
  const router = useRouter();
  const [selectedClient, setSelectedClient] = useState('');
  const [selectedContractRef, setSelectedContractRef] = useState('');
  const [lignes, setLignes] = useState([{ id: Date.now(), famille: '', codePresta: '', categorie: '', sousCat: '', produit: '', produitManual: '', qtValues: {}, valProduit: '', showDetails: false, startingDate: '', endingDate: '', duration: '', hasRemise: false, hasManifest: false, manifestPrix: '' }]);

  useEffect(() => {
    if (selectedContractRef && PREFILLED_DEVIS_DATA[selectedContractRef]) {
      // Pre-fill avec les données du devis
      setLignes(PREFILLED_DEVIS_DATA[selectedContractRef].map(l => ({
        ...l,
        id: Date.now() + Math.random(),
        hasManifest: l.hasManifest ?? false,
        manifestPrix: l.manifestPrix ?? ''
      })));
    } else {
      // Reset à une ligne vide si pas de ref
      setLignes([{ id: Date.now(), famille: '', codePresta: '', categorie: '', sousCat: '', produit: '', produitManual: '', qtValues: {}, valProduit: '', showDetails: false, startingDate: '', endingDate: '', duration: '', hasRemise: false, hasManifest: false, manifestPrix: '' }]);
    }
  }, [selectedContractRef]);

  const addLigne = () => setLignes(prev => [...prev, { id: Date.now() + Math.random(), famille: '', codePresta: '', categorie: '', sousCat: '', produit: '', produitManual: '', qtValues: {}, valProduit: '', showDetails: false, startingDate: '', endingDate: '', duration: '', hasRemise: false, hasManifest: false, manifestPrix: '' }]);
  const updateLigne = (id, field, val) => setLignes(prev => prev.map(l => l.id === id ? { ...l, [field]: val } : l));
  const updateLigneFields = (id, fs) => setLignes(prev => prev.map(l => l.id === id ? { ...l, ...fs } : l));
  const updateLigneQt = (id, k, v) => setLignes(prev => prev.map(l => l.id === id ? { ...l, qtValues: { ...l.qtValues, [k]: v } } : l));

  const availableContracts = selectedClient ? (DEVIS_VALIDE_LIST[selectedClient] ?? []) : [];

  return (
    <div className={styles.wizardPage}>
      <nav className={styles.breadcrumb}>
        <Link href="/contrats">Contrats</Link>
        <span className={styles.breadcrumbSep}>/</span>
        <span className={styles.breadcrumbCurrent}>Nouvel avenant</span>
      </nav>

      <section className={styles.panel}>
        <div className={styles.gridTwo}>
          <div className={styles.field}>
            <label>Client</label>
            <div className={styles.inputShell}>
              <SearchableSelect value={selectedClient} onChange={e => { setSelectedClient(e.target.value); setSelectedContractRef(''); }}>
                <option value="" disabled>Sélectionner le client...</option>
                {CLIENTS_LIST.map(c => <option key={c} value={c}>{c}</option>)}
              </SearchableSelect>
              <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
            </div>
          </div>
          <div className={styles.field}>
            <label>Contrat de référence</label>
            <div className={styles.inputShell}>
              <SearchableSelect value={selectedContractRef} onChange={e => setSelectedContractRef(e.target.value)} disabled={!selectedClient}>
                <option value="" disabled>Sélectionner le contrat...</option>
                {availableContracts.map(c => <option key={c} value={c}>{c}</option>)}
              </SearchableSelect>
              <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
            </div>
          </div>
        </div>
      </section>

      {selectedContractRef && (
        <>
          <section className={styles.panel}>
            <div className={styles.panelHeaderRow}>
              <h2 className={styles.panelTitle} style={{ marginBottom: 0 }}>Prestations supplémentaires</h2>
            </div>
            <div style={{ marginTop: '16px' }}>
              {lignes.map((l, index) => (
                <LignePrestation
                  key={l.id}
                  idx={index}
                  data={l}
                  onChange={(f, v) => updateLigne(l.id, f, v)}
                  onUpdateFields={(fs) => updateLigneFields(l.id, fs)}
                  onUpdateQt={(k, v) => updateLigneQt(l.id, k, v)}
                  onRemove={() => setLignes(lignes.filter(x => x.id !== l.id))}
                />
              ))}
            </div>
          </section>

          <div className={styles.actions}>
            <button className={styles.button} onClick={() => router.push('/contrats')}>Annuler</button>
            <Link href="/devis/nouvelle" className={`${styles.button} ${styles.primary}`} type="button">
              Nouveau devis
            </Link>
            <Link href="/contrats" className={`${styles.button} ${styles.primary}`} type="button">
              Ajouter l&apos;avenant
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
