require('dotenv').config();
const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());

// Загрузка API key из .env
const NEWS_API_KEY = process.env.NEWS_API_KEY;

// Главная страница
app.get("/", (req, res) => {
  res.send("Backend works!");
});

// Тест ключа
app.get("/test-key", (req, res) => {
  if (NEWS_API_KEY) {
    res.send("API key loaded ✅");
  } else {
    res.send("API key НЕ загружен ❌");
  }
});

// Маршрут для новостей
app.get("/news", async (req, res) => {
  try {
    const url = `https://newsapi.org/v2/top-headlines?country=us&pageSize=10&apiKey=${NEWS_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    res.json(data.articles); // возвращаем только массив новостей
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Ошибка при получении новостей" });
  }
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:3000`);
});
