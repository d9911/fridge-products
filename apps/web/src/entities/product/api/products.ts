import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { http } from '@/shared/api';

import type { Product } from '../model/types';

const KEY = ['products'];

/** The whole fridge in one request; filters and stats run on the client. */
export const useProducts = () => useQuery({ queryKey: KEY, queryFn: () => http<Product[]>('/products') });

function useProductMutation<V>(fn: (vars: V) => Promise<unknown>) {
  const qc = useQueryClient();
  return useMutation({ mutationFn: fn, onSettled: () => qc.invalidateQueries({ queryKey: KEY }) });
}

/** Body is FormData: text fields plus an optional photo. */
export const useCreateProduct = () => useProductMutation((form: FormData) => http<Product>('/products', { method: 'POST', body: form }));

export const useUpdateProduct = () =>
  useProductMutation(({ id, form }: { id: number; form: FormData }) => http<Product>(`/products/${id}`, { method: 'PATCH', body: form }));

/** "Eat" removes the product from the fridge. */
export const useEatProduct = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => http<void>(`/products/${id}`, { method: 'DELETE' }),
    // Optimistic: the card disappears at once, a failure brings it back.
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: KEY });
      const before = qc.getQueryData<Product[]>(KEY);
      qc.setQueryData<Product[]>(KEY, (list) => list?.filter((p) => p.id !== id));
      return { before };
    },
    onError: (_e, _id, ctx) => qc.setQueryData(KEY, ctx?.before),
    onSettled: () => qc.invalidateQueries({ queryKey: KEY }),
  });
};
