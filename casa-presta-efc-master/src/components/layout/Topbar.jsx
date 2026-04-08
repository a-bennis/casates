'use client';
import { PanelLeftClose, Bell, Settings2, ChevronDown } from 'lucide-react';
import { usePathname } from 'next/navigation';
import styles from './Topbar.module.css';

export default function Topbar() {
  const pathname = usePathname();

  let title = 'Tableau de bord';

  if (pathname.startsWith('/demandes-de-devis')) {
    title = 'Demandes de devis';
  } else if (pathname === '/dashboard') {
    title = 'Tableau de bord';
  } else if (pathname.startsWith('/exploitation/carnet-reservation-entree')) {
    title = 'Carnet de réservation (Entrée)';
  } else if (pathname.startsWith('/exploitation/carnet-reservation-sortie')) {
    title = 'Carnet de réservation (Sortie)';
  } else if (pathname.startsWith('/exploitation/carnet-commandes')) {
    title = 'Carnet de commandes';
  } else if (pathname.startsWith('/exploitation/planning-operations')) {
    title = 'Planning des opérations';
  } else if (pathname.startsWith('/exploitation')) {
    title = 'Exploitation';
  } else if (pathname === '/factures') {
    title = 'Factures';
  } else if (pathname.startsWith('/factures/')) {
    title = 'Detail Facture';
  } else if (pathname === '/clients') {
    title = 'Clients';
  } else if (pathname.startsWith('/clients/')) {
    title = 'Detail client';
  } else if (pathname.includes('/prospection/nouvelle')) {
    title = 'Nouvelle prospection';
  } else if (pathname === '/prospection') {
    title = 'Prospection';
  } else if (pathname.startsWith('/prospection/')) {
    title = 'Detail prospect';
  }

  return (
    <header className={styles.topbar}>
      <div className={styles.topbarLeft}>
        <div className={styles.iconShell} aria-hidden="true">
          <PanelLeftClose size={16} strokeWidth={2} />
        </div>
        <div className={styles.pageTitle}>{title}</div>
      </div>
      <div className={styles.topbarRight}>
        <div className={styles.iconShell} aria-hidden="true">
          <Bell size={16} strokeWidth={2} />
        </div>
        <div className={styles.iconShell} aria-hidden="true">
          <Settings2 size={16} strokeWidth={2} />
        </div>
        <div className={styles.profile}>
          <div className={styles.avatar}>Y</div>
          <div>
            <strong>
              Youssef El MANSOURI
              <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
            </strong>
            <span>Agent commercial</span>
          </div>
        </div>
      </div>
    </header>
  );
}
