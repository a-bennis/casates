import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import baseStyles from '../prospection.module.css';
import styles from './prospect-details.module.css';

const PROSPECTS = [
  {
    id: 'P-002',
    name: 'Atlas Import',
    type: 'Morale',
    activity: 'Grossiste alimentaire',
    commercial: 'Y. El Mansouri',
    nbDevis: 2,
    status: 'Devis envoyé',
    statusColor: 'gold',
    potentielMad: '12 000',
  },
];

export default async function ProspectDetailsPage({ params }) {
  const resolvedParams = await params;
  const rawId = resolvedParams?.id;
  const prospectId = Array.isArray(rawId)
    ? decodeURIComponent(rawId[0] ?? '')
    : decodeURIComponent(rawId ?? '');

  const prospect = PROSPECTS.find((p) => p.id === prospectId);

  if (!prospect) {
    return (
      <section className={baseStyles.panel}>
        <Link href="/prospection" className={baseStyles.button}>
          <ChevronLeft size={16} />
          Retour à la liste
        </Link>
        <h1 className={styles.title}>Prospect introuvable</h1>
        <p className={styles.subtitle}>Aucun prospect ne correspond à la référence « {prospectId} ».</p>
      </section>
    );
  }

  return (
    <>
      <div className={styles.header}>
        <Link href="/prospection" className={baseStyles.button}>
          <ChevronLeft size={16} />
          Retour
        </Link>
      </div>

      <section className={baseStyles.panel}>
        <div className={styles.titleRow}>
          <div>
            <h1 className={styles.title}>{prospect.name}</h1>
            <p className={styles.subtitle}>Référence {prospect.id}</p>
          </div>
          <span className={`${baseStyles.pill} ${baseStyles[prospect.statusColor]}`}>{prospect.status}</span>
        </div>

        <div className={styles.grid}>
          <div className={styles.item}>
            <span className={styles.label}>Type</span>
            <span className={styles.value}>{prospect.type}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>Activité</span>
            <span className={styles.value}>{prospect.activity}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>Commercial</span>
            <span className={styles.value}>{prospect.commercial}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>Nb devis</span>
            <span className={styles.value}>{prospect.nbDevis}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.label}>Potentiel (MAD)</span>
            <span className={styles.value}>{prospect.potentielMad}</span>
          </div>
        </div>
      </section>
    </>
  );
}
