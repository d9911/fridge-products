import { useState, type FormEvent } from 'react';

import { useCategories } from '@/entities/category';
import { useCreateProduct, useUpdateProduct, type Product } from '@/entities/product';
import { featureEnabled } from '@/shared/config';
import { useT } from '@/shared/i18n';
import { Button, Modal, SelectField, TextField } from '@/shared/ui';

import { closeProductEditor, useProductEditor } from '../model/editor';

import s from './ProductDialog.module.scss';

/** Add and edit in a modal, without a page reload (TZ R10, R12). Mount once; open with openProductEditor. */
export function ProductDialog() {
  const t = useT();
  const editor = useProductEditor();
  const product: Product | null = editor.open ? editor.product : null;
  const categories = useCategories().data ?? [];
  const create = useCreateProduct();
  const update = useUpdateProduct();
  const [error, setError] = useState<string | null>(null);
  const pending = create.isPending || update.isPending;

  const close = () => {
    setError(null);
    closeProductEditor();
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const photo = form.get('image');
    if (photo instanceof File && !photo.size) form.delete('image');
    const done = { onSuccess: close, onError: (err: Error) => setError(err.message) };
    if (product) update.mutate({ id: product.id, form }, done);
    else create.mutate(form, done);
  };

  return (
    <Modal open={editor.open} title={t(product ? 'product.editTitle' : 'product.addTitle')} closeLabel={t('product.cancel')} onClose={close}>
      <form key={product?.id ?? 'new'} className={s.form} onSubmit={submit}>
        <TextField label={t('product.name')} name='name' required maxLength={100} defaultValue={product?.name} autoFocus />
        <TextField label={t('product.description')} name='description' maxLength={255} defaultValue={product?.description ?? ''} />
        <div className={s.row}>
          <SelectField label={t('product.category')} name='categoryId' defaultValue={product?.categoryId ?? ''}>
            <option value=''>{t('product.noCategory')}</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </SelectField>
          <TextField label={t('product.expiresAt')} name='expiresAt' type='date' defaultValue={product?.expiresAt ?? ''} />
        </div>
        <div className={s.row}>
          <TextField label={t('product.quantity')} name='quantity' type='number' min={1} max={999} required defaultValue={product?.quantity ?? 1} />
          <TextField label={t('product.price')} name='price' type='number' min={0} step='0.01' inputMode='decimal' defaultValue={product?.price ?? ''} />
        </div>
        {featureEnabled('productPhotos') && (
          <TextField label={t('product.photo')} name='image' type='file' accept='image/jpeg,image/png,image/webp,image/gif' />
        )}
        {error && (
          <p className={s.error} role='alert'>
            {error}
          </p>
        )}
        <div className={s.actions}>
          <Button variant='outline' onClick={close}>
            {t('product.cancel')}
          </Button>
          <Button type='submit' variant='primary' disabled={pending}>
            {t(product ? 'product.save' : 'product.add')}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
