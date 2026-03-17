const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

const USERS_API_URL = "https://api-books-ac3j.onrender.com/users";
const BOOKS_API_URL = "https://api-books-ac3j.onrender.com/books";

app.use(cors());
app.use(express.json());

async function fetchCollection(url) {
  const response = await axios.get(url);
  return response.data;
}

app.get("/", (req, res) => {
  res.json({
    message: "API de usuarios y libros activa",
    endpoints: ["/users", "/books"]
  });
});

app.get("/users", async (req, res) => {
  try {
    const users = await fetchCollection(USERS_API_URL);
    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: "No se pudieron obtener los usuarios"
    });
  }
});

app.get("/books", async (req, res) => {
  try {
    const books = await fetchCollection(BOOKS_API_URL);
    res.json(books);
  } catch (error) {
    res.status(500).json({
      message: "No se pudieron obtener los libros"
    });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
}

module.exports = { app, fetchCollection };
