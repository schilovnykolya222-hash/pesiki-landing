'use strict';

const categoryNames = {
  all: 'Все товары',
  bowls: 'Миски и тарелки',
  tags: 'Именные адресники',
  beds: 'Лежанки',
  clothing: 'Одежда для собак',
  gear: 'Аксессуары',
  'first-days': 'К появлению собаки дома',
};

const products = [
  {
    key: 'tag', category: 'tags', name: 'Именной адресник', image: 'tag',
    alt: 'Круглый адресник с надписью', firstDays: true, custom: true,
    description: 'Напишите имя так, как оно должно выглядеть на адреснике. Например, «Боня». Форму, цвет и возможность добавить номер телефона можно уточнить в заявке.',
  },
  {
    key: 'bowl', category: 'bowls', name: 'Миска для собаки', image: 'bowls',
    alt: 'Три миски на нейтральном фоне', firstDays: true,
    description: 'Миска для воды или любимого корма. В заявке можно указать примерный объём и пожелания по форме.',
  },
  {
    key: 'bed', category: 'beds', name: 'Лежанка для собаки', image: 'selection-bed',
    alt: 'Собака отдыхает в мягкой светлой лежанке', firstDays: true, custom: true,
    description: 'Сравните размеры спального места с тем, сколько места занимает ваша собака в любимой позе. Для заказной лежанки укажите желаемые размеры.',
  },
  {
    key: 'harness', category: 'gear', name: 'Шлейки и амуниция', image: 'gear',
    alt: 'Крупный план текстильной амуниции на собаке', firstDays: true,
    description: 'Если подбираете шлейку, укажите обхват груди и шеи. По меркам можно уточнить подходящие варианты.',
  },
  {
    key: 'clothing', category: 'clothing', name: 'Одежда для прогулок', image: 'selection-walk-clothing',
    alt: 'Такса в утеплённой оливковой куртке',
    description: 'Укажите длину спины, обхват груди и обхват шеи. Размеры и доступные модели уточняются в заявке.',
  },
  {
    key: 'plate', category: 'bowls', name: 'Именная тарелка', image: 'selection-name-plate',
    alt: 'Две миски на подставках с именами питомцев', custom: true,
    description: 'Добавьте имя питомца к заказу тарелки. Перед сохранением заявки проверьте, как оно написано.',
  },
  {
    key: 'toy', category: 'gear', name: 'Игрушки для собак', image: 'toy',
    alt: 'Мягкие мячи крупным планом',
    description: 'Расскажите, во что любит играть ваша собака. Для заявки можно уточнить желаемый тип игрушки и размер.',
  },
  {
    key: 'collar', category: 'gear', name: 'Ошейник для прогулок', image: 'collar',
    alt: 'Ошейник с золотистой фурнитурой',
    description: 'Измерьте обхват шеи там, где обычно лежит ошейник. В заявке можно указать мерку и желаемый цвет.',
  },
];

const filters = document.querySelectorAll('.filters button');
const grid = document.querySelector('#products');
const selectionTitle = document.querySelector('#selection-title');
const selectionStatus = document.querySelector('#selection-status');
const sizeNote = document.querySelector('#size-note');
const detail = document.querySelector('#detail');
const detailImage = document.querySelector('#detail-image');
const detailCategory = document.querySelector('#detail-category');
const detailTitle = document.querySelector('#detail-title');
const detailDescription = document.querySelector('#detail-description');
const detailNote = document.querySelector('#detail-note');
const detailHelp = document.querySelector('#detail-help');
const detailOrder = document.querySelector('#detail-order');
const orderForm = document.querySelector('#order-form');
const orderItem = document.querySelector('#item');
const requestPreview = document.querySelector('#request-preview');
const requestText = document.querySelector('#request-text');
const formStatus = document.querySelector('#form-status');
let detailTrigger = null;
let focusedOrder = false;

function makeCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.dataset.key = product.key;
  const image = new Image(480, 407);
  image.src = 'assets/' + product.image + '.webp';
  image.alt = product.alt;
  image.loading = 'lazy';
  const body = document.createElement('div');
  body.className = 'product-body';
  const heading = document.createElement('h3');
  heading.textContent = product.name;
  const price = document.createElement('p');
  price.textContent = 'Цена по запросу';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'button button-outline';
  button.dataset.product = product.key;
  button.textContent = 'Подробнее';
  button.setAttribute('aria-label', 'Подробнее о товаре «' + product.name + '»');
  body.append(heading, price, button);
  card.append(image, body);
  return card;
}

function showProducts(category) {
  const shown = products.filter((product) =>
    category === 'all' || (category === 'first-days' ? product.firstDays : product.category === category)
  );
  grid.replaceChildren(...shown.map(makeCard));
  filters.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
  selectionTitle.textContent = category === 'all' ? 'Выбор Pesiki' : categoryNames[category];
  selectionStatus.textContent = categoryNames[category] + '. Показано позиций: ' + shown.length + '.';
  sizeNote.hidden = category !== 'clothing';
}

function openDetail(product, trigger) {
  detailTrigger = trigger;
  focusedOrder = false;
  detailImage.hidden = !product;
  if (product) {
    detailImage.src = 'assets/' + product.image + '.webp';
    detailImage.alt = product.alt;
  }
  detailCategory.textContent = product ? categoryNames[product.category] : 'Одежда для собак';
  detailTitle.textContent = product ? product.name : 'Как снять мерки';
  detailDescription.textContent = product
    ? product.description
    : 'Измерьте собаку в спокойной стойке. Запишите мерки в сантиметрах и укажите их в заявке.';
  detailHelp.hidden = Boolean(product) && product.category !== 'clothing';
  detailNote.textContent = product
    ? 'Цена по запросу. ' + (product.custom ? 'Срок изготовления: 10 дней. ' : '') + 'Фото показывает пример изделия.'
    : 'Таблица размеров зависит от модели. Доступные размеры нужно уточнить при заказе.';
  detailOrder.dataset.order = product ? product.key : 'clothing';
  detail.showModal();
  detail.querySelector('.close-button').focus();
}

function clearPreview() {
  requestPreview.hidden = true;
  requestText.value = '';
  formStatus.textContent = '';
}

function prepareOrder(product) {
  clearPreview();
  orderItem.value = product.name;
  const focusTarget = product.key === 'tag' || product.key === 'plate'
    ? document.querySelector('#pet')
    : document.querySelector('#details');
  requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
}

document.addEventListener('click', (event) => {
  const control = event.target.closest('[data-category], [data-product], [data-order], [data-size-help]');
  if (!control) return;
  if (control.matches('[data-category]')) {
    showProducts(control.dataset.category);
    if (control.matches('a')) {
      selectionTitle.tabIndex = -1;
      selectionTitle.focus({ preventScroll: true });
    }
    return;
  }
  if (control.matches('[data-size-help]')) {
    openDetail(null, control);
    return;
  }
  const key = control.dataset.product || control.dataset.order;
  const product = products.find((entry) => entry.key === key);
  if (!product) return;
  if (control.matches('[data-product]')) {
    openDetail(product, control);
  } else {
    if (detail.open) {
      focusedOrder = true;
      detail.close();
    }
    prepareOrder(product);
  }
});

detail.addEventListener('close', () => {
  if (!focusedOrder && detailTrigger?.isConnected) detailTrigger.focus({ preventScroll: true });
});

orderForm.addEventListener('input', clearPreview);
orderForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const values = new FormData(orderForm);
  const item = values.get('item').trim();
  if (!item) {
    orderItem.value = '';
    orderForm.reportValidity();
    return;
  }
  const entries = [
    ['Товар', item],
    ['Имя для надписи', values.get('pet').trim()],
    ['Мерки и пожелания', values.get('details').trim()],
    ['Контакт', values.get('contact').trim()],
  ];
  requestText.value = 'Черновик заявки для Pesiki\n\n' + entries
    .filter(([, value]) => value)
    .map(([label, value]) => label + ': ' + value)
    .join('\n');
  requestPreview.hidden = false;
  requestText.focus();
});

document.querySelector('#download-request').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob(['\ufeff', requestText.value], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'pesiki-zayavka.txt';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  formStatus.textContent = 'Файл заявки подготовлен для скачивания.';
});

document.querySelector('#copy-request').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(requestText.value);
    formStatus.textContent = 'Текст скопирован.';
  } catch {
    requestText.focus();
    requestText.select();
    formStatus.textContent = 'Текст выделен. Скопируйте его с клавиатуры или через меню.';
  }
});

showProducts('all');
