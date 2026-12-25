import { getShows } from "./api.js";
import { loadRatings, saveRatings } from "./storage.js";
import { showCards, message } from "./ui.js";

const input = document.querySelector("input");
const all = document.querySelector("#all");
const rated = document.querySelector("#rated");
const retry = document.querySelector("#retry");
const search = document.querySelector("form button");

const sorting = document.querySelector("#sorting");
const sort = document.querySelector("#sort");

let ratings = {};
let catalog = null;
let results = [];
let onlyRated = false;
let lastQuery = "";
let requestNumber = 0;

function render() {
  const shows = onlyRated ? Object.values(ratings) : results;
  // Object.values создаёт отдельный массив. Каталог остаётся в исходном порядке.
  if (onlyRated) {
    shows.sort((a, b) => {
      const byName = a.name.localeCompare(b.name, "ru", { sensitivity: "base" });
      if (sort.value === "az") return byName;
      if (sort.value === "za") return -byName;
      if (sort.value === "low") return a.score - b.score || byName;
      return b.score - a.score || byName;
    });
  }
  sorting.hidden = !onlyRated || !shows.length;
  showCards(shows, ratings, rate, onlyRated);
  message("");
  if (!shows.length) {
    if (onlyRated) message("Пока нет оценок. Выберите сериал в каталоге.");
    else message("Ничего не найдено. Попробуйте другое название.");
  }
}

function rate(show, score) {
  const next = { ...ratings };
  // Сохраняем и карточку, чтобы не запрашивать её снова.
  if (score === 0 || next[show.id]?.score === score) delete next[show.id];
  else next[show.id] = { ...show, score };

  try {
    saveRatings(next);
  } catch {
    message("Не удалось сохранить оценку. Разрешите хранение данных в браузере.");
    return;
  }
  ratings = next;
  render();
}

function switchTab(value) {
  onlyRated = value;
  sorting.hidden = true;
  all.setAttribute("aria-pressed", !value);
  rated.setAttribute("aria-pressed", value);
  retry.hidden = true;
  search.disabled = false;
  requestNumber++;
}

async function load(query) {
  switchTab(false);
  lastQuery = query;
  const number = requestNumber;
  if (!query && catalog) {
    results = catalog;
    render();
    return;
  }
  search.disabled = true;
  showCards([], ratings, rate);
  message("Загружаем сериалы с TVmaze…");
  try {
    const shows = await getShows(query);
    // Если пользователь сменил вкладку, поздний ответ уже не нужен.
    if (number !== requestNumber) return;
    if (!query) catalog = shows;
    results = shows;
    render();
  } catch {
    if (number !== requestNumber) return;
    message("Нет ответа от TVmaze. Проверьте интернет или откройте «Мои оценки».");
    retry.hidden = false;
  }
  if (number === requestNumber) search.disabled = false;
}

document.querySelector("form").onsubmit = event => {
  event.preventDefault();
  const query = input.value.trim();
  if (!query) {
    message("Введите название сериала.");
    return;
  }
  load(query);
};

sort.onchange = render;
all.onclick = () => {
  input.value = "";
  load("");
};
rated.onclick = () => {
  input.value = "";
  switchTab(true);
  render();
};
retry.onclick = () => load(lastQuery);

try {
  ratings = loadRatings();
  load("");
} catch {
  message("Не удалось прочитать оценки. Нажмите «Каталог», чтобы открыть список.");
}
