import { useState, type FormEvent } from 'react';

import { useLogin, useRegister } from '@/entities/session';
import { featureEnabled } from '@/shared/config';
import { useT } from '@/shared/i18n';
import { Button, Segmented, TextField } from '@/shared/ui';

import s from './AuthForm.module.scss';

type Mode = 'login' | 'register';

/** Matches the demo seeder in apps/api/db/seeders. */
const DEMO = { email: 'demo@fridge.local', password: 'demo' };

export function AuthForm() {
  const t = useT();
  const [mode, setMode] = useState<Mode>('login');
  const login = useLogin();
  const register = useRegister();
  const pending = login.isPending || register.isPending;
  const error = (mode === 'login' ? login.error : register.error)?.message;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const credentials = { email: f.email ?? '', password: f.password ?? '' };
    if (mode === 'login') login.mutate(credentials);
    else register.mutate({ ...credentials, name: f.name ?? '' });
  };

  return (
    <form className={s.form} onSubmit={submit}>
      <Segmented
        label={t('auth.signIn')}
        value={mode}
        onChange={setMode}
        options={[
          { value: 'login', label: t('auth.signIn') },
          { value: 'register', label: t('auth.signUp') },
        ]}
      />
      {mode === 'register' && <TextField label={t('auth.name')} name='name' autoComplete='name' required maxLength={60} />}
      <TextField label={t('auth.email')} name='email' type='email' autoComplete='email' required defaultValue={featureEnabled('demoHint') ? DEMO.email : ''} />
      <TextField
        label={t('auth.password')}
        name='password'
        type='password'
        autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
        required
        minLength={mode === 'register' ? 4 : undefined}
      />
      {error && (
        <p className={s.error} role='alert'>
          {error}
        </p>
      )}
      <Button type='submit' variant='primary' disabled={pending}>
        {mode === 'login' ? t('auth.signIn') : t('auth.createAccount')}
      </Button>
      {featureEnabled('demoHint') && <p className={s.hint}>{t('auth.demo', DEMO)}</p>}
    </form>
  );
}
