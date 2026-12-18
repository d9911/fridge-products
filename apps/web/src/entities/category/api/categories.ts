import { useQuery } from '@tanstack/react-query';

import { http } from '@/shared/api';

import type { Category } from '../model';

export const useCategories = () => useQuery({ queryKey: ['categories'], queryFn: () => http<Category[]>('/categories'), staleTime: Infinity });
