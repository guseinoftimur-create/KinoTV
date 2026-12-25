const key = "kinopolka-tvmaze-v1";

export function loadRatings() {
  const data = JSON.parse(localStorage.getItem(key) || "{}");
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Ошибка формата оценок");
  }
  return data;
}

export function saveRatings(ratings) {
  localStorage.setItem(key, JSON.stringify(ratings));
}

