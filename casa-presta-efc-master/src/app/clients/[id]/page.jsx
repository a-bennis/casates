'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Banknote, FilePlus2, FileText, Wallet, TriangleAlert, CalendarDays, ShieldBan, Ban, X } from 'lucide-react';
import styles from './client-details.module.css';
import SearchableSelect from '@/components/SearchableSelect';

const clientDetails = {
  'CL-001': {
    breadcrumb: 'Boulangerie Atlas',
    status: 'Actif',
    company: 'Atlas Import SARL',
    code: 'CL-2026-015',
    type: 'Personne morale',
    sector: 'Importation produits alimentaires frais',
    ice: '002345678900012',
    paymentTerms: '30 jours fin de mois - Virement bancaire',
    metrics: [
      {
        id: 'revenue',
        icon: Banknote,
        value: '84 320 MAD',
        label: 'CA total',
        tone: 'success',
      },
      {
        id: 'balance',
        icon: Wallet,
        value: '7400 MAD',
        label: 'Solde',
        tone: 'info',
      },
      {
        id: 'alerts',
        icon: TriangleAlert,
        value: '3',
        label: 'Alertes',
        tone: 'gold',
        action: 'Voir Alertes',
      },
    ],
    contracts: [
      {
        id: 'CT-2026-004',
        startDate: '01/03/2026',
        endDate: '28/02/2027',
        serviceType: 'Stockage positif',
        tonnage: '15 tonnes',
        annualAmount: '120 000 MAD',
        status: 'Actif',
        tone: 'success',
      },
      {
        id: 'CT-2025-012',
        startDate: '01/01/2025',
        endDate: '31/12/2025',
        serviceType: 'Manutention',
        tonnage: '12 tonnes',
        annualAmount: '85 000 MAD',
        status: 'Expire',
        tone: 'danger',
      },
    ],
    services: [
      {
        service: 'Stockage >=1T',
        volume: '15 tonnes',
        temperature: '+4°C',
        period: 'Mars 2026',
        status: 'En cours',
        tone: 'success',
      },
      {
        service: 'Manutention',
        volume: '40 palettes',
        temperature: '-',
        period: 'Mars 2026',
        status: 'Planifiee',
        tone: 'info',
      },
    ],
    billingMetrics: [
      { id: 'invoiced', value: '32 400 MAD', label: 'Total facture 2026', tone: 'success' },
      { id: 'collected', value: '25 000 MAD', label: 'Total encaisse', tone: 'success' },
      { id: 'remaining', value: '7 400 MAD', label: 'Solde restant', tone: 'success' },
    ],
    invoices: [
      {
        id: 'F-2026-021',
        date: '05/03/2026',
        amount: '12 000 MAD',
        dueDate: '05/04/2026',
        status: 'Payee',
        tone: 'success',
      },
      {
        id: 'F-2026-018',
        date: '01/03/2026',
        amount: '7 400 MAD',
        dueDate: '30/03/2026',
        status: 'En retard',
        tone: 'danger',
      },
    ],
    documents: [
      {
        id: '1',
        type: 'Contrat',
        reference: 'CT-2026-004',
        fileName: 'contrat_2026.pdf',
        createdAt: '02/03/2026',
        expiresAt: '28/02/2027',
        createdBy: 'Admin',
        status: 'Valide',
        tone: 'success',
      },
      {
        id: '2',
        type: 'CIN',
        reference: '-',
        fileName: 'cin_said.pdf',
        createdAt: '01/03/2026',
        expiresAt: '-',
        createdBy: 'Commercial',
        status: 'Conforme',
        tone: 'lavender',
      },
      {
        id: '3',
        type: 'Assurance',
        reference: 'ASS-2026-01',
        fileName: 'assurance_client.pdf',
        createdAt: '01/03/2026',
        expiresAt: '30/06/2026',
        createdBy: 'Admin',
        status: 'Expire bientot',
        tone: 'danger',
      },
      {
        id: '4',
        type: 'Avenant contrat',
        reference: 'AV-2026-002',
        fileName: 'avenant_mars.pdf',
        createdAt: '10/03/2026',
        expiresAt: '28/02/2027',
        createdBy: 'Manager',
        status: 'En attente signature',
        tone: 'gold',
      },
    ],
    notes: [
      {
        id: 'note-1',
        date: '22/01/2025 - 14:32',
        author: 'Samir Alali',
        body: 'Le client prevoit stocker un nouvel arrivage importe de quantite de 5T, a partir de Mars2026',
      },
      {
        id: 'note-2',
        date: '22/01/2025 - 14:32',
        author: 'Mohcen soumairi',
        body: 'Relance effectuee pour la facture FA-2024-089 en retard. Le client indique un probleme interne de validation, paiement prevu sous 10 jours.',
      },
      {
        id: 'note-3',
        date: '22/01/2025 - 14:32',
        author: 'Salah Saadi',
        body: 'Visite sur site effectuee. Etat des stocks conforme. RAS.',
      },
    ],
  },
};

const tabs = [
  { id: 'general', label: 'Informations generales - Client' },
  { id: 'contracts', label: 'Contrats' },
  { id: 'services', label: 'Prestations en cours' },
  { id: 'billing', label: 'Facturation' },
  { id: 'documents', label: 'Dossier client (GED)' },
  { id: 'notes', label: 'Notes internes' },
  { id: 'devis', label: 'Devis' },
  { id: 'attestations', label: 'Attestations' },
];

export default function ClientDetailsPage() {
  const params = useParams();
  const rawId = params?.id;
  const clientId = Array.isArray(rawId) ? rawId[0] ?? '' : rawId ?? '';
  const [activeTab, setActiveTab] = useState('general');

  const client = useMemo(() => {
    return clientDetails[clientId] ?? {
      breadcrumb: `Client ${clientId}`,
      status: 'Actif',
      company: '-',
      code: clientId,
      type: '-',
      sector: '-',
      ice: '-',
      paymentTerms: '-',
      metrics: [
        { id: 'revenue', icon: Banknote, value: '-', label: 'CA total', tone: 'success' },
        { id: 'balance', icon: Wallet, value: '-', label: 'Solde', tone: 'info' },
        { id: 'alerts', icon: TriangleAlert, value: '-', label: 'Alertes', tone: 'gold', action: 'Voir Alertes' },
      ],
      contracts: [],
      services: [],
      billingMetrics: [],
      invoices: [],
      documents: [],
      notes: [],
    };
  }, [clientId]);

  const activeTabLabel = tabs.find((tab) => tab.id === activeTab)?.label;
  const [showBlacklistConfirm, setShowBlacklistConfirm] = useState(false);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.breadcrumbRow}>
          <div className={styles.breadcrumb}>
            <Link href="/clients">Client</Link>
            <span>/</span>
            <strong>{client.breadcrumb} ({clientId})</strong>
          </div>
          <span className={styles.statusChip}>{client.status}</span>
        </div>
      </div>

      {/* 2. KPIs row */}
      <div className={styles.cards}>
        {client.metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <article key={metric.id} className={styles.card}>
              <div className={`${styles.cardIcon} ${styles[metric.tone]}`}>
                <Icon size={16} />
              </div>
              <div className={styles.cardValue}>{metric.value}</div>
              <div className={styles.cardFooter}>
                <span className={styles.cardLabel}>{metric.label}</span>
                {metric.action ? (
                  <button className={styles.inlineAction} type="button">
                    {metric.action}
                  </button>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      {/* 3. Action Buttons */}
      <div className={styles.toolbar} style={{ marginTop: '4px' }}>
        <button className={styles.blacklistButton} type="button" onClick={() => setShowBlacklistConfirm(true)}>
          <ShieldBan size={16} />
          Blacklister le client
        </button>
      </div>

      {showBlacklistConfirm && (
        <div className="filterModalOverlay" onClick={() => setShowBlacklistConfirm(false)}>
          <div className="filterModalContent" onClick={e => e.stopPropagation()} style={{ maxWidth: '440px' }}>
            <div className="filterModalHeader">
              <h3 style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Ban size={20} />
                Blacklister le client
              </h3>
              <button className="filterModalClose" onClick={() => setShowBlacklistConfirm(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="filterModalBody">
              <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.5', color: 'var(--text)' }}>
                Êtes-vous sûr de vouloir blacklister <strong>{client.breadcrumb}</strong> ?
              </p>
              <div style={{ background: 'var(--danger-bg)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(231,0,11,0.1)', marginTop: '8px' }}>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--danger)', fontWeight: 600 }}>
                  Cette action restreindra l&apos;accès du client aux nouvelles demandes de devis et réservations.
                </p>
              </div>
            </div>
            <div className="filterModalFooter">
              <button
                className={styles.editButton}
                style={{ height: '35px', padding: '0 16px' }}
                onClick={() => setShowBlacklistConfirm(false)}
              >
                Annuler
              </button>
              <button
                className={styles.blacklistButton}
                style={{ height: '35px', padding: '0 16px', background: 'var(--danger)', color: '#fff' }}
                onClick={() => setShowBlacklistConfirm(false)}
              >
                Confirmer le blacklistage
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={styles.tabBar} role="tablist" aria-label="Sections client">
        {tabs.map((tab) => (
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
        {activeTab === 'general' ? (
          <>
            <div className={styles.panelHeader}>
              <h2 className={styles.panelTitle}>Informations generales-client</h2>
              <button className={styles.editButton} type="button">
                Modifier
              </button>
            </div>

            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Code client</span>
                <span className={styles.infoValue}>{client.code}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Type</span>
                <span className={styles.infoValue}>{client.type}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Raison sociale</span>
                <span className={styles.infoValue}>{client.company}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Secteur d&apos;activite</span>
                <span className={styles.infoValue}>{client.sector}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>ICE</span>
                <span className={styles.infoValue}>{client.ice}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Conditions de paiement</span>
                <span className={styles.infoValue}>{client.paymentTerms}</span>
              </div>
            </div>
          </>
        ) : activeTab === 'contracts' ? (
          <>
            <div className={styles.sectionTitle}>Contrats du client</div>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>N° Contrat</th>
                    <th>Date debut</th>
                    <th>Date fin</th>
                    <th>Type prestation</th>
                    <th>Tonnage</th>
                    <th>Montant annuel</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {client.contracts.map((contract) => (
                    <tr key={contract.id}>
                      <td>{contract.id}</td>
                      <td>{contract.startDate}</td>
                      <td>{contract.endDate}</td>
                      <td>{contract.serviceType}</td>
                      <td>{contract.tonnage}</td>
                      <td>{contract.annualAmount}</td>
                      <td><span className={`${styles.pill} ${styles[contract.tone]}`}>{contract.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : activeTab === 'services' ? (
          <>
            <div className={styles.sectionTitle}>Prestations en cours</div>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>Prestation</th>
                    <th>Volume</th>
                    <th>Temperature</th>
                    <th>Periode</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {client.services.map((service) => (
                    <tr key={service.service}>
                      <td>{service.service}</td>
                      <td>{service.volume}</td>
                      <td>{service.temperature}</td>
                      <td>{service.period}</td>
                      <td><span className={`${styles.pill} ${styles[service.tone]}`}>{service.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : activeTab === 'billing' ? (
          <>
            <div className={styles.innerCards}>
              {client.billingMetrics.map((metric) => (
                <article key={metric.id} className={styles.card}>
                  <div className={`${styles.cardIcon} ${styles[metric.tone]}`}>
                    <Banknote size={16} />
                  </div>
                  <div className={styles.cardValue}>{metric.value}</div>
                  <div className={styles.cardFooter}>
                    <span className={styles.cardLabel}>{metric.label}</span>
                  </div>
                </article>
              ))}
            </div>
            <div className={styles.sectionTitle}>Liste des factures</div>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>N° Facture</th>
                    <th>Date</th>
                    <th>Montant</th>
                    <th>Echeance</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {client.invoices.map((invoice) => (
                    <tr key={invoice.id}>
                      <td>{invoice.id}</td>
                      <td>{invoice.date}</td>
                      <td>{invoice.amount}</td>
                      <td>{invoice.dueDate}</td>
                      <td><span className={`${styles.pill} ${styles[invoice.tone]}`}>{invoice.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : activeTab === 'documents' ? (
          <>
            <div className={styles.panelHeader}>
              <h2 className={styles.panelTitle}>Dossier client (GED)</h2>
              <div className={styles.panelActions}>
                <SearchableSelect className={styles.select} aria-label="Filtrer par type">
                  <option>Filtrer par type</option>
                  <option>Contrat</option>
                  <option>CIN</option>
                  <option>Assurance</option>
                  <option>Avenant contrat</option>
                </SearchableSelect>
                <button className={styles.addButton} type="button">
                  <FilePlus2 size={16} />
                  Ajouter document
                </button>
              </div>
            </div>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>N°</th>
                    <th>Type document</th>
                    <th>Reference</th>
                    <th>Nom fichier</th>
                    <th>Date ajout</th>
                    <th>Date expiration</th>
                    <th>Ajoute par</th>
                    <th>Document</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {client.documents.map((document) => (
                    <tr key={document.id}>
                      <td>{document.id}</td>
                      <td>{document.type}</td>
                      <td>{document.reference}</td>
                      <td>{document.fileName}</td>
                      <td>{document.createdAt}</td>
                      <td>{document.expiresAt}</td>
                      <td>{document.createdBy}</td>
                      <td>
                        <span className={styles.fileIcon}>
                          <FileText size={15} />
                        </span>
                      </td>
                      <td><span className={`${styles.pill} ${styles[document.tone]}`}>{document.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : activeTab === 'notes' ? (
          <>
            <div className={styles.panelHeader}>
              <h2 className={styles.panelTitle}>Mes Notes</h2>
              <button className={styles.addButton} type="button">
                <FilePlus2 size={16} />
                Ajouter une note
              </button>
            </div>
            <div className={styles.notesList}>
              {client.notes.map((note) => (
                <article key={note.id} className={styles.noteCard}>
                  <div className={styles.noteMeta}>
                    <span>{note.date}</span>
                    <span>{note.author}</span>
                  </div>
                  <p className={styles.noteBody}>{note.body}</p>
                </article>
              ))}
            </div>
          </>
        ) : activeTab === 'devis' ? (
          <>
            <div className={styles.sectionTitle}>Devis du client</div>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>N° Devis</th>
                    <th>Date</th>
                    <th>Prestation</th>
                    <th>Produit</th>
                    <th>Tonnage</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>DV-2026-005</td>
                    <td>10/03/2026</td>
                    <td>Transport</td>
                    <td>Viandes</td>
                    <td>30 T</td>
                    <td><span className={`${styles.pill} ${styles.success}`}>Accepté</span></td>
                  </tr>
                  <tr>
                    <td>DV-2026-001</td>
                    <td>02/03/2026</td>
                    <td>Stockage positif</td>
                    <td>Beurre local</td>
                    <td>15 T</td>
                    <td><span className={`${styles.pill} ${styles.gold}`}>Nouveau</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        ) : activeTab === 'attestations' ? (
          <>
            <div className={styles.sectionTitle}>Attestations du client</div>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Référence</th>
                    <th>Date demande</th>
                    <th>Date validité</th>
                    <th>Pièce jointe</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Réservation d&apos;espace</td>
                    <td>ATT-2026-001</td>
                    <td>15/03/2026</td>
                    <td>15/03/2027</td>
                    <td><span className={styles.fileIcon}><FileText size={15} /></span></td>
                    <td><span className={`${styles.pill} ${styles.success}`}>Valide</span></td>
                  </tr>
                  <tr>
                    <td>Entreposage</td>
                    <td>ATT-2026-002</td>
                    <td>20/03/2026</td>
                    <td>-</td>
                    <td>-</td>
                    <td><span className={`${styles.pill} ${styles.gold}`}>En attente</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className={styles.emptyTab}>
            <h2 className={styles.panelTitle}>{activeTabLabel}</h2>
            <p className={styles.emptyCopy}>Contenu a ajouter pour cet onglet.</p>
          </div>
        )}
      </section>
    </div>
  );
}
