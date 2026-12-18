import { Navigate, Outlet } from 'react-router';

import { useSession } from '@/entities/session';
import { Skeleton } from '@/shared/ui';
import { Sidebar } from '@/widgets/sidebar';

import s from './AppLayout.module.scss';

/** Signed-in shell: sidebar + page. Anonymous visitors go to /login. */
export function AppLayout() {
  const session = useSession();
  if (session.isPending) return <Skeleton height='100dvh' />;
  if (!session.data) return <Navigate to='/login' replace />;

  return (
    <div className={s.shell}>
      <Sidebar />
      <main id='main' className={s.main}>
        <Outlet />
      </main>
    </div>
  );
}
