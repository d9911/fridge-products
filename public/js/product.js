const { product } = document.forms;
const list = document.querySelector('.list');
const block = document.querySelector('.container'); // все продукты
// const categoryId = document.getElementById('inputGroupSelect02');
const wrapper = document.querySelector('.wrapper');

product.addEventListener('submit', async (event) => {
  event.preventDefault();
  // console.log(categoryId.value, 'catid----------<'); // положить это id в базу категории
  // const data = Object.fromEntries(new FormData(product));
  // console.log(data, 'data');
  // console.log(req.headers);
  const response = await fetch('/product', {
    method: 'post',

    // headers: {
    //   'Content-type': 'application/json',
    // },
    // body: JSON.stringify(data),

    body: new FormData(product),
  });
  if (response.ok) {
    const res = await response.json();
    console.log(res, 'res');
    list.insertAdjacentHTML(
      'beforeend',
      `
      <form name="nameForm-${res.prod.id}">
      <li id="div-${res.prod.id}">
        <div class='card' style='width: 18rem;'>
          <img src=${res.prod.img} class='card-img-top' alt='...' />
          <div class='card-body'>
            <p class='card-title readonly'>${res.prod.name}</p>
            <input name='inputName' type="text" class='input-name hidden' value=${res.prod.name}>
            <p class='card-text hover'>${res.prod.describe}</p>
            <input type="text" name="inputDesc" class='input-desc hidden' value=${res.prod.describe}>

            <button name="edit-button" type="click" href='#' data-id=${res.prod.id} class='btn btn-primary edit-button'>Изменить</button>
            <button name="save" type="button" href='#' data-id=${res.prod.id} class='btn btn-primary save-button hidden'> сохранить</button>
            <button type="click" href='#' data-type="delete" data-id=${res.prod.id} class='btn btn-primary delete-button'>съесть</button>
          </div>
        </div>
      </li>
      </form>
      `
    );
  }
});

block.addEventListener('click', async (event) => {
  if (event.target.classList.contains('delete-button')) {
    const { id } = event.target.dataset;
    // const div = document.getElementById(`div-${id}`);
    const form = event.target.closest('form');
    const response = await fetch(`/product/${id}`, {
      method: 'DELETE',
    });
    if (response.ok) {
      form.remove();
    }
  }
});
/* TODO:
 * изменение продукта
 */
block.addEventListener('click', async (e) => {
  e.preventDefault();
  if (e.target.classList.contains('edit-button')) {
    const { id } = e.target.dataset;
    const div = document.getElementById(`div-${id}`);
    const card = div.querySelector('.card-body');
    card.querySelector('.card-title').classList.toggle('hidden');
    card.querySelector('.card-text').classList.toggle('hidden');
    card.querySelector('.edit-button').classList.toggle('hidden');

    card.querySelector('.save-button').classList.toggle('hidden');
    card.querySelector('.input-name').classList.toggle('hidden');
    card.querySelector('.input-desc').classList.toggle('hidden');

    console.log(card.querySelector('.card-title'));
  }
});

wrapper.addEventListener('click', async (e) => {
  e.preventDefault();
  // console.log('---------->', e.target.value, '79');
  if (e.target.classList.contains('save-button')) {
    const { id } = e.target.dataset;
    const nameForm = document.forms[`nameForm-${id}`];
    // console.log(nameForm, '!!');
    const data = Object.fromEntries(new FormData(nameForm));
    console.log(data, 'data');
    const response = await fetch(`/product/edit/${id}`, {
      method: 'put',
      headers: {
        'Content-type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (response.ok) {
      console.log('Success');
      const res = await response.json();
      console.log('-----res---->', res.name, res.describe);
      const { id } = e.target.dataset;
      const div = document.getElementById(`div-${id}`);
      const card = div.querySelector('.card-body');
      const nameP = card.querySelector('.card-title');
      const descP = card.querySelector('.card-text');
      nameP.innerText = res.name;
      descP.innerText = res.describe;
      card.querySelector('.card-title').classList.toggle('hidden');
      card.querySelector('.card-text').classList.toggle('hidden');
      card.querySelector('.edit-button').classList.toggle('hidden');

      card.querySelector('.save-button').classList.toggle('hidden');
      card.querySelector('.input-name').classList.toggle('hidden');
      card.querySelector('.input-desc').classList.toggle('hidden');
    }
  }
});
