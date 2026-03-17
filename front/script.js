const usersButton = document.getElementById("users-button");
const booksButton = document.getElementById("books-button");
const sectionTitle = document.getElementById("section-title");
const statusMessage = document.getElementById("status-message");
const loader = document.getElementById("loader");
const errorMessage = document.getElementById("error-message");
const results = document.getElementById("results");

const API_BASE_URL = "http://localhost:3000";

function showLoader() {
  loader.classList.remove("hidden");
  errorMessage.classList.add("hidden");
}

function hideLoader() {
  loader.classList.add("hidden");
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

function clearResults() {
  results.innerHTML = "";
}

function createTagList(items) {
  const list = document.createElement("ul");
  list.className = "tag-list";

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });

  return list;
}

function renderBooks(books) {
  clearResults();

  books.forEach((book) => {
    const article = document.createElement("article");
    article.className = "card";
    article.innerHTML = `
      <img class="book-image" src="${book.imagen}" alt="${book.titulo}">
      <div class="card-body">
        <h3>${book.titulo}</h3>
        <p class="meta"><strong>Autor:</strong> ${book.autor}</p>
        <p class="meta"><strong>Fecha:</strong> ${book.fechaPublicacion}</p>
      </div>
    `;

    results.appendChild(article);
  });
}

function renderUsers(users) {
  clearResults();

  users.forEach((user) => {
    const article = document.createElement("article");
    article.className = "card";

    const body = document.createElement("div");
    body.className = "card-body";
    body.innerHTML = `
      <h3>${user.nombre} ${user.apellidos}</h3>
      <p class="meta"><strong>Email:</strong> ${user.correo}</p>
      <p class="list-title">Coleccion</p>
    `;

    body.appendChild(createTagList(user.coleccion));

    const wishlistTitle = document.createElement("p");
    wishlistTitle.className = "list-title";
    wishlistTitle.textContent = "Wishlist";
    body.appendChild(wishlistTitle);

    body.appendChild(createTagList(user.wishlist));
    article.appendChild(body);
    results.appendChild(article);
  });
}

async function loadData(type) {
  showLoader();
  clearResults();
  statusMessage.textContent = "Consultando el backend...";

  try {
    const response = await fetch(`${API_BASE_URL}/${type}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "No se pudieron cargar los datos");
    }

    if (type === "users") {
      sectionTitle.textContent = "Usuarios";
      statusMessage.textContent = `${data.length} usuarios cargados`;
      renderUsers(data);
    } else {
      sectionTitle.textContent = "Libros";
      statusMessage.textContent = `${data.length} libros cargados`;
      renderBooks(data);
    }
  } catch (error) {
    statusMessage.textContent = "Ha ocurrido un error";
    showError(error.message);
  } finally {
    hideLoader();
  }
}

usersButton.addEventListener("click", () => {
  loadData("users");
});

booksButton.addEventListener("click", () => {
  loadData("books");
});
