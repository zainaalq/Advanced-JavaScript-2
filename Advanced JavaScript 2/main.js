import { baseUrl } from './variables.js';
import { fetchData } from './utils.js';
import { restaurantRow, restaurantModal } from './components.js';

const tableBody = document.querySelector('#restaurantsBody');
const modal = document.querySelector('#modal');
const modalBackdrop = document.querySelector('#modalBackdrop');
let allRestaurants = [];

const hideModal = () => {
  modal.classList.remove('open');
  modalBackdrop.classList.remove('open');
  modal.innerHTML = '';
};

const showModal = (html) => {
  modal.innerHTML = html;
  modal.classList.add('open');
  modalBackdrop.classList.add('open');
  document.querySelector('#modalClose').addEventListener('click', hideModal);
};

modalBackdrop.addEventListener('click', hideModal);

const renderRestaurants = (restaurants) => {
  tableBody.innerHTML = '';
  if (!restaurants.length) {
    tableBody.innerHTML = `<tr><td colspan="2">Ei löytynyt ravintoloita.</td></tr>`;
    return;
  }
  restaurants.forEach(restaurant => {
    const row = restaurantRow(restaurant);
    row.addEventListener('click', () => openMenu(restaurant));
    tableBody.appendChild(row);
  });
};

const openMenu = async (restaurant) => {
  showModal(`<h1>${restaurant.name}</h1><p>Ladataan menu...</p>`);
  try {
    const menu = await fetchData(`${baseUrl}/restaurants/daily/${restaurant._id}/fi`);
    showModal(restaurantModal(restaurant, menu));
  } catch {
    showModal(`<p>Menun lataaminen epäonnistui.</p>`);
  }
};

const loadRestaurants = async () => {
  tableBody.innerHTML = `<tr><td colspan="2">Ladataan...</td></tr>`;
  try {
    const data = await fetchData(`${baseUrl}/restaurants`);
    allRestaurants = data.restaurants || [];
    renderRestaurants(allRestaurants);
  } catch {
    tableBody.innerHTML = `<tr><td colspan="2">Virhe ladattaessa tietoja.</td></tr>`;
  }
};

document.querySelector('#filter-all').addEventListener('click', () => renderRestaurants(allRestaurants));
document.querySelector('#filter-sodexo').addEventListener('click', () =>
  renderRestaurants(allRestaurants.filter(r => r.company === 'Sodexo'))
);
document.querySelector('#filter-compass').addEventListener('click', () =>
  renderRestaurants(allRestaurants.filter(r => r.company === 'Compass Group'))
);

loadRestaurants();
