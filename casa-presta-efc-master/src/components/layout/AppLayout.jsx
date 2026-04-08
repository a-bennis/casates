'use client';

import styles from './AppLayout.module.css';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { usePathname } from 'next/navigation';

export default function AppLayout({ children }) {
  const pathname = usePathname();

  if (pathname === '/') {
    return children;
  }

  return (
    <div className={styles.app}>
      <Sidebar />
      <main className={styles.main}>
        <Topbar />
        <section className={styles.content}>
          {children}
        </section>
      </main>
    </div>
  );
}
