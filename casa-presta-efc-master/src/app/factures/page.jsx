'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CalendarDays,
  FileSpreadsheet,
  TrendingUp,
  Clock3,
  TrendingDown,
  Search,
  Filter,
  X,
  Download,
  FileDown,
  FileText,
} from 'lucide-react';
import styles from './factures.module.css';
import SearchableSelect from '@/components/SearchableSelect';

const summaryCards = [
  { id: 'count', icon: FileSpreadsheet, value: '142', label: 'Factures du mois', tone: 'info' },
  { id: 'paid', icon: TrendingUp, value: '24,500 MAD', label: 'Encaisse', tone: 'success' },
  { id: 'pending', icon: Clock3, value: '12,300 MAD', label: 'En attente', tone: 'lavender' },
  { id: 'late', icon: TrendingDown, value: '3,200 MAD', label: 'En retard', tone: 'danger' },
];

const invoices = [
  {
    id: 'FAC-2024-001',
    client: 'Boulangerie Atlas',
    issueDate: '02/03/2026',
    dueDate: '02/04/2026',
    total: '7 200 MAD',
    paid: '3 000 MAD',
    balance: '4 200 MAD',
    status: 'Partiellement paye',
    tone: 'gold',
  },
  {
    id: 'FAC-2024-002',
    client: 'Fresh Market SARL',
    issueDate: '05/03/2026',
    dueDate: '05/04/2026',
    total: '25 000 MAD',
    paid: '0 MAD',
    balance: '25 000 MAD',
    status: 'En attente',
    tone: 'lavender',
  },
  {
    id: 'FAC-2024-003',
    client: 'Ice Food Distribution',
    issueDate: '06/03/2026',
    dueDate: '06/04/2026',
    total: '25 000 MAD',
    paid: '0 MAD',
    balance: '25 000 MAD',
    status: 'Payee',
    tone: 'success',
  },
  {
    id: 'FAC-2024-004',
    client: 'Patisserie Delice',
    issueDate: '08/03/2026',
    dueDate: '08/04/2026',
    total: '4 500 MAD',
    paid: '4 500 MAD',
    balance: '0 MAD',
    status: 'Payee',
    tone: 'success',
  },
  {
    id: 'FAC-2024-005',
    client: 'AgroNord',
    issueDate: '10/03/2026',
    dueDate: '10/04/2026',
    total: '32 000 MAD',
    paid: '20 000 MAD',
    balance: '12 000 MAD',
    status: 'Payee',
    tone: 'success',
  },
  {
    id: 'FAC-2024-006',
    client: 'Restaurant Le Gourmet',
    issueDate: '11/03/2026',
    dueDate: '11/04/2026',
    total: '41 300 MAD',
    paid: '0 MAD',
    balance: '41 300 MAD',
    status: 'Retard',
    tone: 'danger',
  },
  {
    id: 'FAC-2024-007',
    client: 'Export Fresh Fruits',
    issueDate: '12/03/2026',
    dueDate: '12/04/2026',
    total: '6 800 MAD',
    paid: '6 800 MAD',
    balance: '0 MAD',
    status: 'Payee',
    tone: 'success',
  },
];

export default function FacturesPage() {
  const router = useRouter();
  const [selectedStatus, setSelectedStatus] = useState('Statut');
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);

  const handleInvoiceOpen = (invoiceId) => {
    router.push(`/factures/${encodeURIComponent(invoiceId)}`);
  };

  return (
    <>
      <div className={styles.toolbar}>
        <button className={styles.dateButton} type="button">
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

      <section className={styles.panel}>
        <div className="tableToolbar">
          <div className="tableActions">
            <label className="tableSearch">
              <Search size={16} />
              <input type="search" placeholder="Rechercher par n facture ou client.." />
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
                <th>N° Facture</th>
                <th>Client</th>
                <th>Date emission</th>
                <th>Date echeance</th>
                <th>Total TTC</th>
                <th>Montant paye</th>
                <th>Solde restant</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice, idx) => {
                const isClickable = idx === 0;

                return (
                  <tr
                    key={invoice.id}
                    className={isClickable ? styles.clickableRow : undefined}
                    role={isClickable ? 'link' : undefined}
                    tabIndex={isClickable ? 0 : undefined}
                    onClick={isClickable ? () => handleInvoiceOpen(invoice.id) : undefined}
                    onKeyDown={isClickable ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleInvoiceOpen(invoice.id);
                      }
                    } : undefined}
                    aria-label={isClickable ? `Ouvrir la facture ${invoice.id}` : undefined}
                  >
                    <td>{invoice.id}</td>
                    <td>{invoice.client}</td>
                    <td>{invoice.issueDate}</td>
                    <td>{invoice.dueDate}</td>
                    <td>{invoice.total}</td>
                    <td>{invoice.paid}</td>
                    <td>{invoice.balance}</td>
                    <td><span className={`${styles.pill} ${styles[invoice.tone]}`}>{invoice.status}</span></td>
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
                  <label>N° Facture</label>
                  <div className={styles.inputShell}>
                    <input type="text" className="filterSelect" placeholder="Ex: FAC-2024-001" style={{ padding: '0 12px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Client</label>
                  <div className={styles.inputShell}>
                    <input type="text" className="filterSelect" placeholder="Ex: Boulangerie Atlas" style={{ padding: '0 12px' }} />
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
                  <label>Date échéance</label>
                  <div className={styles.inputShell}>
                    <input type="date" className="filterSelect" style={{ padding: '0 12px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Statut</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" defaultValue="">
                      <option value="" disabled>Sélectionner un statut</option>
                      <option>En attente</option>
                      <option>Partiellement payé</option>
                      <option>Payée</option>
                      <option>En retard</option>
                    </SearchableSelect>
                  </div>
                </div>
                <div className="filterField">
                  <label>Montant min.</label>
                  <div className={styles.inputShell}>
                    <input type="number" className="filterSelect" placeholder="0 MAD" style={{ padding: '0 12px' }} />
                  </div>
                </div>
              </div>
            </div>
            <div className="filterModalFooter">
              <button className={styles.button} onClick={() => setFilterModalOpen(false)} style={{border: '1px solid #ccc', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', background: 'transparent'}}>Réinitialiser</button>
              <button className={`${styles.button} ${styles.primary}`} onClick={() => setFilterModalOpen(false)} style={{padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', background: 'var(--accent)', color: '#fff', border: 'none'}}>Appliquer</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
