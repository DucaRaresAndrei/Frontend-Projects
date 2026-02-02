const NAMES = [ "Anna","Maria","Elena","Sofia","Emma","Olivia","Ava","Isabella","Mia","Amelia",
  "James","William","Benjamin","Lucas","Henry","Alexander","Michael","Daniel","Matthew","David",
  "Chloe","Grace","Lily","Hannah","Victoria","Andrew","Joseph","Samuel","Noah","Ethan"
];
const COUNTRIES = [ "USA","Canada","Mexico","Brazil","Argentina","United Kingdom","Ireland","France","Germany","Spain",
  "Italy","Portugal","Netherlands","Belgium","Switzerland","Austria","Sweden","Norway","Denmark","Finland",
  "Poland","Czechia","Slovakia","Hungary","Romania","Bulgaria","Greece","Turkey","Japan","South Korea"
];

let originalData = [];
let currentData  = [];
let sortState = { key: 'id', dir: 'asc' };

const randOf = arr => arr[Math.floor(Math.random() * arr.length)];
const randInt = (a,b) => Math.floor(Math.random()*(b-a+1)) + a;

function generateData() {
  const count = randInt(20, 50);
  const out = [];

  for (let i = 1; i <= count; i++) {
    out.push({
      id: i,
      name: randOf(NAMES),
      age: randInt(21, 65),
      country: randOf(COUNTRIES)
    });
  }

  return out;
}

function renderTable(data) {
  const tbody = document.getElementById('tbody');

  if (!data.length) {
    tbody.innerHTML = `<tr><td class="empty" colspan="4">No results.</td></tr>`;

    return;
  }

  tbody.innerHTML = data.map(row => `
    <tr>
      <td>${row.id}</td>
      <td>${row.name}</td>
      <td>${row.age}</td>
      <td>${row.country}</td>
    </tr>
  `).join('');

  updateHeaderArrows();
}

function updateHeaderArrows() {
  document.querySelectorAll('thead th').forEach(th => {
    const arrow = th.querySelector('.arrow');
    const key = th.dataset.key;

    arrow.textContent = (key === sortState.key)
      ? (sortState.dir === 'asc' ? '▲' : '▼')
      : '';
  });
}

function sortBy(key) {
  if (sortState.key === key) {
    sortState.dir = sortState.dir === 'asc' ? 'asc' : 'desc';
  } else {
    sortState = { key, dir: 'asc' };
  }

  const dir = sortState.dir === 'asc' ? 1 : -1;

  currentData.sort((a, b) => {
    const va = a[key], vb = b[key];

    if (typeof va === 'number' && typeof vb === 'number') {
      return (va - vb) * dir;
    }

    return String(va).localeCompare(String(vb)) * dir;
  });

  renderTable(currentData);
}

function doSearch() {
  const input = document.getElementById('searchInput');
  const q = input.value.trim().toLowerCase();

  if (!q) return;

  currentData = originalData.filter(r => r.name.toLowerCase().includes(q));
  input.value = '';

  if (sortState.key) sortBy(sortState.key);
  else renderTable(currentData);
}

function clearAll() {
  currentData = [...originalData];
  sortState = { key: 'id', dir: 'asc' };
  sortBy('id');
}

const genBtn = document.getElementById('genBtn');
const genBtnCenter = document.getElementById('genBtnCenter');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const searchInput = document.getElementById('searchInput');

function generateAndShow() {
  originalData = generateData();
  currentData = [...originalData];
  document.getElementById('tableWrap').hidden = false;
  sortState = { key: 'id', dir: 'asc' };
  sortBy('id');
  genBtn.classList.remove('hidden');
  genBtnCenter.classList.add('hidden');
}

genBtnCenter.addEventListener('click', generateAndShow);
genBtn.addEventListener('click', generateAndShow);
searchBtn.addEventListener('click', doSearch);
clearBtn.addEventListener('click', clearAll);
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') doSearch();
});
document.querySelectorAll('thead th').forEach(th => {
  th.addEventListener('click', () => sortBy(th.dataset.key));
});
