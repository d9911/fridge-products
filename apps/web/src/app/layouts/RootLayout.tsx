import { useEffect } from 'react';
import { Outlet } from 'react-router';

import { ProductDialog } from '@/features/product-editor';
import { useLocale, useT } from '@/shared/i18n';
import { themeStore } from '@/shared/lib';

/** Applies theme and language to <html>; hosts the one product dialog. */
export function RootLayout() {
  const t = useT();
  const locale = useLocale();
  const theme = themeStore.use();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dataset.theme = theme;
    document.title = t('app.name');
  }, [locale, theme, t]);

  return (
    <>
      <a className='skip-link' href='#main'>
        {t('common.skip')}
      </a>
      <Outlet />
      <ProductDialog />
    </>
  );
}
