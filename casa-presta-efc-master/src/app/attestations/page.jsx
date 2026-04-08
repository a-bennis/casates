'use client';

import { useState } from 'react';
import { FileText, Clock, CheckCircle2, Plus, Search, Filter, Download, CalendarDays, ChevronDown, Paperclip, X } from 'lucide-react';
import styles from './attestations.module.css';
import SearchableSelect from '@/components/SearchableSelect';

const attestationsData = [
  { id: 1, client: 'Société Alpha', type: 'Réservation d\'espace', dateDemande: '15/03/2026', dateValidite: '15/03/2027', statut: 'Valide', statutType: 'valide', pieceJointe: 'DUM-2026-001.pdf', tonnageContrat: 500, tonnageReserve: 120, reste: 380 },
  { id: 2, client: 'Green Market SARL', type: 'Réservation d\'espace', dateDemande: '20/03/2026', dateValidite: '-', statut: 'En attente', statutType: 'attente', pieceJointe: null, tonnageContrat: 300, tonnageReserve: 0, reste: 300 },
  { id: 3, client: 'Atlas Import-Export', type: 'Entreposage / Quota', dateDemande: '10/02/2026', dateValidite: '10/02/2027', statut: 'Valide', statutType: 'valide', pieceJointe: null, tonnageContrat: 1000, tonnageReserve: 850, reste: 150 },
  { id: 4, client: 'Frais Express', type: 'Réservation d\'espace', dateDemande: '18/03/2026', dateValidite: '-', statut: 'En attente', statutType: 'attente', pieceJointe: 'DUM-2026-002.pdf', tonnageContrat: 450, tonnageReserve: 150, reste: 300 },
  { id: 5, client: 'Maroc Logistique', type: 'Entreposage / Quota', dateDemande: '05/01/2026', dateValidite: '05/01/2027', statut: 'Valide', statutType: 'valide', pieceJointe: 'CT-2026-001.pdf', tonnageContrat: 1200, tonnageReserve: 1200, reste: 0 },
  { id: 6, client: 'Société Alpha', type: 'Entreposage / Quota', dateDemande: '01/03/2026', dateValidite: '01/03/2027', statut: 'Valide', statutType: 'valide', pieceJointe: null, tonnageContrat: 800, tonnageReserve: 400, reste: 400 },
  { id: 7, client: 'Atlas Import-Export', type: 'Entreposage / Quota', dateDemande: '12/03/2026', dateValidite: '-', statut: 'En attente', statutType: 'attente', pieceJointe: 'CT-2025-089.pdf', tonnageContrat: 600, tonnageReserve: 200, reste: 400 },
];

export default function AttestationsPage() {
  const tabNames = ['Réservation d\'espace', 'Entreposage / Quota'];
  const [activeTab, setActiveTab] = useState(tabNames[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterModalOpen, setFilterModalOpen] = useState(false);

  const filteredData = attestationsData.filter(item =>
    item.type === activeTab &&
    (item.client.toLowerCase().includes(searchQuery.toLowerCase()) || item.statut.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getKpisForType = (type) => ({
    total: attestationsData.filter((a) => a.type === type).length,
    enAttente: attestationsData.filter((a) => a.type === type && a.statut === 'En attente').length,
    validees: attestationsData.filter((a) => a.type === type && a.statut === 'Valide').length,
  });

  const kpisTypes = [
    { title: 'Réserv. d\'espace', ...getKpisForType('Réservation d\'espace'), icon: FileText, subtitle: 'PJ: DUM' },
    { title: 'Entreposage / Quota', ...getKpisForType('Entreposage / Quota'), icon: FileText, subtitle: 'PJ: Contrat' },
  ];

  const [newAttestationModalOpen, setNewAttestationModalOpen] = useState(false);
  const [attestationType, setAttestationType] = useState('');
  const [selectedClient, setSelectedClient] = useState('');
  const [secondaryId, setSecondaryId] = useState('');

  return (
    <div className={styles.page}>
      <div className={styles.topHeader}>
        <div className={styles.toolbar}>
          <button className={styles.dateButton} type="button">
            <CalendarDays size={18} />
            {new Date().toLocaleDateString('fr-FR')}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className={styles.summaryGrid}>
        {kpisTypes.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div key={index} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  <Icon size={20} />
                </div>
                <span className={styles.cardTitle}>{kpi.title}</span>
              </div>
              <div className={styles.cardStatsRow}>
                <div className={styles.cardStat}>
                  <span className={styles.statValue}>{kpi.total}</span>
                  <span className={styles.statLabel}>Total</span>
                </div>
                <div className={styles.cardStat}>
                  <span className={`${styles.statValue} ${styles.warning}`}>{kpi.enAttente}</span>
                  <span className={styles.statLabel}>En attente</span>
                </div>
                <div className={styles.cardStat}>
                  <span className={`${styles.statValue} ${styles.success}`}>{kpi.validees}</span>
                  <span className={styles.statLabel}>Validées</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.actionsRow}>
        <button className={styles.primaryBtn} onClick={() => setNewAttestationModalOpen(true)}>
          <Plus size={18} />
          Nouvelle attestation
        </button>
      </div>

      <div className={styles.tabBar} role="tablist">
        {tabNames.map(tab => (
          <button
            key={tab}
            className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Panel */}
      <section className={styles.panel}>
        <div className={styles.panelHeader}>

          <div className={styles.tableToolbar}>
            <div className={styles.tableActions}>
              <div className={styles.searchWrapper}>
                <Search size={16} />
                <input
                  type="search"
                  placeholder="Rechercher un client..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className={styles.filterBtn} onClick={() => setFilterModalOpen(true)}>
                <Filter size={16} />
                Filtres
              </button>
              <button className={styles.filterBtn}>
                <Download size={16} />
                Exporter
              </button>
            </div>
          </div>
        </div>

        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th>Client</th>
                <th>Type</th>
                <th>Tonnage Contrat (T)</th>
                <th>Tonnage Réservé (T)</th>
                <th>Reste (T)</th>
                <th>Date Demande</th>
                <th>Pièce jointe</th>
                <th>Statut</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 600 }}>{item.client}</td>
                    <td>{item.type}</td>
                    <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{item.tonnageContrat} T</td>
                    <td style={{ fontWeight: 600, color: '#f2994a' }}>{item.tonnageReserve} T</td>
                    <td style={{ fontWeight: 800, color: item.reste > 0 ? 'var(--success)' : 'var(--danger)' }}>{item.reste} T</td>
                    <td>{item.dateDemande}</td>
                    <td>
                      {item.pieceJointe ? (
                        <span className={styles.attachmentChip}>
                          <Paperclip size={12} />
                          {item.pieceJointe}
                        </span>
                      ) : '-'}
                    </td>
                    <td>
                      <span className={`${styles.pill} ${item.statutType === 'valide' ? styles.statusValide : styles.statusWarning}`}>
                        {item.statut}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button className={styles.iconBtn} title="Télécharger">
                        <Download size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '40px', color: 'var(--muted)' }}>
                    Aucune attestation trouvée pour cette catégorie.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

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
                  <label>Client</label>
                  <div className={styles.inputShell}>
                    <input type="text" className="filterSelect" placeholder="Ex: Société Alpha" style={{ padding: '0 12px', width: '100%', height: '40px', border: '1px solid #ddd', borderRadius: '8px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Du</label>
                  <div className={styles.inputShell}>
                    <input type="date" className="filterSelect" style={{ padding: '0 12px', width: '100%', height: '40px', border: '1px solid #ddd', borderRadius: '8px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Au</label>
                  <div className={styles.inputShell}>
                    <input type="date" className="filterSelect" style={{ padding: '0 12px', width: '100%', height: '40px', border: '1px solid #ddd', borderRadius: '8px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Statut</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" defaultValue="" style={{ padding: '0 12px', width: '100%', height: '40px', border: '1px solid #ddd', borderRadius: '8px' }}>
                      <option value="" disabled>Sélectionner un statut</option>
                      <option>Valide</option>
                      <option>En attente</option>
                    </SearchableSelect>
                  </div>
                </div>
              </div>
            </div>
            <div className="filterModalFooter">
              <button className={styles.primaryBtn} onClick={() => setFilterModalOpen(false)} style={{ background: 'transparent', color: '#333', border: '1px solid #ccc' }}>Réinitialiser</button>
              <button className={styles.primaryBtn} onClick={() => setFilterModalOpen(false)}>Appliquer</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Ajouter attestation */}
      {newAttestationModalOpen && (
        <div className="filterModalOverlay" onClick={() => setNewAttestationModalOpen(false)}>
          <div className="filterModalContent" onClick={e => e.stopPropagation()} style={{ maxWidth: '480px' }}>
            <div className="filterModalHeader">
              <h3>Générer une attestation</h3>
              <button className="filterModalClose" onClick={() => setNewAttestationModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="filterModalBody">
              <div className="filterField">
                <label>Type d&apos;attestation</label>
                <div className={styles.inputShell}>
                  <SearchableSelect className="filterSelect" value={attestationType} onChange={e => { setAttestationType(e.target.value); setSecondaryId(''); }}>
                    <option value="" disabled>Choisir un type...</option>
                    <option value="Réservation d'espace">Réservation d&apos;espace</option>
                    <option value="Entreposage / Quota">Entreposage / Quota</option>
                  </SearchableSelect>
                  <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                </div>
              </div>

              <div className="filterField">
                <label>Client</label>
                <div className={styles.inputShell}>
                  <SearchableSelect className="filterSelect" value={selectedClient} onChange={e => setSelectedClient(e.target.value)}>
                    <option value="" disabled>Choisir un client...</option>
                    {['Société Alpha', 'Green Market SARL', 'Atlas Import-Export', 'Frais Express', 'Maroc Logistique'].map(c => <option key={c} value={c}>{c}</option>)}
                  </SearchableSelect>
                  <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                </div>
              </div>

              {attestationType === "Réservation d'espace" && (
                <>
                  <div className="filterField">
                    <label>N° réservation entrée</label>
                    <div className={styles.inputShell}>
                      <SearchableSelect className="filterSelect" value={secondaryId} onChange={e => setSecondaryId(e.target.value)}>
                        <option value="" disabled>Sélectionner...</option>
                        <option>RES-2026-001</option>
                        <option>RES-2026-002</option>
                        <option>RES-2026-003</option>
                      </SearchableSelect>
                      <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                    </div>
                  </div>
                  <div className="filterField">
                    <label>Document DUM à joindre</label>
                    <div className={styles.uploadZone}>
                      <Paperclip size={24} />
                      <div style={{ textAlign: 'center' }}>
                        <div>Cliquer pour joindre la DUM</div>
                        <div style={{ fontSize: '0.7rem', marginTop: '4px' }}>PDF, JPG, PNG — Max 5 Mo</div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {attestationType === "Entreposage / Quota" && (
                <>
                  <div className="filterField">
                    <label>Source de données</label>
                    <div className={styles.inputShell}>
                      <SearchableSelect className="filterSelect" defaultValue="contrat">
                        <option value="contrat">À partir du Contrat (Quota)</option>
                        <option value="entree">À partir d&apos;une sortie (Entreposage)</option>
                      </SearchableSelect>
                      <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                    </div>
                  </div>
                  <div className="filterField">
                    <label>N° Référence</label>
                    <div className={styles.inputShell}>
                      <SearchableSelect className="filterSelect" value={secondaryId} onChange={e => setSecondaryId(e.target.value)}>
                        <option value="" disabled>Sélectionner...</option>
                        <option>CTR-2026-001</option>
                        <option>CTR-2026-002</option>
                        <option>RS-2026-001</option>
                        <option>RS-2026-015</option>
                      </SearchableSelect>
                      <span className={styles.fieldIcon}><ChevronDown size={16} /></span>
                    </div>
                  </div>
                  <div className="filterField">
                    <label>Pièce à joindre</label>
                    <div className={styles.uploadZone}>
                      <Paperclip size={24} />
                      <div style={{ textAlign: 'center' }}>
                        <div>Joindre le document scanné</div>
                        <div style={{ fontSize: '0.7rem', marginTop: '4px' }}>PDF, PNG — Max 10 Mo</div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className="filterModalFooter">
              <button className={styles.secondaryBtn} onClick={() => setNewAttestationModalOpen(false)}>Annuler</button>
              <button className={styles.primaryBtn} onClick={() => setNewAttestationModalOpen(false)}>Générer l&apos;attestation</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
