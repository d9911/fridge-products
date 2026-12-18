import { useLogout } from '@/entities/session';
import { useT } from '@/shared/i18n';
import { Button } from '@/shared/ui';

export function LogoutButton() {
  const t = useT();
  const logout = useLogout();
  return (
    <Button variant='ghost' icon='logout' aria-label={t('auth.logout')} title={t('auth.logout')} disabled={logout.isPending} onClick={() => logout.mutate()} />
  );
}
