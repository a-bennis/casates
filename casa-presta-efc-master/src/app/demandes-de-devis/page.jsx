'use client';

import { useState, Fragment } from 'react';
import {
  Clock3,
  Send,
  CircleOff,
  FileCheck2,
  Search,
  CalendarDays,
  EllipsisVertical,
  FileText,
  Filter,
  X,
  Download,
  FileDown,
  Plus,
  ChevronDown,
  ChevronRight,
  XCircle,
  CheckCircle2,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './demandes-de-devis.module.css';
import SearchableSelect from '@/components/SearchableSelect';

const summaryCards = [
  { id: 'total', icon: FileText, value: 26, label: 'Total Devis', tone: 'info' },
  { id: 'nouveau', icon: Clock3, value: 5, label: 'Brouillons', tone: 'accent' },
  { id: 'approbation', icon: Send, value: 3, label: 'En approbation', tone: 'lavender' },
  { id: 'client', icon: FileCheck2, value: 4, label: 'Envoyés client', tone: 'success' },
  { id: 'valide', icon: CheckCircle2, value: 13, label: 'Validés', tone: 'success' },
  { id: 'refuse', icon: CircleOff, value: 1, label: 'Refusés', tone: 'danger' },
];

const devisData = [
  {
    id: 'DV-2026-001',
    date: '02/03/2026',
    client: 'Société Alpha',
    source: 'Prospection P-001',
    commercial: 'Y. El Mansouri',
    prestation: 'Stockage positif',
    produit: 'Beurre local',
    tonnage: '15 T',
    quantite: '40 palettes',
    period: '10/04/2026 - 15/04/2026',
    status: 'Nouveau',
    statusKey: 'nouveau',
    tone: 'accent',
    ca: '12 400 DH',
  },
  {
    id: 'DV-2026-002',
    date: '04/03/2026',
    client: 'Société Alpha',
    source: 'Prospection P-001',
    commercial: 'Y. El Mansouri',
    prestation: 'Stockage positif',
    produit: 'Beurre local',
    tonnage: '-',
    quantite: '40 palettes',
    period: '10/04/2026 - 15/04/2026',
    status: 'Envoyé pour approbation',
    statusKey: 'approbation',
    tone: 'lavender',
  },
  {
    id: 'DV-2026-003',
    date: '06/03/2026',
    client: 'Green Market SARL',
    source: 'Commercial',
    commercial: 'Ahmed Benali',
    prestation: 'Congélation',
    produit: 'Fruits surgelés',
    tonnage: '20 T',
    quantite: '60 palettes',
    period: '15/04/2026 - 30/04/2026',
    status: 'Validé par la direction',
    statusKey: 'valide_direction',
    tone: 'gold',
  },
  {
    id: 'DV-2026-004',
    date: '08/03/2026',
    client: 'Green Market SARL',
    source: 'Portail client',
    commercial: 'Ahmed Benali',
    prestation: 'Stockage négatif',
    produit: 'Glaces',
    tonnage: '10 T',
    quantite: '25 palettes',
    period: '01/05/2026 - 30/05/2026',
    status: 'Envoyé au client',
    statusKey: 'envoye_client',
    tone: 'success',
  },
  {
    id: 'DV-2026-005',
    date: '10/03/2026',
    client: 'Atlas Import-Export',
    source: 'Prospection P-003',
    commercial: 'Karim El Fassi',
    prestation: 'Stockage négatif',
    produit: 'Viandes',
    tonnage: '30 T',
    quantite: '80 palettes',
    period: '20/04/2026 - 20/05/2026',
    status: 'Accepté par le client',
    statusKey: 'accepte',
    tone: 'success',
  },
  {
    id: 'DV-2026-006',
    date: '12/03/2026',
    client: 'Atlas Import-Export',
    source: 'Commercial',
    commercial: 'Karim El Fassi',
    prestation: 'Stockage positif',
    produit: 'Produits secs',
    tonnage: '5 T',
    quantite: '15 palettes',
    period: '01/04/2026 - 01/07/2026',
    status: 'Rejeté par le client',
    statusKey: 'rejete',
    tone: 'danger',
    motifRejet: 'Tarif trop élevé par rapport au marché',
    ca: '8 500 DH',
  },
  {
    id: 'DV-2026-007',
    date: '14/03/2026',
    client: 'Frigo Nord',
    source: 'Commercial',
    commercial: 'Sara El Idrissi',
    prestation: 'Stockage négatif',
    produit: 'Poisson',
    tonnage: '18 T',
    quantite: '45 palettes',
    period: '01/05/2026 - 30/06/2026',
    status: 'Contrat généré',
    statusKey: 'contrat_genere',
    tone: 'success',
    ca: '21 600 DH',
  },
];

// Group devis by client
function groupByClient(data) {
  const groups = {};
  data.forEach((d) => {
    if (!groups[d.client]) groups[d.client] = [];
    groups[d.client].push(d);
  });
  return groups;
}

function getStatusTone(statusKey) {
  switch (statusKey) {
    case 'nouveau': return 'accent';
    case 'approbation': return 'lavender';
    case 'valide_direction': return 'gold';
    case 'envoye_client': return 'success';
    case 'accepte': return 'success';
    case 'rejete': return 'danger';
    case 'contrat_genere': return 'success';
    default: return 'accent';
  }
}

function getActionLabel(statusKey) {
  switch (statusKey) {
    case 'nouveau': return 'Envoyer à la direction';
    case 'approbation': return null; // waiting
    case 'valide_direction': return 'Envoyer au client';
    case 'envoye_client': return null; // waiting
    case 'accepte': return 'Générer contrat';
    case 'rejete': return 'Voir motif de refus';
    default: return null;
  }
}

export default function DevisPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('devis_en_cours');
  const [openMenu, setOpenMenu] = useState(null);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [expandedClients, setExpandedClients] = useState({});
  const [rejectModalOpen, setRejectModalOpen] = useState(null);
  const [newDevisModalOpen, setNewDevisModalOpen] = useState(false);
  const [newDevisType, setNewDevisType] = useState('client'); // 'client' | 'prospect'

  const devisArchives = devisData.filter(d => d.statusKey === 'contrat_genere');
  const nouveauxDevis = devisData.filter(d => d.source === 'Portail client');
  const devisEnCours = devisData.filter(d => d.statusKey !== 'contrat_genere' && d.source !== 'Portail client');
  const devisValides = devisData.filter(d => ['accepte', 'valide_direction', 'contrat_genere'].includes(d.statusKey));
  const devisRefuses = devisData.filter(d => ['rejete', 'refuse'].includes(d.statusKey));
  const listeComplete = devisData;

  const activeRows = (
    activeTab === 'nouveaux_devis' ? nouveauxDevis
      : activeTab === 'devis_valides' ? devisValides
        : activeTab === 'devis_refuses' ? devisRefuses
      : activeTab === 'devis_archives' ? devisArchives
        : activeTab === 'liste_devis' ? listeComplete
          : devisEnCours
  );
  const activeTabLabel = (
    activeTab === 'nouveaux_devis' ? 'nouveau devis'
      : activeTab === 'devis_valides' ? 'devis validé'
        : activeTab === 'devis_refuses' ? 'devis refusé'
      : activeTab === 'devis_archives' ? 'devis archivé'
        : 'devis'
  );

  const handleGenerateContract = (row) => {
    const generatedContractsRaw = localStorage.getItem('generatedContracts');
    const generatedContracts = generatedContractsRaw ? JSON.parse(generatedContractsRaw) : [];
    const now = new Date();
    const year = now.getFullYear();
    const sequence = String(generatedContracts.length + 1).padStart(3, '0');
    const contractId = `CT-${year}-${sequence}`;

    const newContract = {
      id: contractId,
      client: row.client,
      devisRef: row.id,
      prestations: row.prestation,
      commercial: row.commercial,
      debut: '-',
      fin: '-',
      tonnage: row.tonnage || '-',
      quantite: row.quantite || '-',
      ca: row.ca || '-',
      caRealise: '-',
      echeance: '-',
      suiviStep: 1,
      statut: 'En cours',
      statutType: 'warning'
    };

    localStorage.setItem('generatedContracts', JSON.stringify([newContract, ...generatedContracts]));
    router.push('/contrats');
  };

  return (
    <>
      <div className={styles.toolbar} style={{ gap: '12px' }}>
        <button className={styles.filterButton} type="button">
          <CalendarDays size={16} />
          30 derniers jours
        </button>
      </div>

      <div className={styles.cards}>
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.id} className={styles.card}>
              <div className={`${styles.cardIcon} ${styles[card.tone]}`}>
                <Icon size={16} />
              </div>
              <div className={styles.cardValue}>{card.value}</div>
              <div className={styles.cardLabel}>{card.label}</div>
            </article>
          );
        })}
      </div>

      <div className={styles.toolbar} style={{ gap: '12px', marginTop: '15px' }}>
        <Link
          className={`${styles.button} ${styles.primary}`}
          href="/demandes-de-devis/nouvelle"
        >
          <Plus size={16} />
          Nouveau devis
        </Link>
      </div>

      <section className={styles.panel}>
        <div className="tableToolbar">
          <div className="tableActions">
            <label className="tableSearch">
              <Search size={16} />
              <input type="search" placeholder={`Rechercher un ${activeTabLabel}...`} />
            </label>
            <div style={{ position: 'relative' }}>
              <button className="filterBtn" onClick={() => setExportMenuOpen(!exportMenuOpen)}>
                <Download size={16} />
                Exporter
              </button>
              {exportMenuOpen && (
                <div style={{
                  position: 'absolute', top: '100%', right: 0, marginTop: '4px',
                  background: 'white', border: '1px solid #ddd', borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 10, minWidth: '140px'
                }}>
                  <button onClick={() => setExportMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', width: '100%', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', fontSize: '14px', borderBottom: '1px solid #eee' }}>
                    <FileDown size={14} color="#1bb178" /> Excel (.xlsx)
                  </button>
                  <button onClick={() => setExportMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', width: '100%', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', fontSize: '14px' }}>
                    <FileText size={14} color="#ef4d4d" /> PDF (.pdf)
                  </button>
                </div>
              )}
            </div>
            <button className="filterBtn" onClick={() => setFilterModalOpen(true)}>
              <Filter size={16} />
              Filtres
            </button>
          </div>
        </div>

        <div className={styles.tabs} role="tablist">
          <button
            className={`${styles.tab} ${activeTab === 'nouveaux_devis' ? styles.active : ''}`}
            onClick={() => setActiveTab('nouveaux_devis')}
          >
            Nouveaux Devis
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'devis_en_cours' ? styles.active : ''}`}
            onClick={() => setActiveTab('devis_en_cours')}
          >
            Devis en cours
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'liste_devis' ? styles.active : ''}`}
            onClick={() => setActiveTab('liste_devis')}
          >
            Liste des devis
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'devis_valides' ? styles.active : ''}`}
            onClick={() => setActiveTab('devis_valides')}
          >
            Devis validés
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'devis_refuses' ? styles.active : ''}`}
            onClick={() => setActiveTab('devis_refuses')}
          >
            Devis refusés
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'devis_archives' ? styles.active : ''}`}
            onClick={() => setActiveTab('devis_archives')}
          >
            Devis archivés
          </button>
        </div>

        {['devis_en_cours', 'liste_devis', 'nouveaux_devis', 'devis_archives', 'devis_valides', 'devis_refuses'].includes(activeTab) && (
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th>N° Devis</th>
                  <th>Date</th>
                  <th>Client</th>
                  <th>Commercial</th>
                  <th>Prestation</th>
                  <th>Produit</th>
                  <th>Tonnage</th>
                  <th>Quantité</th>
                  <th>CA estimé</th>
                  <th>Statut</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {activeRows.length > 0 ? activeRows.map((row) => (
                  <tr key={row.id}>
                    <td style={{ fontWeight: 600 }}>{row.id}</td>
                    <td>{row.date}</td>
                    <td>{row.client}</td>
                    <td>{row.commercial}</td>
                    <td>{row.prestation}</td>
                    <td>{row.produit}</td>
                    <td>{row.tonnage}</td>
                    <td>{row.quantite}</td>
                    <td>{row.ca || '-'}</td>
                    <td>
                      <span className={`${styles.pill} ${styles[getStatusTone(row.statusKey)]}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className={styles.actionCell}>
                      {row.statusKey === 'accepte' ? (
                        <button className={styles.inlineActionBtn} type="button" onClick={() => handleGenerateContract(row)}>Générer contrat</button>
                      ) : row.statusKey === 'rejete' ? (
                        <button className={styles.actionMenuItem} type="button" onClick={() => setRejectModalOpen(row)}>Voir motif</button>
                      ) : (
                        <span className={styles.waitingLabel}>En attente...</span>
                      )}
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={11} style={{ textAlign: 'center', padding: '40px', color: 'var(--muted)' }}>
                      Aucun devis dans cette vue pour le moment.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        <div className={styles.pagination}>
          {[1, 2, 3, 4, 5].map(p => (
            <button key={p} className={`${styles.page} ${p === 1 ? styles.active : ''}`} type="button">{p}</button>
          ))}
        </div>
      </section>

      {/* Modal: Motif de refus */}
      {rejectModalOpen && (
        <div className="filterModalOverlay" onClick={() => setRejectModalOpen(null)}>
          <div className="filterModalContent" onClick={e => e.stopPropagation()} style={{ maxWidth: '480px' }}>
            <div className="filterModalHeader">
              <h3>Motif de refus — {rejectModalOpen.id}</h3>
              <button className="filterModalClose" onClick={() => setRejectModalOpen(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="filterModalBody">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <XCircle size={20} color="#e7000b" />
                <span style={{ fontWeight: 700, color: '#e7000b' }}>Devis rejeté par le client</span>
              </div>
              <div style={{ background: '#fef5f5', borderRadius: '10px', padding: '16px', border: '1px solid rgba(231,0,11,0.1)' }}>
                <div style={{ fontWeight: 600, marginBottom: '6px', fontSize: '0.88rem' }}>Motif :</div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text)' }}>
                  {rejectModalOpen.motifRejet || 'Aucun motif fourni.'}
                </p>
              </div>
              <div style={{ marginTop: '16px' }}>
                <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: '6px' }}>Client : {rejectModalOpen.client}</div>
                <div style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>Prestation : {rejectModalOpen.prestation}</div>
              </div>
            </div>
            <div className="filterModalFooter">
              <button className={`${styles.button}`} onClick={() => setRejectModalOpen(null)}>Fermer</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Nouveau devis */}
      {newDevisModalOpen && (
        <div className="filterModalOverlay" onClick={() => setNewDevisModalOpen(false)}>
          <div className="filterModalContent" onClick={e => e.stopPropagation()} style={{ maxWidth: '620px' }}>
            <div className="filterModalHeader">
              <h3>Nouveau devis</h3>
              <button className="filterModalClose" onClick={() => setNewDevisModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="filterModalBody">
              {/* Type selector */}
              <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                <button
                  className={`${styles.typeToggle} ${newDevisType === 'client' ? styles.typeToggleActive : ''}`}
                  onClick={() => setNewDevisType('client')}
                >
                  Client existant
                </button>
                <button
                  className={`${styles.typeToggle} ${newDevisType === 'prospect' ? styles.typeToggleActive : ''}`}
                  onClick={() => setNewDevisType('prospect')}
                >
                  Prospect
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {newDevisType === 'client' ? (
                  <div className="filterField">
                    <label>Client</label>
                    <div className={styles.inputShell}>
                      <SearchableSelect className="filterSelect" defaultValue="">
                        <option value="" disabled>Sélectionner un client</option>
                        <option>Société Alpha</option>
                        <option>Green Market SARL</option>
                        <option>Atlas Import-Export</option>
                        <option>Frais Express</option>
                      </SearchableSelect>
                    </div>
                  </div>
                ) : (
                  <div className="filterField">
                    <label>N° Prospection</label>
                    <div className={styles.inputShell}>
                      <SearchableSelect className="filterSelect" defaultValue="">
                        <option value="" disabled>Sélectionner une prospection</option>
                        <option>P-001 — Atlas Import</option>
                        <option>P-002 — Fresh Fruits</option>
                        <option>P-003 — Green Market</option>
                      </SearchableSelect>
                    </div>
                  </div>
                )}
                <div className="filterField">
                  <label>Commercial</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" defaultValue="">
                      <option value="" disabled>Sélectionner un commercial</option>
                      <option>Y. El Mansouri</option>
                      <option>Ahmed Benali</option>
                      <option>Karim El Fassi</option>
                    </SearchableSelect>
                  </div>
                </div>
              </div>

              {/* Prestations section */}
              <div style={{ marginTop: '20px', borderTop: '1px dashed var(--line)', paddingTop: '20px' }}>
                <h4 style={{ margin: '0 0 12px', fontSize: '0.95rem', fontWeight: 700 }}>Prestations d&apos;intérêt</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="filterField">
                    <label>Prestation</label>
                    <div className={styles.inputShell}>
                      <SearchableSelect className="filterSelect" defaultValue="">
                        <option value="" disabled>Sélectionner</option>
                        <option>Stockage positif</option>
                        <option>Stockage négatif</option>
                        <option>Congélation</option>
                        <option>Manutention</option>
                        <option>Transport</option>
                      </SearchableSelect>
                    </div>
                  </div>
                  <div className="filterField">
                    <label>Produit</label>
                    <div className={styles.inputShell}>
                      <input type="text" className="filterSelect" placeholder="Ex: Beurre local" style={{ padding: '0 12px' }} />
                    </div>
                  </div>
                  <div className="filterField">
                    <label>Tonnage</label>
                    <div className={styles.inputShell}>
                      <input type="text" className="filterSelect" placeholder="Ex: 15 T" style={{ padding: '0 12px' }} />
                    </div>
                  </div>
                  <div className="filterField">
                    <label>Quantité (palettes)</label>
                    <div className={styles.inputShell}>
                      <input type="text" className="filterSelect" placeholder="Ex: 40" style={{ padding: '0 12px' }} />
                    </div>
                  </div>
                  <div className="filterField">
                    <label>Du</label>
                    <div className={styles.inputShell}>
                      <input type="date" className="filterSelect" style={{ padding: '0 12px' }} />
                    </div>
                  </div>
                  <div className="filterField">
                    <label>Au</label>
                    <div className={styles.inputShell}>
                      <input type="date" className="filterSelect" style={{ padding: '0 12px' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="filterModalFooter">
              <button className={styles.button} onClick={() => setNewDevisModalOpen(false)}>Annuler</button>
              <button className={`${styles.button} ${styles.primary}`} onClick={() => setNewDevisModalOpen(false)}>Créer le devis</button>
            </div>
          </div>
        </div>
      )}

      {/* Filter modal */}
      {filterModalOpen && (
        <div className="filterModalOverlay" onClick={() => setFilterModalOpen(false)}>
          <div className="filterModalContent" onClick={e => e.stopPropagation()}>
            <div className="filterModalHeader">
              <h3>Filtres de recherche</h3>
              <button className="filterModalClose" onClick={() => setFilterModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="filterModalBody">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="filterField">
                  <label>N° Devis</label>
                  <div className={styles.inputShell}>
                    <input type="text" className="filterSelect" placeholder="Ex: DV-2026-001" style={{ padding: '0 12px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Client</label>
                  <div className={styles.inputShell}>
                    <input type="text" className="filterSelect" placeholder="Ex: Société Alpha" style={{ padding: '0 12px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Du</label>
                  <div className={styles.inputShell}>
                    <input type="date" className="filterSelect" style={{ padding: '0 12px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Au</label>
                  <div className={styles.inputShell}>
                    <input type="date" className="filterSelect" style={{ padding: '0 12px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Statut</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" defaultValue="">
                      <option value="" disabled>Sélectionner un statut</option>
                      <option>Nouveau</option>
                      <option>Envoyé pour approbation</option>
                      <option>Validé par la direction</option>
                      <option>Envoyé au client</option>
                      <option>Accepté par le client</option>
                      <option>Rejeté par le client</option>
                    </SearchableSelect>
                  </div>
                </div>
                <div className="filterField">
                  <label>Commercial</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" defaultValue="">
                      <option value="" disabled>Sélectionner un commercial</option>
                      <option>Y. El Mansouri</option>
                      <option>Ahmed Benali</option>
                      <option>Karim El Fassi</option>
                    </SearchableSelect>
                  </div>
                </div>
                <div className="filterField">
                  <label>Prestation</label>
                  <div className={styles.inputShell}>
                    <input type="text" className="filterSelect" placeholder="Ex: Stockage" style={{ padding: '0 12px' }} />
                  </div>
                </div>
              </div>
            </div>
            <div className="filterModalFooter">
              <button className={styles.button} onClick={() => setFilterModalOpen(false)}>Réinitialiser</button>
              <button className={`${styles.button} ${styles.primary}`} onClick={() => setFilterModalOpen(false)}>Appliquer</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
