export const restaurantRow = (restaurant) => {
  const { name, company } = restaurant;
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${name}</td>
    <td>${company}</td>
  `;
  return tr;
};

export const restaurantModal = (restaurant, menu) => {
  const { name, address, postalCode, city, phone, company } = restaurant;
  const { courses = [] } = menu || {};

  const menuItems = courses.length
    ? courses.map(({ name, price, diets }) => `<li>${name}, ${price || '?€'} ${diets || ''}</li>`).join('')
    : '<li>Ei ruokia tälle päivälle.</li>';

  return `
    <button id="modalClose" class="modal-close">X</button>
    <h1>${name}</h1>
    <p>${address}, ${postalCode} ${city}</p>
    <p>${phone}</p>
    <p>${company}</p>
    <h2>Päivän menu:</h2>
    <ul>${menuItems}</ul>
  `;
};
