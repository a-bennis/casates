'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Download, Search, EllipsisVertical, Filter, X, FileDown, FileText } from 'lucide-react';
import styles from './clients.module.css';
import SearchableSelect from '@/components/SearchableSelect';

const clients = [
  {
    id: 'CL-001',
    company: 'Boulangerie Atlas',
    sector: 'Grossiste alimentaire',
    commercial: 'Y. El Mansouri',
    conversionDate: '05/01/2026',
    impaidInvoices: 1,
    activeContracts: 2,
    revenue: '20000 MAD',
    status: 'Actif',
    tone: 'success',
  },
  {
    id: 'CL-002',
    company: 'Logistique Express',
    sector: 'Transport international',
    commercial: 'Ahmed Benali',
    conversionDate: '15/09/2025',
    impaidInvoices: 12,
    activeContracts: 0,
    revenue: '0 MAD',
    status: 'Blacklisté',
    tone: 'danger',
  },
  {
    id: 'CL-003',
    company: 'Fresh Market SARL',
    sector: 'Importateur produits frais',
    commercial: 'Y. El Mansouri',
    conversionDate: '12/12/2025',
    activeContracts: 0,
    impaidInvoices: 0,
    revenue: '12000 MAD',
    status: 'Suspendu',
    tone: 'gold',
  },
  {
    id: 'CL-004',
    company: 'Ice Food Distribution',
    sector: 'Fruits & legumes import',
    commercial: 'Y. El Mansouri',
    conversionDate: '20/11/2025',
    activeContracts: 4,
    impaidInvoices: 0,
    revenue: '400000 MAD',
    status: 'Actif',
    tone: 'success',
  },
  {
    id: 'CL-005',
    company: 'Patisserie Delice',
    sector: 'Transport frigorifique',
    commercial: 'Y. El Mansouri',
    conversionDate: '03/01/2026',
    activeContracts: 2,
    impaidInvoices: 1,
    revenue: '20000 MAD',
    status: 'Actif',
    tone: 'success',
  },
  {
    id: 'CL-006',
    company: 'AgroNord',
    sector: 'Grossiste alimentaire',
    commercial: 'Y. El Mansouri',
    conversionDate: '18/10/2025',
    activeContracts: 0,
    impaidInvoices: 1,
    revenue: '12000 MAD',
    status: 'Suspendu',
    tone: 'gold',
  },

];

export default function ClientsPage() {
  const [actionMenuOpen, setActionMenuOpen] = useState(null);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const router = useRouter();

  const handleActionMenu = (id) => {
    setActionMenuOpen(actionMenuOpen === id ? null : id);
  };

  const handleClientOpen = (clientId) => {
    router.push(`/clients/${encodeURIComponent(clientId)}`);
  };

  return (
    <>
      <div className={styles.toolbar} />

      <section className={styles.panel}>
        <div className="tableToolbar">
          <div className="tableActions">
            <label className="tableSearch">
              <Search size={16} />
              <input type="search" placeholder="Rechercher par code ou raison sociale.." />
            </label>
            <div style={{ position: 'relative' }}>
              <button className="filterBtn" onClick={() => setExportMenuOpen(!exportMenuOpen)}>
                <Download size={16} />
                Exporter
              </button>
              {exportMenuOpen && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '4px',
                  background: 'white',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  zIndex: 10,
                  minWidth: '140px'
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

        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th>Code client</th>
                <th>Raison sociale</th>
                <th>Secteur d&apos;activite</th>
                <th>Commercial</th>
                <th>Date conversion</th>
                <th>Contrat actif</th>
                <th>Factures impay&eacute;es</th>
                <th>CA r&eacute;alis&eacute;</th>
                <th>Statut</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((row, idx) => {
                const isClickable = idx === 0;

                return (
                  <tr
                    key={row.id}
                    className={`${isClickable ? styles.clickableRow : ''} ${row.status === 'Blacklisté' ? styles.blacklistRow : ''}`}
                    role={isClickable ? 'link' : undefined}
                    tabIndex={isClickable ? 0 : undefined}
                    onClick={isClickable ? () => handleClientOpen(row.id) : undefined}
                    onKeyDown={isClickable ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleClientOpen(row.id);
                      }
                    } : undefined}
                    aria-label={isClickable ? `Ouvrir le client ${row.id}` : undefined}
                  >
                    <td>{row.id}</td>
                    <td>{row.company}</td>
                    <td>{row.sector}</td>
                    <td>{row.commercial}</td>
                    <td>{row.conversionDate}</td>
                    <td>{row.activeContracts}</td>
                    <td>{row.impaidInvoices}</td>
                    <td>{row.revenue}</td>
                    <td>
                      <span className={`${styles.pill} ${styles[row.tone]}`}>{row.status}</span>
                    </td>
                    <td className={styles.actionCell}>
                      <button
                        className={styles.actionTrigger}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleActionMenu(row.id);
                        }}
                      >
                        <EllipsisVertical size={16} />
                      </button>
                      {actionMenuOpen === row.id && (
                        <div className={styles.actionMenu} onClick={(e) => e.stopPropagation()}>
                          <button className={styles.actionMenuItem} type="button">Voir details</button>
                          <button className={styles.actionMenuItem} type="button">Modifier</button>
                          <button className={styles.actionMenuItem} type="button">Exporter fiche</button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className={styles.pagination}>
          <button className={`${styles.page} ${styles.active}`} type="button">1</button>
          <button className={styles.page} type="button">2</button>
          <button className={styles.page} type="button">3</button>
          <button className={styles.page} type="button">4</button>
          <button className={styles.page} type="button">5</button>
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
                  <label>Code client</label>
                  <div className={styles.inputShell}>
                    <input type="text" className="filterSelect" placeholder="Ex: CL-001" style={{ padding: '0 12px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Raison sociale</label>
                  <div className={styles.inputShell}>
                    <input type="text" className="filterSelect" placeholder="Ex: Boulangerie Atlas" style={{ padding: '0 12px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Secteur d'activité</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" defaultValue="">
                      <option value="" disabled>Sélectionner un secteur</option>
                      <option>Grossiste alimentaire</option>
                      <option>Importateur produits frais</option>
                      <option>Transport frigorifique</option>
                    </SearchableSelect>
                  </div>
                </div>
                <div className="filterField">
                  <label>Commercial</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" defaultValue="">
                      <option value="" disabled>Sélectionner un commercial</option>
                      <option>Y. El Mansouri</option>
                    </SearchableSelect>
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
                      <option>Actif</option>
                      <option>Suspendu</option>
                    </SearchableSelect>
                  </div>
                </div>
              </div>
            </div>
            <div className="filterModalFooter">
              <button className={styles.button} onClick={() => setFilterModalOpen(false)} style={{ border: '1px solid #ccc', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', background: 'transparent' }}>Réinitialiser</button>
              <button className={`${styles.button} ${styles.primary}`} onClick={() => setFilterModalOpen(false)} style={{ padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', background: 'var(--accent)', color: '#fff', border: 'none' }}>Appliquer</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
