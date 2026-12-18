import { useEatProduct } from '@/entities/product';
import { useT } from '@/shared/i18n';
import { Button } from '@/shared/ui';

/** "Съесть": removes the product (TZ R3). Shown only where the server allows it. */
export function EatButton({ id, name, compact = false }: { id: number; name: string; compact?: boolean }) {
  const t = useT();
  const eat = useEatProduct();
  return (
    <Button size='sm' variant='soft' icon='bite' aria-label={`${t('product.eat')}: ${name}`} disabled={eat.isPending} onClick={() => eat.mutate(id)}>
      {compact ? undefined : t('product.eat')}
    </Button>
  );
}
