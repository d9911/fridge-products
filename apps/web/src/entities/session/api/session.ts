import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { ApiError, http } from '@/shared/api';

import type { Credentials, Registration, User } from '../model';

const KEY = ['session'];

/** null: nobody is signed in. */
export const useSession = () =>
  useQuery({
    queryKey: KEY,
    queryFn: () => http<User>('/auth/me').catch((e: unknown) => (e instanceof ApiError && e.status === 401 ? null : Promise.reject(e))),
    staleTime: Infinity,
    retry: 1,
  });

function useSessionMutation<V>(fn: (vars: V) => Promise<User | null>) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSuccess: (user) => {
      // A new user must not see the previous user's cached products.
      qc.removeQueries({ predicate: (q) => q.queryKey[0] !== KEY[0] });
      qc.setQueryData(KEY, user);
    },
  });
}

export const useLogin = () => useSessionMutation((c: Credentials) => http<User>('/auth/login', { method: 'POST', body: JSON.stringify(c) }));
export const useRegister = () => useSessionMutation((r: Registration) => http<User>('/auth/register', { method: 'POST', body: JSON.stringify(r) }));
export const useLogout = () => useSessionMutation(() => http<void>('/auth/logout', { method: 'POST' }).then(() => null));
