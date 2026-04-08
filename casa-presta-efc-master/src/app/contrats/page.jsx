'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileCheck, AlertTriangle, Clock, Search, ChevronDown, MoreHorizontal, CheckCircle2, History, MousePointer2, Filter, X, Download, FileDown, FileText, CalendarDays, Plus, EllipsisVertical, RefreshCw, FilePlus } from 'lucide-react';
import styles from './contrats.module.css';
import SearchableSelect from '@/components/SearchableSelect';

const contractsData = [
  {
    id: 'CT-2026-001',
    client: 'Société Alpha',
    devisRef: 'DV-2026-005',
    prestations: 'Stockage positif',
    commercial: 'Youssef El Mansouri',
    debut: '01/01/2026',
    fin: '01/01/2027',
    tonnage: '50 T',
    quantite: '120 pal.',
    ca: '12 500 DH',
    caRealise: '8 200 DH',
    echeance: '295 jours',
    suiviStep: 6,
    statut: 'Signé direction',
    statutType: 'active'
  },
  {
    id: 'CT-2025-045',
    client: 'Green Market SARL',
    devisRef: 'DV-2026-003',
    prestations: 'Stockage négatif',
    commercial: 'Ahmed Benali',
    debut: '15/03/2025',
    fin: '15/03/2026',
    tonnage: '20 T',
    quantite: '60 pal.',
    ca: '8 900 DH',
    caRealise: '8 900 DH',
    echeance: '3 jours',
    suiviStep: 4,
    statut: 'Envoyé au client',
    statutType: 'urgent'
  },
  {
    id: 'CT-2025-089',
    client: 'Atlas Import-Export',
    devisRef: 'DV-2026-006',
    prestations: 'Congélation, Stockage négatif',
    commercial: 'Karim El Fassi',
    debut: '01/06/2025',
    fin: '01/06/2026',
    tonnage: '30 T',
    quantite: '80 pal.',
    ca: '24 000 DH',
    caRealise: '15 500 DH',
    echeance: '81 jours',
    suiviStep: 2,
    statut: 'En cours',
    statutType: 'warning'
  },
  {
    id: 'CT-2026-010',
    client: 'Frais Express',
    devisRef: 'DV-2026-008',
    prestations: 'Stockage positif',
    commercial: 'Ahmed Benali',
    debut: '-',
    fin: '-',
    tonnage: '10 T',
    quantite: '25 pal.',
    ca: '15 200 DH',
    caRealise: '-',
    echeance: '-',
    suiviStep: 1,
    statut: 'Inactif',
    statutType: 'inactive'
  }
];

const renewalsData = [
  {
    id: 'CT-2025-045',
    client: 'Green Market SARL',
    prestations: 'Stockage négatif',
    commercial: 'Ahmed Benali',
    dateFin: '15/03/2026',
    joursRestants: 3,
    montant: '8 900 DH',
    priorite: 'Haute',
    prioriteType: 'high'
  },
  {
    id: 'CT-2025-046',
    client: 'Frais Express',
    prestations: 'Stockage positif',
    commercial: 'Ahmed Benali',
    dateFin: '20/03/2026',
    joursRestants: 8,
    montant: '15 200 DH',
    priorite: 'Haute',
    prioriteType: 'high'
  },
  {
    id: 'CT-2025-050',
    client: 'Maroc Logistique',
    prestations: 'Stockage positif',
    commercial: 'Youssef El Mansouri',
    dateFin: '10/04/2026',
    joursRestants: 29,
    montant: '5 500 DH',
    priorite: 'Haute',
    prioriteType: 'high'
  },
  {
    id: 'CT-2025-062',
    client: 'Agro Indus',
    prestations: 'Location chambre',
    commercial: 'Karim El Fassi',
    dateFin: '12/05/2026',
    joursRestants: 61,
    montant: '45 000 DH',
    priorite: 'Moyenne',
    prioriteType: 'medium'
  }
];

const suiviSteps = [
  { step: 1, label: 'Inactif' },
  { step: 2, label: 'En cours' },
  { step: 3, label: 'Validé' },
  { step: 4, label: 'Envoyé au client' },
  { step: 5, label: 'Validé/Rejeté client' },
  { step: 6, label: 'Signé client' },
  { step: 7, label: 'Signé direction' },
];

function getActionForStep(step) {
  switch (step) {
    case 1: return 'Générer contrat';
    case 2: return 'Consulter contrat';
    case 3: return 'Envoyer au client';
    case 4: return 'En attente client';
    case 5: return 'En attente signature';
    case 6: return 'En attente direction';
    default: return 'Consulter';
  }
}

function getStatutStyle(statutType) {
  switch (statutType) {
    case 'active': return styles.statusActive;
    case 'urgent': return styles.statusUrgent;
    case 'warning': return styles.statusWarning;
    case 'inactive': return styles.statusInactive;
    default: return styles.statusActive;
  }
}

export default function ContratsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [addContratModalOpen, setAddContratModalOpen] = useState(false);
  const [avenantModalOpen, setAvenantModalOpen] = useState(false);
  const [contractsRows, setContractsRows] = useState(contractsData);

  useEffect(() => {
    const generatedContractsRaw = localStorage.getItem('generatedContracts');
    const generatedContracts = generatedContractsRaw ? JSON.parse(generatedContractsRaw) : [];
    setContractsRows([...generatedContracts, ...contractsData]);
  }, []);

  const handleRowClick = (id) => {
    router.push(`/contrats/${id}`);
  };

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <button className={styles.dateButton} type="button">
          <CalendarDays size={18} />
          30 derniers jours
        </button>
      </div>

      {/* KPI Cards */}
      <div className={styles.summaryGrid} style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className={styles.card}>
          <div className={`${styles.cardIcon} ${styles.iconDanger}`}>
            <AlertTriangle size={20} />
          </div>
          <div className={styles.cardMeta}>
            <strong>12</strong>
            <span>Contrats Échus</span>
            <small style={{ color: 'var(--danger)', fontWeight: 600 }}>Action requise</small>
          </div>
        </div>
        <div className={styles.card}>
          <div className={`${styles.cardIcon} ${styles.iconWarning}`}>
            <Clock size={20} />
          </div>
          <div className={styles.cardMeta}>
            <strong>5</strong>
            <span>En cours (Direction)</span>
          </div>
        </div>
        <div className={styles.card}>
          <div className={`${styles.cardIcon} ${styles.iconSuccess}`}>
            <FileCheck size={20} />
          </div>
          <div className={styles.cardMeta}>
            <strong>28</strong>
            <span>Signés ce mois</span>
            <small style={{ color: '#06b064', fontWeight: 600 }}>+8 vs mois dernier</small>
          </div>
        </div>
        <div className={styles.card}>
          <div className={`${styles.cardIcon} ${styles.iconInfo}`}>
            <MousePointer2 size={20} />
          </div>
          <div className={styles.cardMeta}>
            <strong>450k MAD</strong>
            <span>Total Revenu Contrat</span>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className={styles.actionRow}>
        <button className={styles.primaryButton} onClick={() => router.push('/contrats/ajouter')}>
          <Plus size={16} />
          Ajouter contrat
        </button>
        <button className={styles.secondaryButton} onClick={() => router.push('/contrats/avenant')}>
          <FilePlus size={16} />
          Ajouter avenant
        </button>
      </div>

      {/* Main Panel */}
      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <div className={styles.tabsRow}>
            <button
              className={`${styles.tabButton} ${activeTab === 'list' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('list')}
            >
              Liste de contrats
            </button>
            <button
              className={`${styles.tabButton} ${activeTab === 'renewals' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('renewals')}
            >
              Renouvellements
            </button>
          </div>

          <div className="tableToolbar" style={{ marginTop: '20px' }}>
            <div className="tableActions">
              <label className="tableSearch">
                <Search size={16} />
                <input type="search" placeholder="Rechercher par client ou contrat.." />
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
        </div>

        <div className={styles.tableWrap} style={{ marginTop: '20px' }}>
          {activeTab === 'list' ? (
            <table>
              <thead>
                <tr>
                  <th>N° Contrat</th>
                  <th>Devis réf.</th>
                  <th>Client</th>
                  <th>Prestations</th>
                  <th>Commercial</th>
                  <th>Tonnage</th>
                  <th>Quantité</th>
                  <th>Début</th>
                  <th>Fin</th>
                  <th>CA réalisé</th>
                  <th>CA</th>
                  <th>Échéance</th>
                  <th>Suivi</th>
                  <th>Statut</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {contractsRows.map((contract) => (
                  <tr
                    key={contract.id}
                    className={styles.clickableRow}
                  >
                    <td style={{ fontWeight: 600, cursor: 'pointer' }} onClick={() => handleRowClick(contract.id)}>{contract.id}</td>
                    <td style={{ color: 'var(--accent)', fontWeight: 600 }}>{contract.devisRef}</td>
                    <td>{contract.client}</td>
                    <td>{contract.prestations}</td>
                    <td>{contract.commercial}</td>
                    <td>{contract.tonnage}</td>
                    <td>{contract.quantite}</td>
                    <td>{contract.debut}</td>
                    <td>{contract.fin}</td>
                    <td>{contract.caRealise}</td>
                    <td>{contract.ca}</td>
                    <td>{contract.echeance}</td>
                    <td>
                      <div className={styles.miniStepper}>
                        {suiviSteps.map((s) => (
                          <div
                            key={s.step}
                            className={`${styles.miniStep} ${contract.suiviStep >= s.step ? styles.miniStepDone : ''}`}
                            title={s.label}
                          />
                        ))}
                      </div>
                    </td>
                    <td>
                      <span className={`${styles.pill} ${getStatutStyle(contract.statutType)}`}>
                        {contract.statut}
                      </span>
                    </td>
                    <td className={styles.actionCell}>
                      <button
                        className={styles.actionTrigger}
                        type="button"
                        onClick={() => setOpenMenu(openMenu === contract.id ? null : contract.id)}
                      >
                        <EllipsisVertical size={16} />
                      </button>
                      {openMenu === contract.id && (
                        <div className={styles.actionMenu}>
                          <button className={styles.actionMenuItem} type="button" onClick={() => setOpenMenu(null)}>
                            {getActionForStep(contract.suiviStep)}
                          </button>
                          <button className={styles.actionMenuItem} type="button" onClick={() => { setOpenMenu(null); handleRowClick(contract.id); }}>
                            Consulter contrat
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>N° Contrat</th>
                  <th>Client</th>
                  <th>Prestations</th>
                  <th>Commercial</th>
                  <th>Date fin</th>
                  <th>Jours restants</th>
                  <th>Montant</th>
                  <th>Priorité</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {renewalsData.map((renewal) => (
                  <tr key={renewal.id}>
                    <td style={{ fontWeight: 600 }}>{renewal.id}</td>
                    <td>{renewal.client}</td>
                    <td>{renewal.prestations}</td>
                    <td>{renewal.commercial}</td>
                    <td>{renewal.dateFin}</td>
                    <td>
                      <span style={{ color: renewal.joursRestants < 30 ? '#eb5757' : 'inherit', fontWeight: 600 }}>
                        {renewal.joursRestants} jours
                      </span>
                    </td>
                    <td>{renewal.montant}</td>
                    <td>
                      <span className={renewal.prioriteType === 'high' ? styles.priorityHigh : styles.priorityMedium}>
                        {renewal.priorite}
                      </span>
                    </td>
                    <td>
                      <button className={styles.actionBtn}>
                        Renouveler
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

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
                  <label>N° Contrat</label>
                  <div className={styles.inputShell}>
                    <input type="text" className="filterSelect" placeholder="Ex: CT-2026-001" style={{ padding: '0 12px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Client</label>
                  <div className={styles.inputShell}>
                    <input type="text" className="filterSelect" placeholder="Ex: Société Alpha" style={{ padding: '0 12px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Commercial</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" defaultValue="">
                      <option value="" disabled>Sélectionner un commercial</option>
                      <option>Youssef El Mansouri</option>
                      <option>Ahmed Benali</option>
                      <option>Karim El Fassi</option>
                    </SearchableSelect>
                  </div>
                </div>
                <div className="filterField">
                  <label>Statut</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" defaultValue="">
                      <option value="" disabled>Sélectionner un statut</option>
                      <option>Inactif</option>
                      <option>En cours</option>
                      <option>Validé</option>
                      <option>Envoyé au client</option>
                      <option>Signé client</option>
                      <option>Signé direction</option>
                    </SearchableSelect>
                  </div>
                </div>
              </div>
            </div>
            <div className="filterModalFooter">
              <button className={styles.actionBtn} onClick={() => setFilterModalOpen(false)} style={{ background: 'transparent', color: '#333', border: '1px solid #ccc' }}>Réinitialiser</button>
              <button className={styles.actionBtn} onClick={() => setFilterModalOpen(false)}>Appliquer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
