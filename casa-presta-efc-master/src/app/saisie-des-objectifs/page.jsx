'use client';

import { useState } from 'react';
import { Upload, Check, Pencil } from 'lucide-react';
import styles from './saisie-des-objectifs.module.css';
import SearchableSelect from '@/components/SearchableSelect';

const CONGELATION_EMPTY = [
  { secteur: 'Secteur Congélation', produit: 'Beurre local', mPoids: '150', mTarif: '250', mPrix: '300', mCa: '45000' },
  { secteur: 'Secteur Congélation', produit: 'Concentré jus', mPoids: '110', mTarif: '200', mPrix: '260', mCa: '28600' },
  { secteur: 'Secteur Congélation', produit: 'Figues locales', mPoids: '75', mTarif: '210', mPrix: '270', mCa: '20250' },
  { secteur: 'Secteur Congélation', produit: 'Dattes locales', mPoids: '100', mTarif: '230', mPrix: '290', mCa: '29000' }
];

const NEGATIF_EMPTY = [
  { secteur: 'Entreposage Réceptions', produit: 'Dattes importées' },
  { secteur: '', produit: 'Poisson congelé' },
  { secteur: '', produit: 'Figues locales' }
];

const CONGELATION_LOADED = [
  { secteur: 'Secteur Congélation', produit: 'Beurre local', jPoids: '120', jTarif: '250', jPrix: '300', jCa: '36000', fPoids: '140', fTarif: '250', fPrix: '300', fCa: '42000', mPoids: '150', mTarif: '250', mPrix: '300', mCa: '45000' },
  { secteur: 'Secteur Congélation', produit: 'Concentré jus', jPoids: '80', jTarif: '200', jPrix: '260', jCa: '20800', fPoids: '100', fTarif: '200', fPrix: '260', fCa: '26000', mPoids: '110', mTarif: '200', mPrix: '260', mCa: '28600' },
  { secteur: 'Secteur Congélation', produit: 'Figues locales', jPoids: '60', jTarif: '210', jPrix: '270', jCa: '16200', fPoids: '70', fTarif: '210', fPrix: '270', fCa: '18900', mPoids: '75', mTarif: '210', mPrix: '270', mCa: '20250' },
  { secteur: 'Secteur Congélation', produit: 'Dattes locales', jPoids: '90', jTarif: '230', jPrix: '290', jCa: '26100', fPoids: '95', fTarif: '230', fPrix: '290', fCa: '27550', mPoids: '100', mTarif: '230', mPrix: '290', mCa: '29000' }
];

const NEGATIF_LOADED = [
  { secteur: 'Entreposage Réceptions', produit: 'Dattes importées', jPoids: '200', jTarif: '180', jPrix: '220', jCa: '44000' },
  { secteur: '', produit: 'Poisson congelé', jPoids: '150', jTarif: '210', jPrix: '260', jCa: '39000' },
  { secteur: '', produit: 'Figues locales', jPoids: '120', jTarif: '200', jPrix: '240', jCa: '28800' }
];

export default function ParametragePage() {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleImport = () => {
    setIsLoaded(true);
  };

  return (
    <div className={styles.page}>
      <section className={styles.panel}>

        <div className={styles.panelHeader}>
          <h1 className={styles.panelTitle}>Import des objectifs commerciaux</h1>
          <div className={styles.toolbar}>
            <div className={styles.inputGroup}>
              <span className={styles.label}>Année :</span>
              <SearchableSelect className={styles.select}>
                <option>2026</option>
                <option>2025</option>
              </SearchableSelect>
            </div>
            <button className={`${styles.btn} ${styles.btnPrimary}`} type="button" onClick={handleImport}>
              <Upload size={16} />
              Importer fichier Excel
            </button>
          </div>
        </div>

        <h2 className={styles.pageSubtitle}>
          Tableau des objectifs
        </h2>

        {/* Secteur Congélation */}
        <div className={styles.section}>
          <h3 className={styles.sectionHeading}>Secteur Congélation</h3>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th>SECTEUR</th>
                  <th>PRODUITS</th>
                  <th>JANVIER Poids</th>
                  <th>JANVIER Tarif</th>
                  <th>JANVIER Prix</th>
                  <th>JANVIER CA</th>
                  <th>FÉVRIER Poids</th>
                  <th>FÉVRIER Tarif</th>
                  <th>FÉVRIER Prix</th>
                  <th>FÉVRIER CA</th>
                  <th>MARS Poids</th>
                  <th>MARS Tarif</th>
                  <th>MARS Prix</th>
                  <th>MARS CA</th>
                </tr>
              </thead>
              <tbody>
                {(isLoaded ? CONGELATION_LOADED : CONGELATION_EMPTY).map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{row.secteur}</td>
                    <td>{row.produit}</td>
                    <td>{row.jPoids || ''}</td>
                    <td>{row.jTarif || ''}</td>
                    <td>{row.jPrix || ''}</td>
                    <td>{row.jCa || ''}</td>
                    <td>{row.fPoids || ''}</td>
                    <td>{row.fTarif || ''}</td>
                    <td>{row.fPrix || ''}</td>
                    <td>{row.fCa || ''}</td>
                    <td>{row.mPoids || ''}</td>
                    <td>{row.mTarif || ''}</td>
                    <td>{row.mPrix || ''}</td>
                    <td>{row.mCa || ''}</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={5} style={{ fontWeight: 'bold' }}>| TOTAL SECTEUR CONGÉLATION |</td>
                  <td style={{ fontWeight: 'bold' }}>{isLoaded ? '99100' : ''}</td>
                  <td colSpan={3}></td>
                  <td style={{ fontWeight: 'bold' }}>{isLoaded ? '114450' : ''}</td>
                  <td colSpan={3}></td>
                  <td style={{ fontWeight: 'bold' }}>{isLoaded ? '122850' : ''}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Secteur Négatif */}
        <div className={styles.section}>
          <h3 className={styles.sectionHeading}>Secteur Négatif</h3>
          <div className={styles.tableWrap}>
            <table>
              {isLoaded ? (
                <>
                  <thead>
                    <tr>
                      <th>Secteur</th>
                      <th>Produit</th>
                      <th>Janvier Poids</th>
                      <th>Janvier Tarif</th>
                      <th>Janvier Prix</th>
                      <th>Janvier CA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NEGATIF_LOADED.map((row, i) => (
                      <tr key={i}>
                        <td style={{ fontWeight: 600 }}>{row.secteur}</td>
                        <td>{row.produit}</td>
                        <td>{row.jPoids}</td>
                        <td>{row.jTarif}</td>
                        <td>{row.jPrix}</td>
                        <td>{row.jCa}</td>
                      </tr>
                    ))}
                  </tbody>
                </>
              ) : (
                <>
                  <thead>
                    <tr>
                      <th>Secteur</th>
                      <th>Produit</th>
                      <th>Janvier Poids</th>
                      <th>Janvier Tarif</th>
                      <th>Janvier Prix</th>
                      <th>Février Poids</th>
                      <th>Février Tarif</th>
                      <th>Février Prix</th>
                      <th>Janvier CA</th>
                      <th>Janvier CA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NEGATIF_EMPTY.map((row, i) => (
                      <tr key={i}>
                        <td style={{ fontWeight: 600 }}>{row.secteur}</td>
                        <td>{row.produit}</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}
            </table>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className={styles.footerActions}>
          <button className={styles.btn} type="button">
            <Pencil size={16} />
            Modifier valeurs
          </button>
          <button className={`${styles.btn} ${styles.btnPrimary}`} type="button">
            <Check size={16} />
            Valider les objectifs
          </button>
        </div>

      </section>
    </div>
  );
}
