import { Link } from 'react-router';

import { useT } from '@/shared/i18n';
import { EmptyState } from '@/shared/ui';

export function NotFoundPage() {
  const t = useT();
  return <EmptyState icon='box' title={t('notFound.title')} action={<Link to='/'>{t('notFound.back')}</Link>} />;
}
