'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

const LOGIN_HERO =
  '/assets/img/login-background.webp';

export default function LoginPage() {
  const router = useRouter();
  const [rememberMe, setRememberMe] = useState(false);
  const [credentials, setCredentials] = useState({
    login: '',
    password: '',
  });

  const handleChange = (field, value) => {
    setCredentials((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    router.push('/dashboard');
  };

  return (
    <main className={styles.page}>
      <section className={styles.formPanel}>
        <div className={styles.brand}>
          <Image src="/assets/img/logo.png" alt="Logo casa prestations" width={132} height={82} priority />
        </div>

        <form className={styles.formCard} onSubmit={handleSubmit}>
          <header className={styles.header}>
            <h1>Bienvenue à nouveau</h1>
            <p>Bienvenue à nouveau dans votre espace personnel</p>
          </header>

          <label className={styles.field}>
            <span>Login</span>
            <input
              type="text"
              placeholder="Login"
              value={credentials.login}
              onChange={(event) => handleChange('login', event.target.value)}
            />
          </label>

          <label className={styles.field}>
            <span>Mot de passe</span>
            <input
              type="password"
              placeholder="Mot de passe"
              value={credentials.password}
              onChange={(event) => handleChange('password', event.target.value)}
            />
          </label>

          <div className={styles.formMeta}>
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />
              <span>Se souvenir de moi</span>
            </label>

            <button type="button" className={styles.linkButton}>
              Mot de passe oublié ?
            </button>
          </div>

          <button type="submit" className={styles.submitButton}>
            Se connecter
          </button>
        </form>
      </section>

      <aside className={styles.visualPanel} aria-hidden="true">
        <div
          className={styles.heroImage}
          style={{ backgroundImage: `url(${LOGIN_HERO})` }}
        />
      </aside>
    </main>
  );
}
