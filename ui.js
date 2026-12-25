const list = document.querySelector("section");
const template = document.querySelector("template");

export function message(text) {
  document.querySelector("#message").textContent = text;
}

export function showCards(shows, ratings, onRate, onlyRated = false) {
  list.replaceChildren();
  for (const show of shows) {
    const card = template.content.cloneNode(true);
    const link = card.querySelector("h2 a");
    link.textContent = show.name;
    if (show.url.startsWith("https://www.tvmaze.com/")) link.href = show.url;
    card.querySelector("small").textContent = show.year + " · " + show.genre;

    // Если нет постера или он не загрузился, остаётся первая буква.
    const art = card.querySelector(".art");
    art.textContent = show.name[0];
    if (show.poster) {
      const image = document.createElement("img");
      image.alt = "";
      image.onerror = () => image.remove();
      image.src = show.poster;
      art.append(image);
    }

    const current = ratings[show.id]?.score;
    for (let score = 1; score <= 5; score++) {
      const star = document.createElement("button");
      star.textContent = "★";
      star.title = show.name + " — " + score + " из 5";
      star.setAttribute("aria-label", star.title);
      star.setAttribute("aria-pressed", current === score);
      if (score <= current) star.className = "gold";
      star.onclick = () => onRate(show, score);
      card.querySelector(".stars").append(star);
    }
    if (onlyRated) {
      const remove = document.createElement("button");
      remove.className = "remove";
      remove.textContent = "Удалить";
      remove.setAttribute("aria-label", "Удалить из моих оценок: " + show.name);
      remove.onclick = () => onRate(show, 0);
      card.querySelector(".info").append(remove);
    }
    list.append(card);
  }
}
