'use client';
import { useState } from 'react';
import { LayoutDashboard, SearchCheck, FileText, Users, ReceiptText, ClipboardList, ChevronDown, FileSignature, Settings, FileCheck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const pathname = usePathname();
  const [isExploitationOpen, setIsExploitationOpen] = useState(pathname.startsWith('/exploitation'));

  const isActive = (path) => pathname.startsWith(path);
  const isExploitationActive = pathname.startsWith('/exploitation');
  const isExploitationExpanded = isExploitationActive || isExploitationOpen;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <Image src="/assets/img/logo.png" alt="Logo casa prestations" width={150} height={30} />
      </div>
      <nav className={styles.nav} aria-label="Navigation">
        <Link href="/dashboard" className={`${styles.navItem} ${isActive('/dashboard') ? styles.active : ''}`}>
          <LayoutDashboard aria-hidden="true" size={16} strokeWidth={2} />
          <span>Tableau de bord</span>
        </Link>
        <Link href="/prospection" className={`${styles.navItem} ${isActive('/prospection') ? styles.active : ''}`}>
          <SearchCheck aria-hidden="true" size={16} strokeWidth={2} />
          <span>Prospection</span>
        </Link>
        <Link href="/demandes-de-devis" className={`${styles.navItem} ${isActive('/demandes-de-devis') ? styles.active : ''}`}>
          <FileText aria-hidden="true" size={16} strokeWidth={2} />
          <span>Devis</span>
        </Link>
        <Link href="/contrats" className={`${styles.navItem} ${isActive('/contrats') ? styles.active : ''}`}>
          <FileSignature aria-hidden="true" size={16} strokeWidth={2} />
          <span>Contrats</span>
        </Link>
        <Link href="/attestations" className={`${styles.navItem} ${isActive('/attestations') ? styles.active : ''}`}>
          <FileCheck aria-hidden="true" size={16} strokeWidth={2} />
          <span>Attestations</span>
        </Link>
        <Link href="/clients" className={`${styles.navItem} ${isActive('/clients') ? styles.active : ''}`}>
          <Users aria-hidden="true" size={16} strokeWidth={2} />
          <span>Clients</span>
        </Link>
        <Link href="/factures" className={`${styles.navItem} ${isActive('/factures') ? styles.active : ''}`}>
          <ReceiptText aria-hidden="true" size={16} strokeWidth={2} />
          <span>Factures</span>
        </Link>
        <Link href="/saisie-des-objectifs" className={`${styles.navItem} ${isActive('/saisie-des-objectifs') ? styles.active : ''}`}>
          <Settings aria-hidden="true" size={16} strokeWidth={2} />
          <span>Saisie des objectifs</span>
        </Link>
        <button
          className={`${styles.navItem} ${styles.split} ${isExploitationActive ? styles.active : ''}`}
          type="button"
          onClick={() => setIsExploitationOpen((current) => !current)}
          aria-expanded={isExploitationExpanded}
          aria-controls="exploitation-submenu"
        >
          <ClipboardList aria-hidden="true" size={16} strokeWidth={2} />
          <span className={styles.navCopy}>Exploitation</span>
          <ChevronDown
            aria-hidden="true"
            size={16}
            strokeWidth={2}
            className={isExploitationExpanded ? styles.chevronOpen : undefined}
          />
        </button>
        {isExploitationExpanded && (
          <div id="exploitation-submenu" className={styles.subnav}>
            <Link
              href="/exploitation/carnet-reservation-entree"
              className={`${styles.subnavItem} ${isActive('/exploitation/carnet-reservation-entree') ? styles.subnavActive : ''}`}
            >
              Carnet de réservation (Entrée)
            </Link>
            <Link
              href="/exploitation/carnet-reservation-sortie"
              className={`${styles.subnavItem} ${isActive('/exploitation/carnet-reservation-sortie') ? styles.subnavActive : ''}`}
            >
              Carnet de réservation (Sortie)
            </Link>
            <Link
              href="/exploitation/carnet-commandes"
              className={`${styles.subnavItem} ${isActive('/exploitation/carnet-commandes') ? styles.subnavActive : ''}`}
            >
              Carnet de commandes
            </Link>
            <Link
              href="/exploitation/planning-operations"
              className={`${styles.subnavItem} ${isActive('/exploitation/planning-operations') ? styles.subnavActive : ''}`}
            >
              Planning des opérations
            </Link>
          </div>
        )}
      </nav>
    </aside>
  );
}
