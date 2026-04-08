'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ListPlus, Download, Send, RefreshCcw, FilePlus2, Upload, ChevronDown, Plus, FileText, FilePlus } from 'lucide-react';
import styles from './contrat-details.module.css';
import SearchableSelect from '@/components/SearchableSelect';

const avenants = [

];

const TABS = [
  { id: 'general', label: 'Informations générales du client' },
  { id: 'prestations', label: 'Prestations' },
  { id: 'contrat', label: 'Clause' },
  { id: 'documents', label: 'Contrat' },
  { id: 'avenants', label: `Avenant (${avenants.length})` }
];

const PRESTATIONS_DATA = [
  {
    prestation: 'Stockage positif',
    sousPrestation: 'Entrée en stock',
    volume: '200 palettes / mois',
    tarif: '15 MAD / palette'
  },
  {
    prestation: 'Stockage positif',
    sousPrestation: 'Préparation & chargement',
    volume: '150 palettes / mois',
    tarif: '12 MAD / palette'
  },
  {
    prestation: 'Stockage positif',
    sousPrestation: 'Cross dock',
    volume: '100 palettes / mois',
    tarif: '10 MAD / palette'
  },
  {
    prestation: 'Congélation',
    sousPrestation: 'Congélation (-35°C)',
    volume: '50 tonnes',
    tarif: '0.80 MAD / kg'
  }
];

const DOCUMENTS_DATA = [
  {
    id: 'D-1',
    document: 'Contrat généré',
    type: 'PDF',
    action: 'Télécharger'
  },
  {
    id: 'D-2',
    document: 'Contrat signé',
    type: 'PDF',
    action: 'Télécharger'
  }
];

export default function ContratDetailsPage() {
  const params = useParams();
  const rawId = params?.id;
  const contratId = Array.isArray(rawId) ? rawId[0] ?? 'CT-005' : rawId ?? 'CT-005';

  const [activeTab, setActiveTab] = useState('general');
  const [isAddDocModalOpen, setIsAddDocModalOpen] = useState(false);
  const [isDumeModalOpen, setIsDumeModalOpen] = useState(false);
  const [isRenewModalOpen, setIsRenewModalOpen] = useState(false);

  const [renewDates, setRenewDates] = useState({
    debut: '2026-04-06', // Default to next day after current end date 05/04/2026
    fin: '2027-04-06'
  });
  const [renewDuration, setRenewDuration] = useState('12 mois');

  // Auto-calculate duration
  useEffect(() => {
    if (renewDates.debut && renewDates.fin) {
      const start = new Date(renewDates.debut);
      const end = new Date(renewDates.fin);
      if (!isNaN(start) && !isNaN(end) && end > start) {
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const months = Math.round(diffDays / 30.4375); // Average month length
        setRenewDuration(`${months} mois`);
      } else {
        setRenewDuration('0 mois');
      }
    }
  }, [renewDates]);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.breadcrumbRow}>
          <div className={styles.breadcrumb}>
            <Link href="/contrats">Contrats</Link>
            <span>/</span>
            <strong>Contrat {contratId}</strong>
          </div>
        </div>
      </div>

      <div className={styles.tabBar} role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <section className={styles.panel}>
        {activeTab === 'general' && (
          <>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>N° contrat</span>
                <span className={styles.infoValue}>{contratId}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>N° client</span>
                <span className={styles.infoValue}>CL-021</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Nom client</span>
                <span className={styles.infoValue}>Global Market</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Type client</span>
                <span className={styles.infoValue}>Personne morale</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Contact principal</span>
                <span className={styles.infoValue}>M. Karim Benali</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Téléphone</span>
                <span className={styles.infoValue}>+212 6 45 78 90 21</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Email</span>
                <span className={styles.infoValue}>karim.benali@globalmarket.ma</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Commercial</span>
                <span className={styles.infoValue}>Youssef El Mansouri</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Date début contrat</span>
                <span className={styles.infoValue}>10/01/2025</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Date fin contrat</span>
                <span className={styles.infoValue}>05/04/2026</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Durée contrat</span>
                <span className={styles.infoValue}>12 mois</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Montant estimé</span>
                <span className={styles.infoValue}>110000 MAD</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Statut</span>
                <div className={styles.infoValue}>
                  <span className={`${styles.statusBadge} ${styles.statusActive}`}>
                    Contrat actif
                  </span>
                </div>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Échéance</span>
                <span className={styles.infoValue}>25 jours restants</span>
              </div>
            </div>
          </>
        )}

        {activeTab === 'prestations' && (
          <>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>Prestation</th>
                    <th>Sous Prestation</th>
                    <th>Volume estimé</th>
                    <th>Tarif</th>
                  </tr>
                </thead>
                <tbody>
                  {PRESTATIONS_DATA.map((row, i) => {
                    // Logic to calculate rowSpan for merged cells
                    const isFirstOfGroup = i === 0 || PRESTATIONS_DATA[i - 1].prestation !== row.prestation;
                    let rowSpan = 1;
                    if (isFirstOfGroup) {
                      for (let j = i + 1; j < PRESTATIONS_DATA.length; j++) {
                        if (PRESTATIONS_DATA[j].prestation === row.prestation) {
                          rowSpan++;
                        } else {
                          break;
                        }
                      }
                    }

                    return (
                      <tr key={i}>
                        {isFirstOfGroup && (
                          <td rowSpan={rowSpan} style={{ verticalAlign: 'middle', fontWeight: 600, borderRight: '1px solid var(--line)' }}>
                            {row.prestation}
                          </td>
                        )}
                        <td>{row.sousPrestation}</td>
                        <td>{row.volume}</td>
                        <td>{row.tarif}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'contrat' && (
          <>
            <div className={styles.conditionBlock}>
              <h3>Conditions générales</h3>
              <ul>
                <li>Le prestataire assure le stockage et la manutention des marchandises dans ses installations.</li>
                <li>Les marchandises doivent respecter les normes sanitaires et réglementaires.</li>
                <li>Le client s&apos;engage à régler les factures dans un délai de 30 jours.</li>
                <li>Le contrat est conclu pour la durée indiquée et renouvelable selon accord des parties.</li>
              </ul>
            </div>
            <div className={styles.conditionBlock}>
              <h3>Conditions particulières</h3>
              <ul>
                <li>Volume contractuel : 200 palettes / mois minimum</li>
                <li>Tarif préférentiel appliqué pour la manutention.</li>
                <li>Congélation réservée pour produits surgelés alimentaires.</li>
                <li>Engagement client : 12 mois minimum.</li>
              </ul>
            </div>
          </>
        )}

        {activeTab === 'documents' && (
          <>
            <div className={styles.panelHeader} style={{ justifyContent: 'flex-end' }}>
              <div className={styles.panelActions}>
                <button
                  className={`${styles.btn} ${styles.btnPrimary}`}
                  type="button"
                  onClick={() => setIsAddDocModalOpen(true)}
                >
                  <FilePlus2 size={16} />
                  Ajouter un contrat
                </button>
              </div>
            </div>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>Contrat</th>
                    <th>Type</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {DOCUMENTS_DATA.map((doc) => (
                    <tr key={doc.id}>
                      <td>{doc.document}</td>
                      <td>{doc.type}</td>
                      <td>
                        <button className={styles.actionButton} type="button">
                          {doc.action}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'avenants' && (
          <>
            <div className={styles.panelHeader} style={{ justifyContent: 'flex-end' }}>
              <div className={styles.panelActions} style={{ display: 'flex', gap: '12px' }}>
                <Link
                  href="/contrats/avenant"
                  className={`${styles.btn} ${styles.btnPrimary}`}
                >
                  <ListPlus size={16} />
                  Nouvel avenant
                </Link>
              </div>
            </div>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>Réf Avenant</th>
                    <th>Type</th>
                    <th>Date effet</th>
                    <th>Statut</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {avenants.length === 0 ? (
                    <tr>
                      <td colSpan={5} style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
                        Aucun avenant pour ce contrat.
                      </td>
                    </tr>
                  ) : (
                    avenants.map((av) => (
                      <tr key={av.id}>
                        <td>{av.ref}</td>
                        <td>{av.type}</td>
                        <td>{av.date}</td>
                        <td>{av.statut}</td>
                        <td>
                          <button className={styles.actionButton} type="button">
                            Voir
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      <div className={styles.bottomActions}>
        <Link href="/contrats/avenant" className={styles.btn}>
          <ListPlus size={16} />
          Ajouter avenant
        </Link>
        <button className={styles.btn} type="button">
          <Download size={16} />
          Télécharger contrat
        </button>
        <button className={`${styles.btn} ${styles.btnDark}`} type="button">
          <Send size={16} />
          Envoyer au client
        </button>
      </div>

      {isRenewModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsRenewModalOpen(false)}>
          <div className={styles.modalCard} style={{ maxWidth: '600px' }} onClick={(e) => e.stopPropagation()}>
            <div className={styles.panelHeader} style={{ marginBottom: '20px' }}>
              <h2 className={styles.panelTitle} style={{ marginBottom: 0 }}>Renouveler le contrat</h2>
            </div>

            <div className={styles.infoGrid} style={{ gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px', padding: '16px', background: '#f9f9f9', borderRadius: '8px' }}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>N° contrat actuel</span>
                <span className={styles.infoValue}>{contratId}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Client</span>
                <span className={styles.infoValue}>Global Market (CL-021)</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Commercial</span>
                <span className={styles.infoValue}>Youssef El Mansouri</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Montant estimé actuel</span>
                <span className={styles.infoValue}>110 000 MAD</span>
              </div>
            </div>

            <div className={styles.documentGrid} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <h3 style={{ gridColumn: '1 / -1', fontSize: '1rem', fontWeight: 700, margin: '8px 0' }}>Nouvelle période</h3>

              <div className={styles.field}>
                <label>Nouveau Date début</label>
                <div className={styles.inputShell}>
                  <input
                    type="date"
                    value={renewDates.debut}
                    onChange={(e) => setRenewDates({ ...renewDates, debut: e.target.value })}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label>Nouveau Date fin</label>
                <div className={styles.inputShell}>
                  <input
                    type="date"
                    value={renewDates.fin}
                    onChange={(e) => setRenewDates({ ...renewDates, fin: e.target.value })}
                  />
                </div>
              </div>

              <div className={styles.field} style={{ gridColumn: '1 / -1' }}>
                <label>Durée calculée</label>
                <div className={styles.inputShell} style={{ background: '#f5f5f5' }}>
                  <input type="text" readOnly value={renewDuration || '—'} style={{ fontWeight: 600 }} />
                </div>
              </div>

              <button
                className={`${styles.btn} ${styles.btnPrimary} ${styles.validerBtn}`}
                type="button"
                style={{ gridColumn: '1 / -1', marginTop: '10px' }}
                onClick={() => setIsRenewModalOpen(false)}
              >
                Générer renouvellement
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddDocModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsAddDocModalOpen(false)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.panelHeader} style={{ marginBottom: '20px' }}>
              <h2 className={styles.panelTitle}>Ajouter un contrat</h2>
            </div>
            <div className={styles.documentGrid}>
              <div className={styles.field}>
                <label>Contrat</label>
                <div className={styles.inputShell}>
                  <input type="text" placeholder="Charger le contrat" readOnly />
                  <span className={styles.fieldIcon}><Upload size={16} /></span>
                </div>
              </div>
              <div className={styles.field}>
                <label>Type de contrat</label>
                <div className={styles.inputShell}>
                  <SearchableSelect defaultValue="">
                    <option value="" disabled>Type de document</option>
                    <option>CIN</option>
                    <option>Registre de commerce</option>
                    <option>Agrément sanitaire ONSSA</option>
                  </SearchableSelect>
                  <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                </div>
              </div>
              <button
                className={`${styles.btn} ${styles.btnPrimary} ${styles.validerBtn}`}
                type="button"
                onClick={() => setIsAddDocModalOpen(false)}
              >
                Valider
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Avenant modal removed as per user request (now redirecting to /contrats/avenant) */}
      {isDumeModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsDumeModalOpen(false)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.panelHeader} style={{ marginBottom: '20px' }}>
              <h2 className={styles.panelTitle}>Ajouter DUME</h2>
            </div>
            <div className={styles.documentGrid}>
              <div className={styles.field} style={{ gridColumn: '1 / -1' }}>
                <label>Fichier DUME</label>
                <div className={styles.inputShell}>
                  <input type="file" style={{ padding: '8px 12px', height: 'auto' }} />
                </div>
              </div>
              <button
                className={`${styles.btn} ${styles.btnPrimary} ${styles.validerBtn}`}
                type="button"
                style={{ width: 'fit-content', justifySelf: 'end', marginTop: '10px' }}
                onClick={() => setIsDumeModalOpen(false)}
              >
                Valider
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
