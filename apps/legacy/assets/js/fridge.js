// Fridge 2022: plain browser JavaScript, no build step besides copying.
(() => {
  const html = document.documentElement;
  document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
    const next = html.dataset.bsTheme === 'dark' ? 'light' : 'dark';
    html.dataset.bsTheme = next;
    try {
      localStorage.setItem('legacy:theme', next);
    } catch {
      // private mode: the theme still applies to this page
    }
  });

  const list = document.getElementById('products');
  if (!list) return;
  const empty = document.getElementById('empty');
  const syncEmpty = () => empty.classList.toggle('d-none', list.children.length > 0);
  const fromHtml = (text) => {
    const t = document.createElement('template');
    t.innerHTML = text.trim();
    return t.content.firstElementChild;
  };
  const errorOf = async (res) => (await res.json().catch(() => ({}))).error || `Ошибка ${res.status}`;

  // Add: multipart with the photo, the server answers with the rendered card (TZ R1, R2).
  const addForm = document.forms.product;
  addForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const res = await fetch('/product', { method: 'POST', body: new FormData(addForm), headers: { accept: 'application/json' } });
    if (!res.ok) return alert(await errorOf(res));
    const { html: card } = await res.json();
    list.prepend(fromHtml(card));
    addForm.reset();
    syncEmpty();
    return undefined;
  });

  // Edit in a Bootstrap modal, PUT with fetch, no reload (TZ R12).
  const editForm = document.forms.edit;
  const modalEl = document.getElementById('edit-modal');
  const errorEl = editForm.querySelector('[data-error]');
  const openEdit = (item) => {
    const d = item.dataset;
    const values = { id: d.id, name: d.name, describe: d.describe, category_id: d.category, expires_at: d.expires, quantity: d.quantity, price: d.price };
    Object.entries(values).forEach(([k, v]) => {
      editForm.elements[k].value = v ?? '';
    });
    errorEl.classList.add('d-none');
    window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
  };

  editForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(editForm));
    const res = await fetch(`/product/edit/${data.id}`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      errorEl.textContent = await errorOf(res);
      errorEl.classList.remove('d-none');
      return;
    }
    const { id, html: card } = await res.json();
    document.getElementById(`product-${id}`).replaceWith(fromHtml(card));
    window.bootstrap.Modal.getInstance(modalEl).hide();
  });

  // Eat (TZ R3). The 2022 version removed the wrong element.
  list.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const item = button.closest('[data-product]');
    if (button.dataset.action === 'edit') return openEdit(item);
    button.disabled = true;
    const res = await fetch(`/product/${button.dataset.id}`, { method: 'DELETE', headers: { accept: 'application/json' } });
    if (!res.ok) {
      button.disabled = false;
      return alert(await errorOf(res));
    }
    item.remove();
    return syncEmpty();
  });
})();
