// const { response } = require('express');

const { product } = document.forms;

const list = document.querySelector('.list');
const block = document.querySelector('.container'); // все продукты
// const { nameForm } = document.forms;
const wrapper = document.querySelector('.wrapper');
// console.log(nameForm, "!!" );

product.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(product));
  // console.log(data, 'data');
  const response = await fetch('/product', {
    method: 'post',
    headers: {
      'Content-type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (response.ok) {
    const res = await response.json();
    list.insertAdjacentHTML(
      'beforeend',
      `<li id="div-${res.id}" >
      <div class='card' style='width: 18rem;'>
        <img ${res.img} class='card-img-top' alt='...' />
        <div class='card-body'>
        <p class='card-title readonly'>${res.name}</p>
        <span class='card-text hover'>${res.describe}</span><br>

          <button name="edit-button" type="click" href='#' data-id=${res.id} class='btn btn-primary edit-button' >Изменить</button>
          <button type="click" href='#' data-type="delete" data-id=${res.id} class='btn btn-primary delete-button'>съесть</button>

          </div>
        </div>
       </li>
       `
    );
  }
});

block.addEventListener('click', async (event) => {
  if (event.target.classList.contains('delete-button')) {
    const { id } = event.target.dataset;
    const div = document.getElementById(`div-${id}`);
    const response = await fetch(`/product/${id}`, {
      method: 'DELETE',
    });
    if (response.ok) {
      div.remove();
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
