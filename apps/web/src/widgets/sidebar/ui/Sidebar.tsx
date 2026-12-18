import { NavLink } from 'react-router';

import { useSession } from '@/entities/session';
import { LogoutButton } from '@/features/auth';
import { LanguageSelect } from '@/features/switch-language';
import { ThemeToggle } from '@/features/toggle-theme';
import { useT, type MessageKey } from '@/shared/i18n';
import { Icon, Logo, type IconName } from '@/shared/ui';

import s from './Sidebar.module.scss';

const LINKS = [
  { to: '/', label: 'nav.overview', icon: 'grid' },
  { to: '/products', label: 'nav.products', icon: 'list' },
] as const satisfies readonly { to: string; label: MessageKey; icon: IconName }[];

export function Sidebar() {
  const t = useT();
  const user = useSession().data;
  return (
    <aside className={s.sidebar}>
      <NavLink to='/' className={s.brand}>
        <Logo size={34} />
        <span>
          <strong>{t('app.name')}</strong>
          <small>{t('app.tagline')}</small>
        </span>
      </NavLink>

      <nav className={s.nav} aria-label={t('nav.section')}>
        <span className={s.section}>{t('nav.section')}</span>
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} end className={({ isActive }) => `${s.link} ${isActive ? s.active : ''}`}>
            <Icon name={l.icon} size={18} />
            {t(l.label)}
          </NavLink>
        ))}
      </nav>

      <div className={s.footer}>
        <div className={s.prefs}>
          <ThemeToggle />
          <LanguageSelect />
        </div>
        {user && (
          <div className={s.user}>
            <span className={s.avatar} aria-hidden>
              {user.name.slice(0, 1).toUpperCase()}
            </span>
            <span className={s.who}>
              <strong>{user.name}</strong>
              <small>{t(user.isAdmin ? 'auth.admin' : 'auth.member')}</small>
            </span>
            <LogoutButton />
          </div>
        )}
      </div>
    </aside>
  );
}
