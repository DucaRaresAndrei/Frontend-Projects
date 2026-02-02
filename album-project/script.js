const main = document.getElementById("mainContent");
const albumsBtn = document.getElementById("albumsBtn");
const photosBtn = document.getElementById("photosBtn");
const pagination = document.getElementById("paginationControls");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

let albums = [];
let photos = [];
let currentPage = 0;
const itemsPerPage = 3;
let currentView = "albums";
let selectedAlbumId = null;

async function loadData() {
  const [albumsRes, photosRes] = await Promise.all([
    fetch("https://jsonplaceholder.typicode.com/albums?_limit=12"),
    fetch("https://jsonplaceholder.typicode.com/photos?_limit=600"),
  ]);

  albums = await albumsRes.json();
  photos = await photosRes.json();
}

function renderWelcome(name) {
  welcomeMessage.innerHTML = `Bine ai venit, ${name}!`;
  const date = new Date().toLocaleDateString("ro-RO");
  document.getElementById("dateDisplay").textContent = date;
}

function renderAlbumsPage(page) {
  main.innerHTML = "";
  currentView = "albums";
  pagination.classList.remove("hidden");
  backBtn.classList.add("hidden");

  const start = page * itemsPerPage;
  const end = start + itemsPerPage;
  const albumsToShow = albums.slice(start, end);

  albumsToShow.forEach(album => {
    const div = document.createElement("div");
    div.className = "album-card";
    div.innerHTML = `<h3>Album #${album.id}</h3><p>${album.title}</p>`;
    div.addEventListener("click", () => renderAlbumPhotos(album.id));
    main.appendChild(div);
  });

  prevBtn.disabled = page === 0;
  nextBtn.disabled = end >= albums.length;
}

function renderAlbumPhotos(albumId) {
  currentView = "albumPhotos";
  main.innerHTML = "";
  backBtn.classList.remove("hidden");
  pagination.classList.add("hidden");

  const filteredPhotos = photos.filter(photo => photo.albumId === albumId);

  filteredPhotos.forEach(photo => {
    const div = document.createElement("div");
    div.className = "photo-card";
    div.innerHTML = `
      <img src="https://picsum.photos/seed/${photo.id}/150/150" alt="photo" />
      <h3>${photo.title}</h3>
      <p>Album: ${photo.albumId} | ID: ${photo.id}</p>
    `;
    main.appendChild(div);
  });
}

let photoPage = 0;
function renderAllPhotos(sorted = true) {
  currentView = "allPhotos";
  main.innerHTML = "";
  backBtn.classList.remove("hidden");
  pagination.classList.add("hidden");

  let all = [...photos];
  if (sorted) {
    all.sort((a, b) => a.title.localeCompare(b.title));
  }

  const toShow = all.slice(0, (photoPage + 1) * 50);

  toShow.forEach(photo => {
    const div = document.createElement("div");
    div.className = "photo-card";
    div.innerHTML = `
      <img src="https://picsum.photos/seed/${photo.id}/150/150" alt="photo" />
      <h3>${photo.title}</h3>
      <p>Album: ${photo.albumId} | ID: ${photo.id}</p>
    `;
    main.appendChild(div);
  });

  if (toShow.length < all.length) {
    const btn = document.createElement("button");
    btn.textContent = "Show More";
    btn.style.margin = "30px auto";
    btn.style.display = "block";
    btn.onclick = () => {
      photoPage++;
      renderAllPhotos();
    };
    main.appendChild(btn);
  }
}

albumsBtn.onclick = () => {
  currentPage = 0;
  renderAlbumsPage(currentPage);
};

photosBtn.onclick = () => {
  photoPage = 0;
  renderAllPhotos();
};

prevBtn.onclick = () => {
  if (currentPage > 0) {
    currentPage--;
    renderAlbumsPage(currentPage);
  }
};

nextBtn.onclick = () => {
  if ((currentPage + 1) * itemsPerPage < albums.length) {
    currentPage++;
    renderAlbumsPage(currentPage);
  }
};

backBtn.onclick = () => {
  if (currentView === "albumPhotos") {
    renderAlbumsPage(currentPage);
  } else {
    main.innerHTML = "";
    backBtn.classList.add("hidden");
  }
};

document.getElementById("submitName").onclick = () => {
  const name = document.getElementById("usernameInput").value.trim();
  if (name) {
    document.getElementById("namePopup").classList.add("hidden");
    renderWelcome(name);
    renderAlbumsPage(0);
  }
};

loadData();
