import Link from 'next/link';
import { Download, Send } from 'lucide-react';
import styles from './facture-details.module.css';

const invoiceDetails = {
  'FAC-2024-001': {
    id: 'FAC-2024-001',
    client: 'Boulangerie Atlas',
    rc: '002345678900012',
    address: 'ZI Ain Sebaa, Casablanca',
    issueDate: '02/02/2026',
    dueDate: '02/03/2026',
    quoteReference: 'DEV-2026-0089',
    status: 'Partiellement paye',
    lines: [
      { code: 'M.1', label: 'Entree en stock', unit: 'Palette', quantity: '20', unitPrice: '35,00 DH', total: '700,00 DH' },
      { code: 'EP.1', label: 'Stockage positif 28 jours >=1T', unit: 'Tonne', quantity: '15', unitPrice: '200,00 DH', total: '3 000,00 DH' },
      { code: 'A.2', label: 'Assurance entreposage (0,20%)', unit: '-', quantity: '1', unitPrice: '450,00 DH', total: '450,00 DH', accent: true },
    ],
    payments: [
      { date: '10/02/2026', mode: 'Virement', reference: 'VIR-45879', amount: '2 000,00 DH' },
      { date: '15/02/2026', mode: 'Cheque', reference: 'CHQ-11234', amount: '1 000,00 DH' },
    ],
    summary: {
      subtotal: '4 850,00 DH',
      discount: '-242,50 DH',
      netTotal: '4 607,50 DH',
      tax: '921,50 DH',
      totalTtc: '5 529,00 DH',
      paid: '3 000,00 DH',
      balance: '2 529,00 DH',
    },
  },
};

export default async function FactureDetailsPage({ params }) {
  const resolvedParams = await params;
  const rawId = resolvedParams?.id;
  const invoiceId = Array.isArray(rawId) ? rawId[0] ?? '' : rawId ?? '';
  const invoice = invoiceDetails[invoiceId] ?? invoiceDetails['FAC-2024-001'];

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link href="/factures">Factures</Link>
        <span>/</span>
        <strong>Detail Facture</strong>
      </div>

      <div className={styles.layout}>
        <div className={styles.mainColumn}>
          <section className={styles.panel}>
            <div className={styles.panelHeader}>
              <h2 className={styles.panelTitle}>Informations Generales</h2>
              <span className={`${styles.pill} ${styles.gold}`}>{invoice.status}</span>
            </div>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Client</span>
                <span className={styles.infoValue}>{invoice.client}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>RC</span>
                <span className={styles.infoValue}>{invoice.rc}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Adresse</span>
                <span className={styles.infoValue}>{invoice.address}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Facture N°</span>
                <span className={styles.infoValue}>{invoice.id}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Date d&apos;echeance</span>
                <span className={styles.infoValue}>{invoice.dueDate}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Date d&apos;emission</span>
                <span className={styles.infoValue}>{invoice.issueDate}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Reference devis</span>
                <span className={styles.infoValue}>{invoice.quoteReference}</span>
              </div>
            </div>
          </section>

          <section className={styles.panel}>
            <h2 className={styles.panelTitle}>Detail des prestations</h2>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Designation</th>
                    <th>Unite</th>
                    <th>Qte</th>
                    <th>Prix Unitaire HT</th>
                    <th>Total HT</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.lines.map((line) => (
                    <tr key={line.code} className={line.accent ? styles.accentRow : undefined}>
                      <td>{line.code}</td>
                      <td>{line.label}</td>
                      <td>{line.unit}</td>
                      <td>{line.quantity}</td>
                      <td>{line.unitPrice}</td>
                      <td>{line.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className={styles.panel}>
            <h2 className={styles.panelTitle}>Paiements enregistres</h2>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Mode</th>
                    <th>Reference</th>
                    <th>Montant</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.payments.map((payment) => (
                    <tr key={payment.reference}>
                      <td>{payment.date}</td>
                      <td>{payment.mode}</td>
                      <td>{payment.reference}</td>
                      <td>{payment.amount}</td>
                    </tr>
                  ))}
                  <tr className={styles.totalRow}>
                    <td colSpan={3}>Total paye</td>
                    <td>{invoice.summary.paid}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <aside className={styles.sideColumn}>
          <section className={styles.panel}>
            <h2 className={styles.panelTitle}>Recapitulatif financier</h2>
            <div className={styles.summaryList}>
              <div className={styles.summaryRow}><span>Sous-total HT</span><strong>{invoice.summary.subtotal}</strong></div>
              <div className={styles.summaryRow}><span>Remise (5%)</span><strong>{invoice.summary.discount}</strong></div>
              <div className={styles.summaryRow}><span>Total HT net</span><strong>{invoice.summary.netTotal}</strong></div>
              <div className={styles.summaryRow}><span>TVA (20%)</span><strong>{invoice.summary.tax}</strong></div>
            </div>
            <div className={styles.divider} />
            <div className={styles.highlightRow}><span>TOTAL TTC</span><strong>{invoice.summary.totalTtc}</strong></div>
            <div className={styles.divider} />
            <div className={styles.summaryRow}><span>Montant paye</span><strong>{invoice.summary.paid}</strong></div>
            <div className={styles.balanceRow}><span>Solde restant</span><strong>{invoice.summary.balance}</strong></div>
          </section>

          <div className={styles.sideActions}>
            <button className={styles.secondaryButton} type="button">
              <Send size={16} />
              Envoyer rappel
            </button>
            <button className={styles.secondaryButton} type="button">
              <Download size={16} />
              Telecharger PDF
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
