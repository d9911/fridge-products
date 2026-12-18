import { Navigate } from 'react-router';

import { useSession } from '@/entities/session';
import { AuthForm } from '@/features/auth';
import { LanguageSelect } from '@/features/switch-language';
import { ThemeToggle } from '@/features/toggle-theme';
import { useT } from '@/shared/i18n';
import { Logo } from '@/shared/ui';

import s from './AuthPage.module.scss';

/** Anonymous visitors land here: the fridge is closed to them (TZ R5). */
export function AuthPage() {
  const t = useT();
  const session = useSession();
  if (session.data) return <Navigate to='/' replace />;

  return (
    <div className={s.page}>
      <section className={s.hero}>
        <div className={s.brand}>
          <Logo size={40} />
          <strong>{t('app.name')}</strong>
        </div>
        <h1 className={s.title}>
          {t('auth.welcomeTitle')} <em>{t('auth.welcomeAccent')}</em>
        </h1>
        <p className={s.lead}>{t('auth.welcomeText')}</p>
        <div className={s.art} aria-hidden>
          <span className={s.shelf} />
          <span className={s.shelf} />
          <span className={s.shelf} />
        </div>
      </section>
      <section className={s.panel}>
        <div className={s.prefs}>
          <ThemeToggle />
          <LanguageSelect />
        </div>
        <div className={s.card}>
          <AuthForm />
        </div>
      </section>
    </div>
  );
}
